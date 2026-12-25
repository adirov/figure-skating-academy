// Static site builder: node build.mjs  ->  dist/
import fs from 'node:fs';
import path from 'node:path';
import { site, variants } from './src/site.mjs';
import ru from './src/content/ru.mjs';
import en from './src/content/en.mjs';
import { makeCtx, plain } from './src/lib.mjs';
import { pageList, bodies, documentHtml } from './src/pages.mjs';
import { homes } from './src/home.mjs';
import { coachesText, coachesPath } from './src/coaches.mjs';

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
  write(`${v.dir}assets/site.css`, read('assets/fonts.css').replaceAll('../../assets/fonts/', v.dir ? '../../assets/fonts/' : 'fonts/') + read('assets/base.css') + read(`assets/${v.id}.css`));
  const ink = v.id === 'b' ? '#4F6B8F' : '#5B0015';
  write(`${v.dir}assets/favicon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#5B0015"/><g transform="translate(5 4) scale(.2)"><path fill="#F5F1EA" d="M100 8 C100 76.08 117.68 100 168 100 C117.68 100 100 123.92 100 192 C100 123.92 82.32 100 32 100 C82.32 100 100 76.08 100 8Z"/><path fill="none" stroke="#80AEE8" stroke-width="9" stroke-linecap="round" d="M54.4 152 C45 145 51.8 126 66.5 119 C82.8 111 96.6 108 106 105 C122.4 100 143 92 153.3 78 C159.3 68 143 65 120.6 71"/></g></svg>`);
  for (const n of [180, 192, 512]) fs.copyFileSync(path.join(src, `assets/icon-${n}.png`), path.join(out, `${v.dir}assets/icon-${n}.png`));
  if (fs.existsSync(path.join(src, `assets/og-${v.id}.png`))) fs.copyFileSync(path.join(src, `assets/og-${v.id}.png`), path.join(out, `${v.dir}assets/og.png`));
  const urls = [];
  for (const [lang, t] of Object.entries(langs)) {
    const pages = pageList(t);
    for (const page of pages) {
      const ctx = makeCtx({ t, lang, v, path: page.path, pages });
      const body = page.kind === 'home' ? homes[v.id](ctx) : bodies[page.kind](ctx, page);
      write(`${v.dir}${lang}/${page.path}index.html`, documentHtml(ctx, page, body));
      if (!page.minor) urls.push([lang, page.path]);
      count++;
    }
  }
  // On the domain .htaccess does this with a real redirect.
  // Variant root sends visitors to the Russian version.
  if (v.dir) write(`${v.dir}index.html`, `<!doctype html><html lang="ru"><meta charset="utf-8"><title>${site.name}</title><meta name="robots" content="noindex"><link rel="canonical" href="${site.url}${v.dir}ru/"><meta http-equiv="refresh" content="0; url=ru/"><a href="ru/">${site.name}</a></html>\n`);
  write(`${v.dir}sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map(([l, p]) => `<url><loc>${site.url}${v.dir}${l}/${p}</loc><lastmod>${site.updated}</lastmod><xhtml:link rel="alternate" hreflang="ru" href="${site.url}${v.dir}ru/${p}"/><xhtml:link rel="alternate" hreflang="en" href="${site.url}${v.dir}en/${p}"/></url>`).join('\n')}\n</urlset>\n`);
  write(`${v.dir}llms.txt`, llms(v));
}

function llms(v) {
  const t = ru, P = t.prices, u = `${site.url}${v.dir}`;
  const m = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸';
  return `# ${site.name}

> ${t.brandRu}. ${t.footer.about} Работает с 2020 года. Основатель и главный тренер: ${t.coach.name}.

## Главное
- Город: Алматы, Казахстан, ${t.district}. Крытый каток Сункар (филиал MegaIce), ${site.street.ru}.
- Форматы: индивидуально, вдвоём и мини-группы. В группе начинающих не более 4 детей, в остальных группах до 6 человек. Тренировка длится 1 час.
- Возраст: дети от 3 лет, подростки, взрослые любители без ограничений по возрасту, действующие спортсмены.
- Тренеры: ${P.coaches.map((c) => `${c.tier.toLowerCase()} ${c.name}`).join(', ')}. Стоимость зависит от категории тренера.
- Запись: WhatsApp и телефон ${site.phoneText}. Ответ по будням с 8:00 до 19:00. Предоплата не требуется.
- Языки сайта: русский и английский.
- Сведения и стоимость обновлены: ${site.updated}.

## Тренеры
- ${t.coach.name}, ${t.coach.role.toLowerCase()}, ${t.coach.tier.toLowerCase()}. ${t.coach.lead} Тренирует детей от 3 лет, взрослых и спортсменов.
- ${t.coach.second.name}, ${t.coach.second.tier.toLowerCase()}. ${t.coach.second.lead} ${t.coach.second.award}, тренерский стаж 7 лет. Ведёт занятия для любителей любого возраста.

## Расписание групп
${t.groups.items.map(([h, n, , when, c]) => `- ${h} (${n}), ${c}: ${when.map(([d, x]) => `${d.toLowerCase()} ${x.replaceAll('<br>', ', ')}`).join('; ')}`).join('\n')}
- Время индивидуальных тренировок согласуется с тренером.

${P.coaches.map((c) => `## Стоимость: ${c.tier} (${c.name})
- ${P.trialName}: ${m(c.trial)}, ${P.extra} + ${m(c.trialExtra)}
${P.formats.map((r) => `- ${r.name} (${r.sub}): ${m(c.rows[r.id][0])} за занятие, абонемент на 8 занятий ${m(c.rows[r.id][1])}`).join('\n')}
- ${c.office.name}: ${m(c.office.price)} за час, ${P.extra} + ${m(c.office.extra)}`).join('\n\n')}

## Условия
- В стоимость входит работа тренера. Билет для входа на лёд (3 000–5 000 ₸), прокат коньков и аренда зала оплачиваются катку отдельно.
- Абонемент действует месяц. Перенос не позднее, чем за сутки. Заморозка не более недели. Возврата нет.

## Вопросы и ответы
${t.faq.items.map(([q, a]) => `- ${q} ${plain(t, a)}`).join('\n')}

## Работа тренером (вакансия)
${(() => { const c = coachesText('ru'); return `${c.lead}\n${c.faq.map(([q, a]) => `- ${q} ${a}`).join('\n')}\n- Страница вакансии: ${u}ru/${coachesPath}`; })()}

## Страницы
${pageList(t).filter((p) => !p.minor).map((p) => `- [${p.name || t.common.home}](${u}ru/${p.path}): ${p.desc}`).join('\n')}

## English
${pageList(en).filter((p) => !p.minor).map((p) => `- [${p.name || en.common.home}](${u}en/${p.path}): ${p.desc}`).join('\n')}
`;
}

