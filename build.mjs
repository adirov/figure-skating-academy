// Static site builder: node build.mjs  ->  dist/
import fs from 'node:fs';
import path from 'node:path';
import { site, variants } from './src/site.mjs';
import ru from './src/content/ru.mjs';
import en from './src/content/en.mjs';
import { makeCtx } from './src/lib.mjs';
import { pageList, bodies, documentHtml } from './src/pages.mjs';
import { homes } from './src/home.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(root, 'dist');
const src = path.join(root, 'src');
const read = (p) => fs.readFileSync(path.join(src, p), 'utf8');
const write = (p, s) => { const f = path.join(out, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };

const preload = {
  a: ['montserrat-cyrillic-wght-normal.woff2', 'onest-cyrillic-wght-normal.woff2'],
  b: ['playfair-display-cyrillic-wght-normal.woff2', 'onest-cyrillic-wght-normal.woff2'],
  c: ['oswald-cyrillic-wght-normal.woff2', 'onest-cyrillic-wght-normal.woff2'],
};
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(src, 'assets/fonts'), path.join(out, 'assets/fonts'), { recursive: true });
if (fs.existsSync(path.join(src, 'assets/photos'))) fs.cpSync(path.join(src, 'assets/photos'), path.join(out, 'assets/photos'), { recursive: true });
write('assets/app.js', read('assets/app.js'));
write('.nojekyll', '');

const langs = { ru, en };
let count = 0;
for (const v0 of variants) {
  if (only && !only.includes(v0.id)) continue;
  const v = { ...v0, preload: preload[v0.id] };
  write(`${v.id}/assets/site.css`, read('assets/fonts.css') + read('assets/base.css') + read(`assets/${v.id}.css`));
  const ink = v.id === 'b' ? '#4F6B8F' : '#5B0015';
  write(`${v.id}/assets/favicon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#5B0015"/><g transform="translate(5 4) scale(.2)"><path fill="#F5F1EA" d="M100 8 C100 76.08 117.68 100 168 100 C117.68 100 100 123.92 100 192 C100 123.92 82.32 100 32 100 C82.32 100 100 76.08 100 8Z"/><path fill="none" stroke="#80AEE8" stroke-width="9" stroke-linecap="round" d="M54.4 152 C45 145 51.8 126 66.5 119 C82.8 111 96.6 108 106 105 C122.4 100 143 92 153.3 78 C159.3 68 143 65 120.6 71"/></g></svg>`);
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

> ${t.brandRu}. ${t.footer.about} Работает с 2020 года. Основатель и главный тренер: ${t.coach.name}.

## Главное
- Город: Алматы, Казахстан. Крытый каток Сункар (филиал MegaIce), ${site.street.ru}. Тренировки круглый год.
- Форматы: индивидуально, вдвоём и мини-группы. В группе начинающих не более 4 детей, в остальных группах до 6 человек. Тренировка длится 1 час.
- Возраст: дети от 3 лет, подростки, взрослые любители без ограничений по возрасту, действующие спортсмены.
- Тренеры: ${P.coaches.map((c) => `${c.tier.toLowerCase()} ${c.name}`).join(', ')}. Стоимость зависит от категории тренера.
- Запись: WhatsApp и телефон ${site.phoneText}. Ответ по будням с 8:00 до 19:00. Предоплата не требуется.
- Языки сайта: русский и английский.

${P.coaches.map((c) => `## Стоимость: ${c.tier} (${c.name})
- ${P.trialName}: ${m(c.trial)}, ${P.extra} + ${m(c.trialExtra)}
${P.formats.map((r) => `- ${r.name} (${r.sub}): ${m(c.rows[r.id][0])} за занятие, абонемент на 8 занятий ${m(c.rows[r.id][1])}`).join('\n')}
- ${c.office.name}: ${m(c.office.price)} за час, ${P.extra} + ${m(c.office.extra)}`).join('\n\n')}

## Условия
- В стоимость входит работа тренера. Билет для входа на лёд (3 000–5 000 ₸), прокат коньков и аренда зала оплачиваются катку отдельно.
- Абонемент действует месяц. Перенос не позднее, чем за сутки. Заморозка не более недели. Возврата нет.

## Страницы
${pageList(t).filter((p) => !p.minor).map((p) => `- [${p.name || t.common.home}](${u}ru/${p.path}): ${p.desc}`).join('\n')}

## English
${pageList(en).filter((p) => !p.minor).map((p) => `- [${p.name || en.common.home}](${u}en/${p.path}): ${p.desc}`).join('\n')}
`;
}

// Site root and unknown addresses lead to the Russian home page.
const go = (to) => `<!doctype html><html lang="ru"><meta charset="utf-8"><title>${site.name}</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">${site.name}</a></html>\n`;
write('index.html', go('a/ru/'));
{
  const root = new URL(site.url).pathname;
  const l = (to, label) => `<li><a class="btn btn--ghost" href="${root}a/${to}"><span>${label}</span></a></li>`;
  write('404.html', `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Страница не найдена | ${site.name}</title><link rel="stylesheet" href="${root}a/assets/site.css"></head><body><main class="wrap nf"><p><a href="${root}a/ru/"><b>${site.name}</b></a></p><h1>Страница не найдена</h1><p>Возможно, адрес изменился. Перейдите в один из разделов.</p><ul>${l('ru/', 'Главная')}${l('ru/prices/', 'Стоимость')}${l('ru/contacts/', 'Контакты')}</ul><h1 lang="en">Page not found</h1><p lang="en">The address may have changed. Please choose a section.</p><ul lang="en">${l('en/', 'Home')}${l('en/prices/', 'Rates')}${l('en/contacts/', 'Contacts')}</ul></main></body></html>\n`);
}
write('robots.txt', site.index ? `User-agent: *\nAllow: /\nSitemap: ${site.url}a/sitemap.xml\n` : 'User-agent: *\nAllow: /\n');
console.log(`built ${count} pages`);
