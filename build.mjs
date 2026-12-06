// Static site builder: node build.mjs  ->  dist/
import fs from 'node:fs';
import path from 'node:path';
import { site, variants } from './src/site.mjs';
import ru from './src/content/ru.mjs';
import en from './src/content/en.mjs';
import { makeCtx, mark } from './src/lib.mjs';
import { pageList, bodies, documentHtml } from './src/pages.mjs';
import { homes } from './src/home.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(root, 'dist');
const src = path.join(root, 'src');
const read = (p) => fs.readFileSync(path.join(src, p), 'utf8');
const write = (p, s) => { const f = path.join(out, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };

const preload = {
  a: ['unbounded-cyrillic-wght-normal.woff2', 'onest-cyrillic-wght-normal.woff2'],
  b: ['playfair-display-cyrillic-wght-normal.woff2', 'onest-cyrillic-wght-normal.woff2'],
  c: ['oswald-cyrillic-wght-normal.woff2', 'onest-cyrillic-wght-normal.woff2'],
};
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(src, 'assets/fonts'), path.join(out, 'assets/fonts'), { recursive: true });
write('assets/app.js', read('assets/app.js'));
write('.nojekyll', '');

const langs = { ru, en };
let count = 0;
for (const v0 of variants) {
  if (only && !only.includes(v0.id)) continue;
  const v = { ...v0, preload: preload[v0.id] };
  write(`${v.id}/assets/site.css`, read('assets/fonts.css') + read('assets/base.css') + read(`assets/${v.id}.css`));
  const ink = v.id === 'b' ? '#4F6B8F' : '#5B0015';
  write(`${v.id}/assets/favicon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="${ink}"/><g fill="none" stroke="#F5F1EA" stroke-width="2.4"><circle cx="24" cy="15.500" r="8.500"/><circle cx="24" cy="32.500" r="8.500"/></g></svg>`);
  if (fs.existsSync(path.join(src, `assets/og-${v.id}.png`))) fs.copyFileSync(path.join(src, `assets/og-${v.id}.png`), path.join(out, `${v.id}/assets/og.png`));
  const urls = [];
  for (const [lang, t] of Object.entries(langs)) {
    const pages = pageList(t);
    for (const page of pages) {
      const ctx = makeCtx({ t, lang, v, path: page.path, pages });
      const body = page.kind === 'home' ? homes[v.id](ctx) : bodies[page.kind](ctx, page);
      write(`${v.id}/${lang}/${page.path}index.html`, documentHtml(ctx, page, body));
      if (!page.minor) urls.push([lang, page.path]);
      count++;
    }
  }
  // Variant root sends visitors to the Russian version.
  write(`${v.id}/index.html`, `<!doctype html><html lang="ru"><meta charset="utf-8"><title>${site.name}</title><meta name="robots" content="noindex"><link rel="canonical" href="${site.url}${v.id}/ru/"><meta http-equiv="refresh" content="0; url=ru/"><a href="ru/">${site.name}</a></html>\n`);
  write(`${v.id}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map(([l, p]) => `<url><loc>${site.url}${v.id}/${l}/${p}</loc><lastmod>${site.published}</lastmod><xhtml:link rel="alternate" hreflang="ru" href="${site.url}${v.id}/ru/${p}"/><xhtml:link rel="alternate" hreflang="en" href="${site.url}${v.id}/en/${p}"/></url>`).join('\n')}\n</urlset>\n`);
  write(`${v.id}/llms.txt`, llms(v));
}

function llms(v) {
  const t = ru, P = t.prices, u = `${site.url}${v.id}/`;
  const m = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸';
  return `# ${site.name}

> ${t.brandRu}. ${t.footer.about} Работает с 2020 года. Главный тренер: ${t.coach.name}, кандидат в мастера спорта, 13 лет в профессиональном спорте.

## Главное
- Город: Алматы, Казахстан. Каток Сункар (филиал MegaIce), ${site.street.ru}. Зимой также уличные катки по договорённости.
- Формат: только персональные тренировки (один на один, вдвоём или мини-группа от 3 человек). Тренировка длится 1 час.
- Возраст: дети от 3 лет, взрослые без ограничений, действующие спортсмены.
- Запись: WhatsApp и телефон ${site.phoneText}. Ответ по будням с 8:00 до 19:00. Предоплата не нужна.
- Языки сайта: русский и английский.

## Цены (тренер ${t.coach.name})
- ${P.trialName}: ${m(P.trial)}
${P.rows.map((r) => `- ${r.name} (${r.sub}): ${m(r.single)} за занятие, абонемент на 8 занятий ${m(r.pack)}`).join('\n')}
- ${P.office.name}: ${m(P.office.price)} за час
- В цену входит только работа тренера. Вход на лёд (3 000–5 000 ₸), прокат коньков и аренда зала оплачиваются отдельно.
- Абонемент действует месяц. Перенос не позже чем за сутки. Заморозка до недели. Возврата нет.

## Страницы
${pageList(t).filter((p) => !p.minor).map((p) => `- [${p.name || t.common.home}](${u}ru/${p.path}): ${p.desc}`).join('\n')}

## English
${pageList(en).filter((p) => !p.minor).map((p) => `- [${p.name || en.common.home}](${u}en/${p.path}): ${p.desc}`).join('\n')}
`;
}

// Entry page: compare the variants side by side.
for (const v of variants) { const f = path.join(src, `assets/preview-${v.id}.jpg`); if (fs.existsSync(f)) fs.copyFileSync(f, path.join(out, `assets/preview-${v.id}.jpg`)); }
write('index.html', read('chooser.html').replaceAll('{{mark}}', mark()));
write('404.html', read('chooser.html').replaceAll('{{mark}}', mark()).replace('<base href="./">', `<base href="${new URL(site.url).pathname}">`));
write('robots.txt', site.index ? `User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n` : 'User-agent: *\nAllow: /\n');
console.log(`built ${count} pages`);
