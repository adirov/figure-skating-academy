// Shared helpers and content blocks used by every design variant.
import { site } from './site.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const money = (n, lang) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'ru' ? ' ' : ',') + ' ₸';
export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const arrow = '<svg class="arr" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const waIcon = '<svg class="wa" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 0 0-7.700 13.600L3 21l4.500-1.200A9 9 0 1 0 12 3Z"/><path d="M9.200 8.200c-.6 1.200.2 3 1.700 4.600s3.400 2.400 4.700 1.800"/></g></svg>';

// The brand mark: a school figure (a figure eight traced on ice) drawn as one line.
export const mark = (cls = '') => `<svg class="mark ${cls}" viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><circle cx="24" cy="14" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="24" cy="34" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="24" cy="24" r="1.8" fill="currentColor"/></svg>`;

// Blade traces: decorative line art built from real compulsory figures (circles, loops, three-turns).
export const traces = (cls = '') => `<svg class="traces ${cls}" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-linecap="round"><circle pathLength="1" cx="210" cy="150" r="96" stroke-width="1.1"/><circle pathLength="1" cx="210" cy="342" r="96" stroke-width="1.1"/><path pathLength="1" stroke-width="1.1" d="M390 60c60 10 110 60 110 122s-48 110-108 110-104-42-104-96 38-88 84-88 74 30 74 66-26 58-56 58"/><path pathLength="1" stroke-width=".8" d="M30 300c80-70 170-90 250-60s130 20 180-30 90-70 130-60"/><path pathLength="1" stroke-width=".8" d="M470 330c20-34 52-40 64-18s-10 44-30 30 4-52 36-58"/></g></svg>`;

