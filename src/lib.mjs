import { createHash } from 'node:crypto';
import { readFileSync as _rf, readdirSync as _rd } from 'node:fs';
const _ad = new URL('./assets/', import.meta.url);
const VER = createHash('md5').update(_rd(_ad).filter((f) => /\.(css|js)$/.test(f)).sort().map((f) => _rf(new URL(f, _ad))).join('')).digest('hex').slice(0, 8);
// Shared helpers and content blocks used by every design variant.
import { site } from './site.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const money = (n, lang) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'ru' ? ' ' : ',') + ' ₸';
export const minTrial = (t) => Math.min(...t.prices.coaches.map((c) => c.trial));
export const fromPrice = (t, lang) => `${t.common.from} ${money(minTrial(t), lang)}`;
// Children and athletes train only with the elite coach, so their pages show her trial rate.
export const eliteOnly = (ctx) => /^programs\/(kids|athletes)\//.test(ctx.path);
export const trialPrice = (ctx) => /^programs\/off-ice\//.test(ctx.path) ? `${ctx.t.common.from} ${money(Math.min(...ctx.t.prices.coaches.map((c) => c.office.price)), ctx.lang)}` : eliteOnly(ctx) ? money(ctx.t.prices.coaches.find((c) => c.id === 'elite').trial, ctx.lang) : fromPrice(ctx.t, ctx.lang);
// Texts may hold prices as {elite.solo}, {elite.solo8} (8-lesson pass), {elite.trial}, {elite.office},
// {elite.solo.month} (pass plus ice tickets) and links as [[prices/|text]]. Prices come from t.prices only.
const ICE = [3000, 5000], PACK = 8;
export const fill = (t, s) => String(s).replace(/\{(\w+)\.(\w+?)(8|\.month)?\}/g, (m, coach, what, kind) => {
  const c = t.prices.coaches.find((x) => x.id === coach);
  const n = what === 'trial' ? c.trial : what === 'trialExtra' ? c.trialExtra : what === 'office' ? c.office.price : what === 'officeExtra' ? c.office.extra : c.rows[what][kind ? 1 : 0];
  if (!n) throw new Error('Unknown price ' + m);
  if (kind !== '.month') return money(n, t.lang);
  const [a, b] = ICE.map((i) => money(n + i * PACK, t.lang));
  return t.lang === 'ru' ? `от ${a} до ${b}` : `${a} to ${b}`;
});
export const plain = (t, s) => fill(t, s).replace(/\[\[[^|\]]*\|([^\]]*)\]\]/g, '$1');
export const rich = (ctx, s) => fill(ctx.t, s).replace(/\[\[([^|\]]*)\|([^\]]*)\]\]/g, (m, to, text) => {
  if (!ctx.pages.some((p) => p.path === to)) throw new Error('No page for link ' + to);
  return `<a href="${ctx.href(to)}">${text}</a>`;
});
export const updated = (ctx) => `<time datetime="${site.updated}">${ctx.lang === 'ru' ? site.updated.split('-').reverse().join('.') : new Date(site.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time>`;
export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const arrow = '<svg class="arr" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const waIcon = '<svg class="wa" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 0 0-7.700 13.600L3 21l4.500-1.200A9 9 0 1 0 12 3Z"/><path d="M9.200 8.200c-.6 1.200.2 3 1.700 4.600s3.400 2.400 4.700 1.800"/></g></svg>';

// The brand mark: a school figure (a figure eight traced on ice) drawn as one line.
export const mark = (cls = '') => `<svg class="mark ${cls}" viewBox="24 4 152 192" width="34" height="42" aria-hidden="true"><path fill="currentColor" d="M100 8 C100 76.08 117.68 100 168 100 C117.68 100 100 123.92 100 192 C100 123.92 82.32 100 32 100 C82.32 100 100 76.08 100 8Z"/><path fill="none" stroke="#80AEE8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M54.4 152 C45 145 51.8 126 66.5 119 C82.8 111 96.6 108 106 105 C122.4 100 143 92 153.3 78 C159.3 68 143 65 120.6 71"/></svg>`;