// Site root and unknown addresses lead to the Russian home page.
const go = (to) => `<!doctype html><html lang="ru"><meta charset="utf-8"><title>${site.name}</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">${site.name}</a></html>\n`;
const dir = variants[0].dir;
write('index.html', go(`${dir}ru/`));
{
  const root = new URL(site.url).pathname;
  const l = (to, label) => `<li><a class="btn btn--ghost" href="${root}${dir}${to}"><span>${label}</span></a></li>`;
  write('404.html', `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Страница не найдена | ${site.name}</title><link rel="stylesheet" href="${root}${dir}assets/site.css"></head><body><main class="wrap nf"><p><a href="${root}${dir}ru/"><b>${site.name}</b></a></p><h1>Страница не найдена</h1><p>Возможно, адрес изменился. Перейдите в один из разделов.</p><ul>${l('ru/', 'Главная')}${l('ru/prices/', 'Стоимость')}${l('ru/contacts/', 'Контакты')}</ul><h1 lang="en">Page not found</h1><p lang="en">The address may have changed. Please choose a section.</p><ul lang="en">${l('en/', 'Home')}${l('en/prices/', 'Rates')}${l('en/contacts/', 'Contacts')}</ul></main></body></html>\n`);
}
write('robots.txt', site.index ? `User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n` : 'User-agent: *\nAllow: /\n');
if (site.hosting) write('.htaccess', htaccess());
// Public IndexNow key: lets us tell Bing and Yandex about changed pages without an account there.
if (site.hosting) write('bb58713435b79a01da30489ca9076c63.txt', 'bb58713435b79a01da30489ca9076c63');
// Proves ownership of the domain to Google Search Console; must stay on the site.
if (site.hosting) write('google04795e42bb777053.html', 'google-site-verification: google04795e42bb777053.html');

// Apache hosting (hoster.kz): one address (https, no www), real redirects, caching. Generated: do not edit on the server.
function htaccess() {
  const host = site.domain.replaceAll('.', '\\.');
  return `# Generated by build.mjs. Do not edit on the server: the next deploy overwrites it.
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddDefaultCharset utf-8
AddType font/woff2 .woff2

<IfModule mod_rewrite.c>
RewriteEngine On
RewriteRule ^\\.well-known/acme-challenge/ - [L]
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !=https
RewriteRule ^ https://${site.domain}%{REQUEST_URI} [R=301,L]
RewriteCond %{HTTP_HOST} ^www\\.${host}$ [NC]
RewriteRule ^ https://${site.domain}%{REQUEST_URI} [R=301,L]
# Addresses of the GitHub Pages copy.
RewriteRule ^a/(.*)$ /$1 [R=301,L]
# Removed guide.
RewriteRule ^(ru|en)/guides/teach-child-to-skate/?$ /$1/programs/kids/ [R=301,L]
# Addresses without a language go to the Russian page when it exists.
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{DOCUMENT_ROOT}/ru/$1 -d
RewriteRule ^(.+?)/?$ /ru/$1/ [R=301,L]
RewriteRule ^$ /ru/ [R=301,L]
</IfModule>

<IfModule mod_headers.c>
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set X-Frame-Options "SAMEORIGIN"
<FilesMatch "\\.(html|xml|txt)$">
Header set Cache-Control "no-cache"
</FilesMatch>
</IfModule>

# CSS and JS addresses carry a version (?v=), so long caching is safe.
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/jpeg "access plus 30 days"
ExpiresByType image/png "access plus 30 days"
ExpiresByType image/svg+xml "access plus 30 days"
ExpiresByType font/woff2 "access plus 1 year"
ExpiresByType text/css "access plus 1 year"
ExpiresByType application/javascript "access plus 1 year"
ExpiresByType text/javascript "access plus 1 year"
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml application/xml application/javascript text/javascript image/svg+xml
</IfModule>
`;
}
console.log(`built ${count} pages`);