export function makeCtx({ t, lang, v, path, pages }) {
  const depth = path === '' ? 0 : path.split('/').filter(Boolean).length;
  const up = '../'.repeat(depth);
  const ctx = {
    t, lang, v, path, pages,
    href: (to) => (up + to) || './',
    asset: (p) => `${up}../assets/${p}`,
    shared: (p) => `${up}../../assets/${p}`,
    other: lang === 'ru' ? 'en' : 'ru',
    langHref: () => `${up}../${lang === 'ru' ? 'en' : 'ru'}/${path}`,
    abs: (l, p) => `${site.url}${v.id}/${l}/${p}`,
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
export const photo = (ctx, key, cls = '', eager = false) => {
  const id = site.photos[key];
  if (!id) return `<figure class="ph ${cls}" data-photo="${key}">${traces()}<figcaption><span class="ph-l">${ctx.t.photo.label}</span><span class="ph-c">${ctx.t.photo[key]}</span></figcaption></figure>`;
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
    <a class="logo" href="${ctx.href('')}" aria-label="${t.brand}">${mark()}<span class="logo-t"><span class="logo-1">Almaty</span> <span class="logo-2">Figure Skating</span> <span class="logo-3">Academy</span></span></a>
    <button class="hd-burger" type="button" aria-expanded="false" aria-controls="nav" data-burger><span class="vh">${t.menu}</span><i></i><i></i></button>
    <nav class="nav" id="nav" aria-label="${t.menu}">
      <ul class="nav-main">${links}</ul>
      <ul class="nav-more">${more}</ul>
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
      <a class="logo" href="${ctx.href('')}">${mark()}<span class="logo-t"><span class="logo-1">Almaty</span> <span class="logo-2">Figure Skating</span> <span class="logo-3">Academy</span></span></a>
      <p>${t.footer.about}</p>
    </div>
    <nav class="ft-nav" aria-label="${t.footer.nav}"><p class="ft-h">${t.footer.nav}</p><ul>${all.map(([s, l]) => `<li><a href="${ctx.href(s + '/')}">${l}</a></li>`).join('')}</ul></nav>
    <div class="ft-contact"><p class="ft-h">${t.footer.contact}</p>
      <ul>
        <li><a href="${esc(ctx.wa())}" target="_blank" rel="noopener">WhatsApp</a></li>
        <li><a href="tel:${site.phone}">${site.phoneText}</a></li>
        <li><a href="mailto:${site.email}">${site.email}</a></li>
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

export function programCards(ctx, { numbered = true } = {}) {
  const { t } = ctx;
  const items = Object.values(t.programs.items);
  return `<ol class="progs">${items
    .map((p, i) => `<li class="prog"><a href="${ctx.href('programs/' + p.slug + '/')}">${numbered ? `<span class="prog-n">${String(i + 1).padStart(2, '0')}</span>` : ''}<span class="prog-b"><span class="prog-t">${p.name}</span><span class="prog-s">${p.short}</span></span>${arrow}</a></li>`)
    .join('')}<li class="prog prog--extra"><a href="${ctx.href('events/')}">${numbered ? `<span class="prog-n">${String(items.length + 1).padStart(2, '0')}</span>` : ''}<span class="prog-b"><span class="prog-t">${t.programs.extra.name}</span><span class="prog-s">${t.programs.extra.short}</span></span>${arrow}</a></li></ol>`;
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

// Three formats as tabs; variant CSS draws them as circles (A), tickets (B) or columns (C).
export function formats(ctx) {
  const { t, lang } = ctx;
  const rows = t.prices.rows;
  const n = ['1', '2', '3+'];
  return `<div class="formats" data-tabs>
  <div class="formats-tabs" role="tablist" aria-label="${t.home.formatsTitle}">${rows.map((r, i) => `<button type="button" role="tab" id="fm-${r.id}" aria-controls="fmp-${r.id}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''} data-tab><span class="formats-n">${n[i]}</span><span class="formats-name">${r.name}</span></button>`).join('')}</div>
  ${rows
    .map((r, i) => `<div class="formats-panel" role="tabpanel" id="fmp-${r.id}" aria-labelledby="fm-${r.id}" ${i ? 'hidden' : ''} data-panel>
    <p class="formats-sub">${r.sub}</p>
    <dl><div><dt>${t.prices.cols[1]}</dt><dd>${money(r.single, lang)}</dd></div><div><dt>${t.prices.cols[2]}</dt><dd>${money(r.pack, lang)}</dd></div></dl>
    <p class="formats-save">${t.sell.saves} <b>${money(r.single * 8 - r.pack, lang)}</b>${r.per ? ' ' + t.common.perPerson : ''}</p>
  </div>`)
    .join('')}
  <p class="formats-note"><span>${t.prices.trialName}: <b>${money(t.prices.trial, lang)}</b></span>${btn(ctx.href('prices/'), t.cta.prices, 'link')}</p>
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

export function bringList(ctx, id = 'bring') {
  const { t } = ctx;
  return `<div class="bring" data-checklist="${id}"><ul>${t.schedule.bring.map((b, i) => `<li><label><input type="checkbox" data-i="${i}"><span class="bring-box" aria-hidden="true"></span><span>${b}</span></label></li>`).join('')}</ul></div>`;
}

export function faqList(ctx, items) {
  return `<div class="faq">${items.map(([q, a]) => `<details class="faq-i"><summary><span>${q}</span><i aria-hidden="true"></i></summary><div class="faq-a"><p>${a}</p></div></details>`).join('')}</div>`;
}

export function guideCards(ctx) {
  const { t } = ctx;
  return `<ul class="guides">${t.guides.items.map((g, i) => `<li class="guide"><a href="${ctx.href('guides/' + g.slug + '/')}"><span class="guide-n">${String(i + 1).padStart(2, '0')}</span><h3>${g.name}</h3><p>${g.lead}</p><span class="guide-m">${g.mins} ${t.common.minutes}</span></a></li>`).join('')}</ul>`;
}

export function place(ctx) {
  const { t } = ctx;
  return `<div class="place"><div class="place-b"><p>${t.home.place}</p><p class="place-a"><b>${t.contacts.address}</b></p><div class="place-act">${btn(site.map2gis, t.cta.route, 'ghost')}${btn(ctx.href('schedule/'), t.nav[2][1], 'link')}</div></div><div class="place-s">${scheduleTable(ctx, { compact: true })}</div></div>`;
}

export function ctaBand(ctx, text) {
  const { t } = ctx;
  return `<section class="cta"><div class="wrap cta-in">${traces('cta-traces')}<div class="cta-b"><h2>${t.home.ctaTitle}</h2><p>${t.home.ctaLead}</p></div><div class="cta-act">${waBtn(ctx, t.cta.trial, text, 'invert')}<a class="cta-tel" href="tel:${site.phone}">${site.phoneText}</a><p class="cta-h">${t.common.replyHours}</p></div></div></section>`;
}

export function priceTable(ctx) {
  const { t, lang } = ctx;
  const P = t.prices;
  return `<div class="ptable-wrap"><table class="ptable"><caption class="vh">${P.h1}</caption><thead><tr>${P.cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>
  <tr class="ptable-trial"><th scope="row">${P.trialName}<small>${P.trialNote}</small></th><td colspan="2"><b>${money(P.trial, lang)}</b></td></tr>
  ${P.rows.map((r) => `<tr><th scope="row">${r.name}<small>${r.sub}</small></th><td data-l="${P.cols[1]}"><b>${money(r.single, lang)}</b></td><td data-l="${P.cols[2]}"><b>${money(r.pack, lang)}</b></td></tr>`).join('')}
  <tr><th scope="row">${P.office.name}<small>${P.office.sub}</small></th><td colspan="2"><b>${money(P.office.price, lang)}</b></td></tr>
  </tbody></table></div>`;
}

export function calc(ctx) {
  const { t, lang } = ctx;
  const P = t.prices;
  const data = P.rows.map((r) => ({ id: r.id, single: r.single, pack: r.pack, per: r.per }));
  const r0 = P.rows[0];
  return `<div class="calc" data-calc='${JSON.stringify(data)}' data-lang="${lang}" data-wa="${site.whatsapp}">
  <fieldset><legend>${P.cols[0]}</legend>${P.rows.map((r, i) => `<label class="chip"><input type="radio" name="calc-f" value="${r.id}" ${i ? '' : 'checked'}><span>${r.name}</span></label>`).join('')}</fieldset>
  <dl class="calc-out" aria-live="polite">
    <div><dt>${P.calcSingle}</dt><dd data-o="single">${money(r0.single * 8, lang)}</dd></div>
    <div><dt>${P.calcPack}</dt><dd data-o="pack">${money(r0.pack, lang)}</dd></div>
    <div class="calc-save"><dt>${P.calcSave}</dt><dd data-o="save">${money(r0.single * 8 - r0.pack, lang)}</dd></div>
  </dl>
  <p class="calc-per" data-o="per" hidden>${P.calcPer}</p>
</div>`;
}

export function bookingForm(ctx) {
  const { t } = ctx;
  const f = t.contacts.form;
  const sel = (name, label, opts) => `<label class="fld"><span>${label}</span><select name="${name}">${opts.map((o) => `<option>${o}</option>`).join('')}</select></label>`;
  return `<form class="form" data-waform='${esc(JSON.stringify(f.msg))}' data-phone="${site.whatsapp}" novalidate>
  <label class="fld"><span>${f.name}</span><input name="name" autocomplete="given-name" required></label>
  ${sel('who', f.who, f.whoOpts)}
  <label class="fld fld--s"><span>${f.age}</span><input name="age" inputmode="numeric" maxlength="2"></label>
  ${sel('level', f.level, f.levelOpts)}
  ${sel('format', f.format, f.formatOpts)}
  <fieldset class="fld fld--days"><legend>${f.days}</legend><div>${f.dayOpts.map((d) => `<label class="chip"><input type="checkbox" name="days" value="${d}"><span>${d}</span></label>`).join('')}</div></fieldset>
  <label class="fld fld--w"><span>${f.note}</span><textarea name="note" rows="2" placeholder="${esc(f.notePh)}"></textarea></label>
  <div class="form-act"><button class="btn btn--primary" type="submit"><span>${f.submit}</span>${waIcon}</button><p class="form-hint">${f.hint}</p></div>
</form>`;
}

/* ---------- selling blocks ---------- */

// Round stamp with the trial offer; the ring of text turns slightly on hover.
export function stamp(ctx, cls = '') {
  const { t, lang } = ctx;
  const id = 'st' + Math.abs(cls.length * 7 + ctx.path.length);
  return `<a class="stamp ${cls}" href="${esc(ctx.wa())}" target="_blank" rel="noopener" aria-label="${t.sell.offerName}: ${money(t.prices.trial, lang)}">
  <svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="${id}" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"/></defs><text class="stamp-ring"><textPath href="#${id}" textLength="496" lengthAdjust="spacing">${t.sell.badge}</textPath></text></svg>
  <span class="stamp-c"><b>${money(t.prices.trial, lang)}</b><small>${t.cta.book}</small></span></a>`;
}

export const trust = (ctx) => `<ul class="trust">${ctx.t.sell.chips.map((c) => `<li>${c}</li>`).join('')}</ul>`;

export function offer(ctx) {
  const { t, lang } = ctx;
  return `<div class="offer"><p class="offer-k">${t.sell.offerName}</p><p class="offer-p">${money(t.prices.trial, lang)}</p><ul class="offer-l">${t.sell.offerPoints.map((p) => `<li>${p}</li>`).join('')}</ul>${waBtn(ctx, t.cta.trial, t.waText, 'invert')}</div>`;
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

export function coachTeaser(ctx) {
  const { t } = ctx;
  const C = t.coach;
  return `<div class="coachT">${photo(ctx, 'coach2', 'ph--tall')}<div class="coachT-b"><p class="sh-k">${t.sell.coachKicker}</p><h2 class="sh-t">${C.name}</h2><p class="coachT-r">${C.role}</p><p>${C.bio[0]}</p><dl class="rules rules--tight">${C.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><div class="row">${waBtn(ctx, t.sell.coachCta, t.sell.coachWa)}${btn(ctx.href('coach/'), t.cta.more, 'ghost')}</div></div></div>`;
}

export function stickyBar(ctx) {
  const { t, lang } = ctx;
  return `<div class="sbar" data-sbar><p><span>${t.sell.sticky}</span><b>${money(t.prices.trial, lang)}</b></p>${waBtn(ctx, t.cta.book, t.waText, 'invert')}</div>`;
}