// Blade traces: decorative line art built from real compulsory figures (circles, loops, three-turns).
export const traces = (cls = '') => `<svg class="traces ${cls}" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-linecap="round"><circle pathLength="1" cx="210" cy="150" r="96" stroke-width="1.1"/><circle pathLength="1" cx="210" cy="342" r="96" stroke-width="1.1"/><path pathLength="1" stroke-width="1.1" d="M390 60c60 10 110 60 110 122s-48 110-108 110-104-42-104-96 38-88 84-88 74 30 74 66-26 58-56 58"/><path pathLength="1" stroke-width=".8" d="M30 300c80-70 170-90 250-60s130 20 180-30 90-70 130-60"/><path pathLength="1" stroke-width=".8" d="M470 330c20-34 52-40 64-18s-10 44-30 30 4-52 36-58"/></g></svg>`;

export function makeCtx({ t, lang, v, path, pages }) {
  const depth = path === '' ? 0 : path.split('/').filter(Boolean).length;
  const up = '../'.repeat(depth);
  const ctx = {
    ver: VER,
    t, lang, v, path, pages,
    href: (to) => (up + to) || './',
    asset: (p) => `${up}../assets/${p}`,
    shared: (p) => `${up}${v.dir ? '../../' : '../'}assets/${p}`,
    other: lang === 'ru' ? 'en' : 'ru',
    langHref: () => `${up}../${lang === 'ru' ? 'en' : 'ru'}/${path}`,
    // The GitHub Pages copy points search engines to the domain once there is one.
    abs: (l, p) => `${site.domain ? `https://${site.domain}/` : site.url + v.dir}${l}/${p}`,
    wa: (text) => waLink(text || t.waText),
  };
  return ctx;
}

export const btn = (href, label, kind = 'primary', extra = '') =>
  `<a class="btn btn--${kind}" href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''}${extra}><span>${label}</span>${kind === 'wa' || kind === 'primary-wa' ? waIcon : arrow}</a>`;

export const waBtn = (ctx, label, text, kind = 'primary') =>
  `<a class="btn btn--${kind}" href="${esc(ctx.wa(text))}" target="_blank" rel="noopener" data-wa><span>${label || ctx.t.cta.trial}</span>${waIcon}</a>`;

export const secHead = (kicker, title, lead, tag = 'h2') =>
  `<header class="sh">${kicker ? `<p class="sh-k">${kicker}</p>` : ''}<${tag} class="sh-t">${title}</${tag}>${lead ? `<p class="sh-l">${lead}</p>` : ''}</header>`;

// Temporary stock photos (Unsplash licence) until the school's own pictures arrive. Replace ids in site.photos.
export const localImg = (ctx, id, alt, eager = false, sizes = '(max-width: 900px) 100vw, 50vw') => `<img src="${ctx.shared(id + '-1600.jpg')}" srcset="${ctx.shared(id + '-800.jpg')} 800w, ${ctx.shared(id + '-1600.jpg')} 1600w" sizes="${sizes}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

// A row of school photos for a page; empty list shows nothing.
// Each photo opens full size in the viewer (app.js); landscape photos take two columns.
export const gallery = (ctx, ids, alt, cls = '') => ids && ids.length ? `<ul class="gal ${ids.length === 2 ? 'gal--two' : cls}" data-gal>${ids.map((id, i) => { const w = site.wide.includes(id); return `<li class="ph ph--img${w ? ' gal-w' : ''}"><a href="${ctx.shared(id + '-1600.jpg')}" data-zoom aria-label="${esc(ctx.t.gallery.open)}">${localImg(ctx, id, `${alt}, ${ctx.t.gallery.photo} ${i + 1}`, false, w ? '(max-width: 700px) 100vw, 50vw' : '(max-width: 700px) 50vw, 25vw')}</a></li>`; }).join('')}</ul>` : '';
export const strip = (ctx, key) => gallery(ctx, site.strip[key], ctx.t.gallery.alt, 'gal--row');

export const photo = (ctx, key, cls = '', eager = false) => {
  const id = site.photos[key];
  if (!id) return `<figure class="ph ${cls}" data-photo="${key}">${traces()}<figcaption><span class="ph-l">${ctx.t.photo.label}</span><span class="ph-c">${ctx.t.photo[key]}</span></figcaption></figure>`;
  // School photos live in assets/photos as NAME-800.jpg and NAME-1600.jpg.
  if (id.startsWith('photos/')) return `<figure class="ph ph--img ${cls}" data-photo="${key}">${localImg(ctx, id, ctx.t.photoAlt[key], eager)}</figure>`;
  const u = (w) => `https://images.unsplash.com/photo-${id}?auto=format&amp;fit=crop&amp;q=70&amp;w=${w}`;
  return `<figure class="ph ph--img ${cls}" data-photo="${key}"><img src="${u(1000)}" srcset="${u(600)} 600w, ${u(1000)} 1000w, ${u(1600)} 1600w" sizes="(max-width: 900px) 100vw, 50vw" alt="${esc(ctx.t.photoAlt[key])}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"><figcaption><span class="ph-l">${ctx.t.photo.demo}</span></figcaption></figure>`;
};

export function header(ctx) {
  const { t } = ctx;
  const cur = (slug) => (ctx.path.startsWith(slug + '/') ? ' aria-current="page"' : '');
  const links = t.nav.map(([slug, label]) => `<li><a href="${ctx.href(slug + '/')}"${cur(slug)}>${label}</a></li>`).join('');
  const more = t.navMore.map(([slug, label]) => `<li><a href="${ctx.href(slug + '/')}"${cur(slug)}>${label}</a></li>`).join('');
  return `<a class="skip" href="#main">${t.skip}</a>
<header class="hd" data-hd>
  <div class="hd-in">
    <a class="logo" href="${ctx.href('')}" aria-label="${t.brand}">${mark()}<span class="logo-t"><span class="logo-2">Figure Skating</span><span class="logo-3">Academy</span></span></a>
    <button class="hd-burger" type="button" aria-expanded="false" aria-controls="nav" data-burger><span class="vh">${t.menu}</span><i></i><i></i></button>
    <nav class="nav" id="nav" aria-label="${t.menu}">
      <ul class="nav-main">${links}</ul>
      <div class="nav-x" data-navx><button class="nav-x-b" type="button" aria-expanded="false" aria-controls="nav-more"${t.navMore.some(([s]) => ctx.path.startsWith(s + '/')) ? ' data-cur' : ''}>${t.more}<svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button><ul class="nav-more" id="nav-more">${more}</ul></div>
      <div class="nav-side">
        <a class="lang" href="${ctx.langHref()}" hreflang="${ctx.other}" lang="${ctx.other}">${ctx.other === 'en' ? 'EN' : 'RU'}</a>
        ${waBtn(ctx, t.cta.book, t.waText, 'small')}
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(ctx) {
  const { t } = ctx;
  const all = [...t.nav, ...t.navMore];
  return `<footer class="ft">
  <div class="ft-in">
    <div class="ft-brand">
      <a class="logo" href="${ctx.href('')}">${mark()}<span class="logo-t"><span class="logo-2">Figure Skating</span><span class="logo-3">Academy</span></span></a>
      <p>${t.footer.about}</p>
    </div>
    <nav class="ft-nav" aria-label="${t.footer.nav}"><p class="ft-h">${t.footer.nav}</p><ul>${all.map(([s, l]) => `<li><a href="${ctx.href(s + '/')}">${l}</a></li>`).join('')}${site.hosting ? '' : `<li><a href="${ctx.href('for-coaches/')}">${t.lang === 'en' ? 'For coaches' : 'Для тренеров'}</a></li>`}</ul></nav>
    <div class="ft-contact"><p class="ft-h">${t.footer.contact}</p>
      <ul>
        <li><a href="${esc(ctx.wa())}" target="_blank" rel="noopener">WhatsApp</a></li>
        <li><a href="tel:${site.phone}">${site.phoneText}</a></li>
        <li><a href="mailto:${site.email}">${site.email}</a></li>
        ${site.instagram ? `<li><a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a></li>` : ''}
        <li>${t.contacts.address}</li>
        <li>${t.contacts.hours}</li>
      </ul>
    </div>
  </div>
  <div class="ft-low"><span>© ${site.year} ${t.brand}. ${t.footer.rights}</span><a href="${ctx.href('privacy/')}">${t.footer.privacy}</a></div>
</footer>`;
}

export const crumbs = (ctx, trail) =>
  `<nav class="crumbs" aria-label="breadcrumb"><ol><li><a href="${ctx.href('')}">${ctx.t.common.home}</a></li>${trail.map(([p, l], i) => (i === trail.length - 1 ? `<li aria-current="page">${l}</li>` : `<li><a href="${ctx.href(p)}">${l}</a></li>`)).join('')}</ol></nav>`;

export const pageHead = (ctx, { h1, lead, trail, kicker }) =>
  `<section class="pg-head"><div class="wrap">${crumbs(ctx, trail)}${kicker ? `<p class="pg-k">${kicker}</p>` : ''}<h1 class="pg-t">${h1}</h1>${lead ? `<p class="pg-l">${lead}</p>` : ''}</div>${traces('pg-traces')}</section>`;

/* ---------- content blocks ---------- */

export function programCards(ctx, { numbered = true, extra = true } = {}) {
  const { t } = ctx;
  const items = Object.values(t.programs.items);
  return `<ol class="progs">${items
    .map((p, i) => `<li class="prog"><a href="${ctx.href('programs/' + p.slug + '/')}">${numbered ? `<span class="prog-n">${String(i + 1).padStart(2, '0')}</span>` : ''}<span class="prog-b"><span class="prog-t">${p.name}</span><span class="prog-s">${p.short}</span></span>${arrow}</a></li>`)
    .join('')}${extra ? `<li class="prog prog--extra"><a href="${ctx.href('events/')}">${numbered ? `<span class="prog-n">${String(items.length + 1).padStart(2, '0')}</span>` : ''}<span class="prog-b"><span class="prog-t">${t.programs.extra.name}</span><span class="prog-s">${t.programs.extra.short}</span></span>${arrow}</a></li>` : ''}</ol>`;
}

export function picker(ctx) {
  const { t } = ctx;
  return `<div class="picker" data-tabs>
  <div class="picker-tabs" role="tablist" aria-label="${t.home.pickerTitle}">${t.picker.map((p, i) => `<button type="button" role="tab" id="pk-${p.id}" aria-controls="pkp-${p.id}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''} data-tab>${p.label}</button>`).join('')}</div>
  ${t.picker
    .map((p, i) => {
      const prog = t.programs.items[p.program];
      return `<div class="picker-panel" role="tabpanel" id="pkp-${p.id}" aria-labelledby="pk-${p.id}" ${i ? 'hidden' : ''} data-panel>
      <p class="picker-prog">${prog.name}</p>
      <p class="picker-text">${p.text}</p>
      <div class="picker-act">${waBtn(ctx, t.cta.trial, p.wa)}${btn(ctx.href('programs/' + prog.slug + '/'), t.cta.more, 'ghost')}</div>
    </div>`;
    })
    .join('')}
</div>`;
}

// Three formats as tabs; each panel lists the price for both coach categories.
export function formats(ctx) {
  const { t, lang } = ctx;
  const P = t.prices;
  const n = ['1', '2', '3+'];
  return `<div class="formats" data-tabs>
  <div class="formats-tabs" role="tablist" aria-label="${t.home.formatsTitle}">${P.formats.map((r, i) => `<button type="button" role="tab" id="fm-${r.id}" aria-controls="fmp-${r.id}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''} data-tab><span class="formats-n">${n[i]}</span><span class="formats-name">${r.name}</span></button>`).join('')}</div>
  ${P.formats
    .map((r, i) => `<div class="formats-panel" role="tabpanel" id="fmp-${r.id}" aria-labelledby="fm-${r.id}" ${i ? 'hidden' : ''} data-panel>
    <p class="formats-sub">${r.sub}</p>
    <table class="tiers"><thead><tr><td></td><th scope="col">${P.cols[1]}</th><th scope="col">${P.cols[2]}</th></tr></thead><tbody>${P.coaches.map((c) => `<tr><th scope="row">${c.tier}</th><td data-l="${P.cols[1]}">${money(c.rows[r.id][0], lang)}</td><td data-l="${P.cols[2]}">${money(c.rows[r.id][1], lang)}</td></tr>`).join('')}</tbody></table>
  </div>`)
    .join('')}
  <p class="formats-note"><span>${P.trialName}: <b>${fromPrice(t, lang)}</b></span>${btn(ctx.href('prices/'), t.cta.prices, 'link')}</p>
</div>`;
}

export function steps(ctx) {
  return `<ol class="steps">${ctx.t.home.steps.map(([h, p], i) => `<li class="step"><span class="step-n">${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;
}

export function factsRow(ctx) {
  return `<dl class="facts">${ctx.t.facts.map(([n, l]) => `<div class="fact"><dt>${n}</dt><dd>${l}</dd></div>`).join('')}</dl>`;
}

export function scheduleTable(ctx, { compact = false } = {}) {
  const { t } = ctx;
  return `<table class="sched${compact ? ' sched--compact' : ''}" data-sched><caption class="vh">${t.schedule.h1}</caption><thead><tr><th scope="col">${t.schedule.cols[0]}</th><th scope="col">${t.schedule.cols[1]}</th></tr></thead><tbody>${t.schedule.days.map(([d, h], i) => `<tr data-day="${(i + 1) % 7}"><th scope="row">${d}<span class="sched-today" hidden>${t.common.today}</span></th><td>${h}</td></tr>`).join('')}</tbody></table>`;
}

export function bringList(ctx) {
  return `<ul class="bring">${ctx.t.schedule.bring.map((b) => `<li>${b}</li>`).join('')}</ul>`;
}

export function faqList(ctx, items) {
  return `<div class="faq">${items.map(([q, a]) => `<details class="faq-i"><summary><span>${q}</span><i aria-hidden="true"></i></summary><div class="faq-a"><p>${rich(ctx, a)}</p></div></details>`).join('')}</div>`;
}

// Prices and group times on a program page: only the coaches and groups of that program.
const PROGRAM = {
  kids: { coaches: ['elite'], groups: [0] },
  adults: { coaches: ['elite', 'master'], groups: [1, 2] },
  athletes: { coaches: ['elite'], groups: [3] },
  'off-ice': { coaches: ['elite', 'master'], office: true },
  personal: { coaches: ['elite', 'master'], formats: ['solo', 'duo'] },
};
export function programPrices(ctx, key) {
  const { t, lang } = ctx;
  const P = t.prices, S = PROGRAM[key];
  const rows = (c) => S.office
    ? `<tr><th scope="row">${c.office.name}</th><td data-l="${P.officeSub}">${money(c.office.price, lang)}</td></tr><tr><th scope="row">${P.extra}</th><td data-l="${P.officeSub}">+ ${money(c.office.extra, lang)}</td></tr>`
    : P.formats.filter((r) => !S.formats || S.formats.includes(r.id)).map((r) => `<tr><th scope="row">${r.name}</th><td data-l="${P.cols[1]}">${money(c.rows[r.id][0], lang)}</td><td data-l="${P.cols[2]}">${money(c.rows[r.id][1], lang)}</td></tr>`).join('');
  const head = S.office ? '' : `<thead><tr><td></td><th scope="col">${P.cols[1]}</th><th scope="col">${P.cols[2]}</th></tr></thead>`;
  const table = (c) => `<div class="pp"><h3>${c.tier} ${c.name}</h3><table class="tiers">${head}<tbody>${rows(c)}</tbody></table></div>`;
  const groups = S.groups ? `<div class="pp pp--groups"><h3>${t.groups.schedTitle}</h3><dl class="rules rules--tight">${S.groups.flatMap((i) => { const [, n, , when, coach] = t.groups.items[i]; return when.map(([d, h]) => `<div><dt>${d}</dt><dd><b>${h.replaceAll('<br>', ', ')}</b><br>${n} · ${coach}</dd></div>`); }).join('')}</dl></div>` : '';
  return `<div class="pps">${S.coaches.map((id) => table(P.coaches.find((c) => c.id === id))).join('')}${groups}</div><p class="note">${S.office ? '' : t.programs.perPerson + ' '}${t.common.notIncluded}</p><div class="row">${btn(ctx.href('prices/'), t.cta.prices, 'ghost')}${S.groups ? btn(ctx.href('groups/'), t.cta.groups, 'link') : ''}</div>`;
}

export const guideLinks = (ctx, slugs) => `<ul class="more">${slugs.map((x) => ctx.t.guides.items.find((g) => g.slug === x)).map((g) => `<li><a href="${ctx.href('guides/' + g.slug + '/')}"><b>${g.name}</b><span>${g.desc}</span>${arrow}</a></li>`).join('')}</ul>`;

export const proseTable = (ctx, [head, ...rows]) => `<table class="ptab"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td data-l="${head[i]}">${fill(ctx.t, c)}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;

export function guideCards(ctx) {
  const { t } = ctx;
  return `<ul class="guides">${t.guides.items.map((g, i) => `<li class="guide"><a href="${ctx.href('guides/' + g.slug + '/')}"><span class="guide-n">${String(i + 1).padStart(2, '0')}</span><h3>${g.name}</h3><p>${plain(t, g.lead)}</p><span class="guide-m">${g.mins} ${t.common.minutes}</span></a></li>`).join('')}</ul>`;
}

export function place(ctx) {
  const { t } = ctx;
  return `<div class="place"><div class="place-b"><p>${t.home.place}</p><p class="place-a"><b>${t.contacts.address}</b></p><div class="place-act">${btn(site.map2gis, t.cta.route, 'ghost')}${btn(ctx.href('schedule/'), t.schedule.h1, 'link')}</div></div><div class="place-s">${scheduleTable(ctx, { compact: true })}</div></div>`;
}

export function ctaBand(ctx, text) {
  const { t } = ctx;
  return `<section class="cta"><div class="wrap cta-in">${traces('cta-traces')}<div class="cta-b"><h2>${t.home.ctaTitle}</h2><p>${t.home.ctaLead}</p></div><div class="cta-act">${waBtn(ctx, t.cta.trial, text, 'invert')}<a class="cta-tel" href="tel:${site.phone}">${site.phoneText}</a><p class="cta-h">${t.common.replyHours}</p></div></div></section>`;
}

// Price list: the coach category is chosen first, then the table for that coach is shown.
export function priceTable(ctx) {
  const { t, lang } = ctx;
  const P = t.prices;
  const table = (c) => `<div class="ptable-wrap"><table class="ptable"><caption class="vh">${P.h1}: ${c.tier}</caption><thead><tr>${P.cols.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>
  ${c.note ? `<tr class="ptable-note"><td colspan="3">${c.note}</td></tr>` : ''}<tr class="ptable-trial"><th scope="row">${P.trialName}<small>${P.trialNote}</small></th><td colspan="2"><b>${money(c.trial, lang)}</b><small>+ ${money(c.trialExtra, lang)} ${P.extra}</small></td></tr>
  ${P.formats.map((r) => `<tr><th scope="row">${r.name}<small>${r.sub}</small></th><td data-l="${P.cols[1]}"><b>${money(c.rows[r.id][0], lang)}</b></td><td data-l="${P.cols[2]}"><b>${money(c.rows[r.id][1], lang)}</b></td></tr>`).join('')}
  <tr><th scope="row">${c.office.name}<small>${P.officeSub}</small></th><td colspan="2"><b>${money(c.office.price, lang)}</b><small>+ ${money(c.office.extra, lang)} ${P.extra}</small></td></tr>
  </tbody></table></div>`;
  return `<div class="tierpick" data-tabs>
  <h2 class="tierpick-t">${P.pickTitle}</h2>
  <div class="tierpick-tabs" role="tablist" aria-label="${P.pickTitle}">${P.coaches.map((c, i) => `<button type="button" role="tab" id="tr-${c.id}" aria-controls="trp-${c.id}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''} data-tab><span class="tierpick-tier">${c.tier}</span><span class="tierpick-name">${c.name}</span><span class="tierpick-line">${c.line}</span></button>`).join('')}</div>
  <p class="tierpick-more">${btn(ctx.href('coach/'), t.cta.coaches, 'link')}</p>
  ${P.coaches.map((c, i) => `<div class="tierpick-panel" role="tabpanel" id="trp-${c.id}" aria-labelledby="tr-${c.id}" ${i ? 'hidden' : ''} data-panel>${table(c)}</div>`).join('')}
</div>`;
}

export function calc(ctx) {
  const { t, lang } = ctx;
  const P = t.prices;
  const data = Object.fromEntries(P.coaches.map((c) => [c.id, c.rows]));
  const c0 = P.coaches[0], f0 = P.formats[0];
  return `<div class="calc" data-calc='${JSON.stringify(data)}' data-lang="${lang}">
  <fieldset><legend>${P.calcCoach}</legend>${P.coaches.map((c, i) => `<label class="chip"><input type="radio" name="calc-c" value="${c.id}" ${i ? '' : 'checked'}><span>${c.tier}</span></label>`).join('')}</fieldset>
  <fieldset><legend>${P.cols[0]}</legend>${P.formats.map((r, i) => `<label class="chip"><input type="radio" name="calc-f" value="${r.id}" ${i ? '' : 'checked'}><span>${r.name}</span></label>`).join('')}</fieldset>
  <dl class="calc-out" aria-live="polite">
    <div><dt>${P.calcSingle}</dt><dd data-o="single">${money(c0.rows[f0.id][0], lang)}</dd></div>
    <div><dt>${P.calcPack}</dt><dd data-o="pack">${money(c0.rows[f0.id][1], lang)}</dd></div>
  </dl>
  <p class="calc-per" data-o="per" hidden>${P.calcPer}</p>
</div>`;
}

export function bookingForm(ctx) {
  const { t } = ctx;
  const f = t.contacts.form;
  const sel = (name, label, opts) => `<label class="fld"><span>${label}</span><select name="${name}">${opts.map((o) => `<option>${o}</option>`).join('')}</select></label>`;
  return `<form class="form" data-waform='${esc(JSON.stringify(f.msg))}' data-phone="${site.whatsapp}" novalidate>
  <label class="fld"><span>${f.name}</span><input name="name" autocomplete="given-name" required aria-describedby="f-err"><span class="fld-err" id="f-err" role="alert" hidden>${f.err}</span></label>
  ${sel('who', f.who, f.whoOpts)}
  <label class="fld fld--s"><span>${f.age}</span><input name="age" type="number" inputmode="numeric" min="3" max="99"></label>
  ${sel('level', f.level, f.levelOpts)}
  ${sel('format', f.format, f.formatOpts)}
  ${sel('coach', f.coach, f.coachOpts)}
  <fieldset class="fld fld--days"><legend>${f.days}</legend><div>${f.dayOpts.map((d) => `<label class="chip"><input type="checkbox" name="days" value="${d}"><span>${d}</span></label>`).join('')}</div></fieldset>
  <fieldset class="fld fld--days"><legend>${f.time}</legend><div>${f.timeOpts.map((d) => `<label class="chip"><input type="checkbox" name="time" value="${d}"><span>${d}</span></label>`).join('')}</div></fieldset>
  <label class="fld fld--w"><span>${f.note}</span><textarea name="note" rows="2" placeholder="${esc(f.notePh)}"></textarea></label>
  <div class="form-act"><button class="btn btn--primary" type="submit"><span>${f.submit}</span>${waIcon}</button><p class="form-hint">${f.hint}</p><p class="form-hint" data-coachnote hidden>${f.coachNote}</p><p class="form-sent" data-sent role="status" hidden>${f.sent} <a href="#" data-sentlink target="_blank" rel="noopener">${f.sentLink}</a></p></div>
</form>`;
}

/* ---------- selling blocks ---------- */

// Flat line with the trial price, shown next to the main buttons.
export const trialTag = (ctx) => `<p class="trialtag"><span>${ctx.t.sell.offerName}</span><b>${trialPrice(ctx)}</b></p>`;

export function offer(ctx) {
  const { t, lang } = ctx;
  return `<div class="offer"><p class="offer-k">${t.sell.offerName}</p><p class="offer-p">${trialPrice(ctx)}</p><ul class="offer-l">${t.sell.offerPoints.map((p) => `<li>${p}</li>`).join('')}</ul>${waBtn(ctx, t.cta.trial, t.waText)}</div>`;
}

export function marquee(ctx) {
  const row = ctx.t.sell.marquee.map((w) => `<span>${w}</span><i></i>`).join('');
  return `<div class="mq" aria-hidden="true"><div class="mq-t">${row}${row}</div></div>`;
}

export function why(ctx) {
  return `<ol class="why">${ctx.t.sell.why.map(([h, p], i) => `<li><span class="why-n">${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;
}

export function pathBlock(ctx) {
  const { t } = ctx;
  const S = t.sell;
  return `<div class="path" data-tabs style="--n:${S.path.length - 1}">
  <div class="path-tabs" role="tablist" aria-label="${S.pathTitle}">${S.path.map(([h], i) => `<button type="button" role="tab" id="pt-${i}" aria-controls="ptp-${i}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''} data-tab><span class="path-dot"></span><span class="path-n">${String(i + 1).padStart(2, '0')}</span><span class="path-name">${h}</span></button>`).join('')}</div>
  ${S.path.map(([h, p], i) => `<div class="path-panel" role="tabpanel" id="ptp-${i}" aria-labelledby="pt-${i}" ${i ? 'hidden' : ''} data-panel><p class="path-h">${h}</p><p class="path-p">${p}</p>${waBtn(ctx, S.pathCta, S.pathWa + h + '.')}</div>`).join('')}
</div>`;
}

export function doubts(ctx) {
  return `<ul class="doubts">${ctx.t.sell.doubts.map(([q, a]) => `<li><details class="doubt"><summary><span>${q}</span><i aria-hidden="true"></i></summary><p>${a}</p></details></li>`).join('')}</ul>`;
}

export function trialSteps(ctx) {
  return `<ol class="trial">${ctx.t.sell.trial.map(([h, p], i) => `<li><span class="trial-n">${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;
}

// Both coach categories, briefly; the full story lives on the coaches page.
// Coach photo in a home page card; a coach without a photo keeps a marked place for it.
const tierPhoto = (ctx, c) => {
  const key = c.id === 'elite' ? 'coach2' : 'coach3';
  const id = site.photos[key];
  return id
    ? `<figure class="ph ph--img tiercard-ph">${localImg(ctx, id, `${c.tier} ${c.name}`, false, '(max-width: 760px) 40vw, 180px')}</figure>`
    : `<figure class="ph tiercard-ph tiercard-ph--empty">${traces()}<figcaption><span class="ph-c">${ctx.t.photo.soon}</span></figcaption></figure>`;
};

export function coachTeaser(ctx) {
  const { t } = ctx;
  return `<ul class="tiercards">${t.prices.coaches.map((c) => `<li class="tiercard tiercard--${c.id}">${tierPhoto(ctx, c)}<div class="tiercard-b"><p class="tiercard-tier">${c.tier}</p><h3>${c.name}</h3><p>${c.line}</p></div></li>`).join('')}</ul><div class="row">${btn(ctx.href('coach/'), t.cta.coaches, 'ghost')}${btn(ctx.href('prices/'), t.cta.prices, 'link')}</div>`;
}

export function stickyBar(ctx) {
  const { t, lang } = ctx;
  return `<div class="sbar" data-sbar><p><span>${t.sell.sticky}</span><b>${trialPrice(ctx)}</b></p>${waBtn(ctx, t.cta.book, t.waText)}</div>`;
}
