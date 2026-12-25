// Inner pages (same content for every variant) and the document shell with SEO markup.
import { site } from './site.mjs';
import * as L from './lib.mjs';
import { coachesPage, coachesBody, coachesLd } from './coaches.mjs';

const { esc, money, secHead, btn, waBtn, photo } = L;

/* ---------- page list ---------- */
export function pageList(t) {
  const P = t.programs.items;
  const list = [
    { path: '', kind: 'home', title: t.home.title, desc: t.home.desc },
    { path: 'programs/', kind: 'programs', title: t.programs.title, desc: t.programs.desc, name: t.programs.h1 },
    ...Object.values(P).map((p) => ({ path: `programs/${p.slug}/`, kind: 'program', key: p.slug, title: p.title, desc: p.desc, name: p.name })),
    { path: 'prices/', kind: 'prices', title: t.prices.title, desc: t.prices.desc, name: t.prices.h1 },
    { path: 'private-lessons/', kind: 'personal', title: t.personal.title, desc: t.personal.desc, name: t.personal.h1 },
    { path: 'schedule/', kind: 'schedule', title: t.schedule.title, desc: t.schedule.desc, name: t.schedule.h1 },
    { path: 'coach/', kind: 'coach', title: t.coach.title, desc: t.coach.desc, name: t.coach.h1 },
    { path: 'groups/', kind: 'groups', title: t.groups.title, desc: t.groups.desc, name: t.groups.h1 },
    { path: 'invite/', kind: 'invite', title: t.invite.title, desc: t.invite.desc, name: t.invite.h1 },
    { path: 'events/', kind: 'events', title: t.events.title, desc: t.events.desc, name: t.events.h1 },
    { path: 'reviews/', kind: 'reviews', title: t.reviews.title, desc: t.reviews.desc, name: t.reviews.h1 },
    { path: 'faq/', kind: 'faq', title: t.faq.title, desc: t.faq.desc, name: t.faq.h1 },
    { path: 'guides/', kind: 'guides', title: t.guides.title, desc: t.guides.desc, name: t.guides.h1 },
    ...t.guides.items.map((g) => ({ path: `guides/${g.slug}/`, kind: 'guide', key: g.slug, title: g.title, desc: g.desc, name: g.name })),
    { path: 'contacts/', kind: 'contacts', title: t.contacts.title, desc: t.contacts.desc, name: t.contacts.h1 },
    { path: 'reviews/moderation/', kind: 'moderation', title: t.lang === 'en' ? 'Review moderation' : 'Модерация отзывов', desc: '', name: t.lang === 'en' ? 'Moderation' : 'Модерация', minor: true },
    coachesPage(t.lang),
    { path: 'privacy/', kind: 'privacy', title: t.privacy.title, desc: t.privacy.desc, name: t.privacy.h1, minor: true },
  ].filter(Boolean);
  return list.map((p) => ({ ...p, desc: L.plain(t, p.desc) }));
}

/* ---------- inner page bodies ---------- */
const sec = (cls, inner) => `<section class="sec ${cls}"><div class="wrap">${inner}</div></section>`;

export const bodies = {
  coaches: coachesBody,
  programs(ctx) {
    const { t } = ctx;
    return (
      L.pageHead(ctx, { h1: t.programs.h1, lead: t.programs.lead, trail: [['programs/', t.programs.h1]] }) +
      sec('sec--progs', L.programCards(ctx)) +
      sec('sec--gal', L.strip(ctx, 'programs')) +
      sec('sec--tint', secHead(t.home.pickerKicker, t.home.pickerTitle, t.home.pickerLead) + L.picker(ctx)) +
      sec('sec--path', secHead(t.sell.pathKicker, t.sell.pathTitle, t.sell.pathLead) + L.pathBlock(ctx)) +
      sec('sec--formats', secHead(t.home.formatsKicker, t.home.formatsTitle, t.home.formatsLead) + L.formats(ctx)) +
      L.ctaBand(ctx)
    );
  },
  program(ctx, page) {
    const { t, lang } = ctx;
    const p = t.programs.items[page.key];
    const wa = `${t.waText} ${lang === 'ru' ? 'Направление' : 'Program'}: ${p.name}.`;
    const others = Object.values(t.programs.items).filter((o) => o.slug !== p.slug);
    return (
      L.pageHead(ctx, { h1: p.h1, lead: p.lead, trail: [['programs/', t.programs.h1], [page.path, p.name]] }) +
      sec('sec--split', `<div class="split"><div class="split-m">${p.blocks.map(([h, items]) => `<div class="blk"><h2>${h}</h2><ul class="ticks">${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('')}<p class="note">${p.note}</p></div>
        <aside class="split-a">${photo(ctx, p.photo, 'ph--tall')}<div class="card card--price"><p class="card-k">${p.slug === 'off-ice' ? p.name : t.prices.trialName}</p><p class="card-n">${p.slug === 'off-ice' ? `${t.common.from} ${money(Math.min(...t.prices.coaches.map((c) => c.office.price)), lang)}` : L.trialPrice(ctx)}</p><p class="card-s">${p.slug === 'off-ice' ? t.prices.officeSub : t.common.notIncluded}</p>${waBtn(ctx, t.cta.trial, wa)}${btn(ctx.href('prices/'), t.cta.prices, 'link')}</div></aside></div>`) +
      (site.gallery[p.slug] ? sec('sec--gal', secHead(t.gallery.kicker, t.gallery.title) + L.gallery(ctx, site.gallery[p.slug], `${t.gallery.alt}: ${p.name}`)) : '') +
      sec('sec--tint', secHead(t.programs.priceKicker, t.programs.priceTitle) + L.programPrices(ctx, page.key)) +
      sec('sec--steps', secHead(t.home.stepsKicker, t.home.stepsTitle) + L.steps(ctx)) +
      sec('sec--tint sec--faq', secHead(t.home.faqKicker, t.programs.faqTitle) + L.faqList(ctx, p.faq)) +
      sec('sec--more', secHead(t.home.programsKicker, t.cta.all) + `<ul class="more">${others.map((o) => `<li><a href="${ctx.href('programs/' + o.slug + '/')}"><b>${o.name}</b><span>${o.short}</span>${L.arrow}</a></li>`).join('')}</ul>`) +
      sec('sec--read', secHead(t.home.guidesKicker, t.programs.guidesTitle) + L.guideLinks(ctx, p.guides)) +
      L.ctaBand(ctx, wa)
    );
  },
  personal(ctx) {
    const { t } = ctx;
    const V = t.personal;
    return (
      L.pageHead(ctx, { h1: V.h1, lead: V.lead, trail: [['private-lessons/', V.h1]] }) +
      sec('sec--split', `<div class="split"><div class="split-m">${V.blocks.map(([h, items]) => `<div class="blk"><h2>${h}</h2><ul class="ticks">${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('')}<p class="note">${V.note}</p></div>
        <aside class="split-a">${photo(ctx, 'adults', 'ph--tall')}<div class="card card--price"><p class="card-k">${t.prices.trialName}</p><p class="card-n">${L.fromPrice(t, ctx.lang)}</p><p class="card-s">${t.common.notIncluded}</p>${waBtn(ctx, t.cta.trial, V.wa)}</div></aside></div>`) +
      sec('sec--tint', secHead(t.programs.priceKicker, V.priceTitle) + L.programPrices(ctx, 'personal')) +
      sec('sec--steps', secHead(t.home.stepsKicker, t.home.stepsTitle) + L.steps(ctx)) +
      sec('sec--tint sec--faq', secHead(t.home.faqKicker, V.faqTitle) + L.faqList(ctx, V.faq)) +
      sec('sec--more', secHead(t.home.programsKicker, t.cta.all) + `<ul class="more">${Object.values(t.programs.items).map((o) => `<li><a href="${ctx.href('programs/' + o.slug + '/')}"><b>${o.name}</b><span>${o.short}</span>${L.arrow}</a></li>`).join('')}</ul>`) +
      L.ctaBand(ctx, V.wa)
    );
  },
  prices(ctx) {
    const { t } = ctx;
    const P = t.prices;
    return (
      L.pageHead(ctx, { h1: P.h1, lead: P.lead, trail: [['prices/', P.h1]] }) +
      sec('sec--ptable', L.priceTable(ctx) + `<p class="note">${t.common.notIncluded}</p><p class="note note--date">${t.common.updated}: ${L.updated(ctx)}. ${L.rich(ctx, P.costLink)}</p>`) +
      sec('sec--tint', `<div class="split split--even"><div>${secHead(null, P.calcTitle, P.calcLead)}${L.calc(ctx)}</div><div>${secHead(null, P.rulesTitle)}<dl class="rules">${P.rules.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></div>`) +
      L.ctaBand(ctx)
    );
  },
  schedule(ctx) {
    const { t } = ctx;
    const S = t.schedule;
    return (
      L.pageHead(ctx, { h1: S.h1, lead: S.lead, trail: [['schedule/', S.h1]] }) +
      sec('sec--sched', `<div class="split split--even"><div class="schedtabs" data-tabs>
        <div class="picker-tabs" role="tablist" aria-label="${S.h1}">${S.tabs.map((l, i) => `<button type="button" role="tab" id="sc-${i}" aria-controls="scp-${i}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''} data-tab>${l}</button>`).join('')}</div>
        <div role="tabpanel" id="scp-0" aria-labelledby="sc-0" data-panel><h2 class="h-s">${S.personalTitle}</h2><ul class="ticks">${S.personal.map((i) => `<li>${i}</li>`).join('')}</ul>${L.scheduleTable(ctx)}<p class="note">${S.note}</p></div>
        <div role="tabpanel" id="scp-1" aria-labelledby="sc-1" hidden data-panel><h2 class="h-s">${S.groupTitle}</h2><p>${S.group}</p><table class="sched sched--groups"><tbody>${t.groups.items.map(([h, n, , when, coach]) => `<tr><th scope="row">${h}<small>${n} · ${coach}</small></th><td>${when.map(([d, tm]) => `<p class="sd"><b>${d}:</b>${tm.split('<br>').map((x) => `<span>${x}</span>`).join('')}</p>`).join('')}</td></tr>`).join('')}</tbody></table><div class="row">${btn(ctx.href('groups/'), t.cta.groups, 'primary')}${waBtn(ctx, t.cta.whatsapp, t.groups.wa, 'ghost')}</div></div>
      </div><div class="rink"><h2>${S.rinkTitle}</h2>${S.rink.map((p) => `<p>${p}</p>`).join('')}<p>${btn(site.map2gis, t.cta.route, 'ghost')}</p>${photo(ctx, 'rink', 'ph--wide')}</div></div>`) +
      sec('sec--tint', secHead(null, S.bringTitle) + L.bringList(ctx)) +
      L.ctaBand(ctx)
    );
  },
  coach(ctx) {
    const { t } = ctx;
    const C = t.coach, B = C.second;
    return (
      L.pageHead(ctx, { h1: C.h1, lead: C.pageLead, trail: [['coach/', C.h1]] }) +
      sec('sec--coach', `<article class="coachM"><header class="coachM-h"><p class="tier">${C.tier}</p><h2 class="coachM-n">${C.name}</h2><p class="coachM-r">${C.role}</p></header><aside class="coachM-a2">${photo(ctx, 'coach2', 'ph--tall ph--face')}</aside><div class="coachM-b"><p class="coachM-l">${C.lead}</p><ul class="ticks">${C.points.map((i) => `<li>${i}</li>`).join('')}</ul><p class="coachM-a">${C.approach}</p><h3 class="h-s">${C.skillsTitle}</h3><ul class="tags">${C.skills.map((s) => `<li>${s}</li>`).join('')}</ul><div class="row">${waBtn(ctx, C.cta, C.wa)}${btn(ctx.href('prices/'), t.cta.prices, 'ghost')}</div></div></article>`) +
      sec('sec--tint sec--coach2', `<article class="coachS">${photo(ctx, 'coach3', 'ph--sq ph--face')}<div><p class="tier tier--2">${B.tier}</p><h2 class="coachS-n">${B.name}</h2><p class="coachM-l">${B.lead}</p><ul class="ticks">${B.points.map((i) => `<li>${i}</li>`).join('')}</ul><p><b>${B.now}</b></p><ul class="tags">${B.skills.map((s) => `<li>${s}</li>`).join('')}</ul><div class="row">${waBtn(ctx, B.cta, B.wa, 'ghost')}</div></div></article><p class="note">${C.teamNote}</p>`) +
      L.ctaBand(ctx)
    );
  },
  groups(ctx) {
    const { t } = ctx;
    const G = t.groups;
    return (
      L.pageHead(ctx, { h1: G.h1, lead: G.lead, trail: [['groups/', G.h1]] }) +
      sec('sec--events', `<ul class="posters">${G.items.map(([h, n, p, when, coach], i) => `<li class="poster">${site.groupPhotos[i] ? `<figure class="ph ph--img poster-ph">${L.localImg(ctx, site.groupPhotos[i], h, false, '(max-width: 700px) 100vw, 25vw')}</figure>` : ''}<p class="poster-k">${G.posterK}</p><h2>${h}</h2><p class="poster-n">${n}</p><p class="poster-c">${G.coachLabel}: <b>${coach}</b></p><p>${p}</p><dl class="poster-t">${when.map(([d, tm]) => `<div><dt>${d}</dt><dd>${tm}</dd></div>`).join('')}</dl><p class="poster-s">${G.status}</p>${waBtn(ctx, t.cta.book, G.wa + h + '.', 'ghost')}</li>`).join('')}</ul><p class="note note--accent">${G.why}</p><div class="empty"><p>${G.ask}</p>${waBtn(ctx, t.cta.whatsapp, G.wa)}<p>${btn(ctx.href('prices/'), t.cta.prices, 'link')}</p></div>`) +
      L.ctaBand(ctx)
    );
  },
  invite(ctx) {
    const { t } = ctx;
    const I = t.invite;
    return (
      L.pageHead(ctx, { h1: I.h1, lead: I.lead, trail: [['invite/', I.h1]] }) +
      sec('sec--events', `<ul class="cards4">${I.items.map(([h, p]) => `<li class="card"><h2>${h}</h2><p>${p}</p></li>`).join('')}</ul><div class="empty"><p><b>${I.note}</b></p><p>${I.ask}</p>${waBtn(ctx, t.cta.whatsapp, I.wa)}</div>`) +
      sec('sec--gal', L.strip(ctx, 'invite')) +
      L.ctaBand(ctx)
    );
  },
  events(ctx) {
    const { t } = ctx;
    const E = t.events;
    return (
      L.pageHead(ctx, { h1: E.h1, lead: E.lead, trail: [['events/', E.h1]] }) +
      sec('sec--events', `<div class="announce"><div><p class="poster-k">${E.poster.k}</p><h2>${E.poster.t}</h2><p class="poster-n">${E.poster.when}</p></div><div><p>${E.poster.p}</p><p>${E.ask}</p>${waBtn(ctx, t.cta.whatsapp, E.wa)}</div></div><ul class="cards3">${E.items.map(([h, p]) => `<li class="card"><h2>${h}</h2><p>${p}</p></li>`).join('')}</ul>`) +
      sec('sec--gal', L.strip(ctx, 'events')) +
      L.ctaBand(ctx)
    );
  },
  gallery(ctx) {
    const { t } = ctx;
    const G = t.gallery;
    return (
      L.pageHead(ctx, { h1: G.h1, lead: G.lead, trail: [['gallery/', G.h1]] }) +
      Object.keys(site.album).map((k, i) => sec(`sec--gal${i % 2 ? ' sec--tint' : ''}`, secHead(null, G.sections[k]) + L.gallery(ctx, site.album[k], G.alts[k]))).join('') +
      L.ctaBand(ctx)
    );
  },
  reviews(ctx) {
    const { t, lang } = ctx;
    const R = t.reviews;
    const F = R.form;
    const api = site.reviewsApi;
    const cfg = { url: api.url, key: api.key, lang, roles: R.roles, reply: R.reply, stars: R.stars, empty: R.empty, errs: F.errs, ok: F.ok, sending: F.sending, submit: F.submit, count: F.count };
    const stars = [5, 4, 3, 2, 1].map((n) => `<input type="radio" name="rating" value="${n}" id="rt-${n}"><label for="rt-${n}" title="${n}"><span class="vh">${n}</span></label>`).join('');
    const form = `<form class="form form--review" data-revform novalidate>
  <label class="fld"><span>${F.name}</span><input name="name" maxlength="60" autocomplete="given-name" placeholder="${esc(F.namePh)}" required><span class="fld-err" data-err="name" hidden>${F.errs.name}</span></label>
  <label class="fld"><span>${F.program}</span><select name="program">${F.programOpts.map((o, i) => `<option value="${i ? esc(o) : ''}">${o}</option>`).join('')}</select></label>
  <fieldset class="fld fld--days"><legend>${F.role}</legend><div>${Object.entries(R.roles).map(([k, v]) => `<label class="chip"><input type="radio" name="role" value="${k}"><span>${v}</span></label>`).join('')}</div><span class="fld-err" data-err="role" hidden>${F.errs.role}</span></fieldset>
  <fieldset class="fld fld--w"><legend>${F.rating}</legend><div class="rate">${stars}</div><span class="fld-err" data-err="rating" hidden>${F.errs.rating}</span></fieldset>
  <label class="fld fld--w"><span>${F.body}</span><textarea name="body" rows="6" maxlength="1500" placeholder="${esc(F.bodyPh)}" required></textarea><span class="form-hint" data-count></span><span class="fld-err" data-err="body" hidden>${F.errs.body}</span></label>
  <label class="fld fld--w"><span>${F.phone}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 7__ ___ __ __" required><span class="form-hint">${F.phoneHint}</span><span class="fld-err" data-err="phone" hidden>${F.errs.phone}</span></label>
  <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
  <label class="check fld--w"><input type="checkbox" name="consent"><span>${F.consent}</span></label><span class="fld-err fld--w" data-err="consent" hidden>${F.errs.consent}</span>
  <div class="form-act"><button class="btn btn--primary" type="submit"><span>${F.submit}</span>${L.arrow}</button><p class="form-hint">${F.rules}</p><p class="form-sent" data-status role="status" hidden></p></div>
</form>`;
    return (
      L.pageHead(ctx, { h1: R.h1, lead: R.lead, trail: [['reviews/', R.h1]] }) +
      sec('sec--reviews', `<div class="revs" data-reviews='${esc(JSON.stringify(cfg))}'><p class="revs-wait">${R.loading}</p><noscript><div class="empty"><p><b>${R.empty}</b></p></div></noscript></div>
        <div class="split split--even revs-ask" id="write"><div><h2 class="sh-t">${R.askTitle}</h2><p class="sh-l">${R.ask}</p><p class="revs-wa">${R.waAlt} ${btn(ctx.wa(R.wa), t.cta.whatsapp, 'link')}</p></div><div class="formbox"><h2>${F.title}</h2>${form}</div></div>`) +
      L.ctaBand(ctx)
    );
  },
  moderation(ctx) {
    const api = site.reviewsApi;
    return `<section class="sec sec--mod"><div class="wrap"><h1 class="sh-t">Модерация отзывов</h1>
<div class="mod" data-mod='${esc(JSON.stringify({ url: api.url }))}'>
  <form class="mod-login form" data-modlogin><label class="fld"><span>Пароль модератора</span><input name="key" type="password" autocomplete="current-password" required></label><div class="form-act"><button class="btn btn--primary" type="submit"><span>Войти</span>${L.arrow}</button><p class="fld-err" data-moderr hidden></p></div></form>
  <div data-modapp hidden>
    <div class="mod-bar" role="tablist"><button type="button" data-f="pending" aria-selected="true">На проверке <b data-n="pending"></b></button><button type="button" data-f="approved" aria-selected="false">Опубликованы <b data-n="approved"></b></button><button type="button" data-f="rejected" aria-selected="false">Отклонены <b data-n="rejected"></b></button><button type="button" class="mod-out" data-out>Выйти</button></div>
    <div class="mod-list" data-modlist></div>
  </div>
</div></div></section>`;
  },
  faq(ctx) {
    const { t } = ctx;
    return L.pageHead(ctx, { h1: t.faq.h1, lead: t.faq.lead, trail: [['faq/', t.faq.h1]] }) + sec('sec--faq', L.faqList(ctx, t.faq.items)) + L.ctaBand(ctx);
  },
  guides(ctx) {
    const { t } = ctx;
    return L.pageHead(ctx, { h1: t.guides.h1, lead: t.guides.lead, trail: [['guides/', t.guides.h1]] }) + sec('sec--guides', L.guideCards(ctx)) + L.ctaBand(ctx);
  },
  guide(ctx, page) {
    const { t } = ctx;
    const g = t.guides.items.find((x) => x.slug === page.key);
    const body = g.body
      .map(([k, v]) => (k === 'h' ? `<h2>${v}</h2>` : k === 'p' ? `<p>${L.rich(ctx, v)}</p>` : k === 'table' ? L.proseTable(ctx, v) : `<ul class="ticks">${v.map((i) => `<li>${L.rich(ctx, i)}</li>`).join('')}</ul>`))
      .join('');
    const rest = t.guides.items.filter((x) => x.slug !== g.slug);
    return (
      L.pageHead(ctx, { h1: g.name, lead: L.rich(ctx, g.lead), kicker: `${g.mins} ${t.common.minutes} · ${t.common.updated.toLowerCase()} ${L.updated(ctx)}`, trail: [['guides/', t.guides.h1], [page.path, g.name]] }) +
      sec('sec--article', `<article class="prose prose--article">${body}${g.checklist ? `<h2>${t.schedule.bringTitle}</h2>${L.bringList(ctx)}` : ''}</article>
      <aside class="aside-next"><p class="ft-h">${t.guides.h1}</p><ul class="more">${rest.map((o) => `<li><a href="${ctx.href('guides/' + o.slug + '/')}"><b>${o.name}</b>${L.arrow}</a></li>`).join('')}</ul></aside>`) +
      L.ctaBand(ctx)
    );
  },
  contacts(ctx) {
    const { t } = ctx;
    const C = t.contacts;
    return (
      L.pageHead(ctx, { h1: C.h1, lead: C.lead, trail: [['contacts/', C.h1]] }) +
      sec('sec--contacts', `<div class="split split--even"><div><dl class="rules rules--contacts">
        <div><dt>${C.labels.phone}</dt><dd><a href="tel:${site.phone}">${site.phoneText}</a></dd></div>
        <div><dt>${C.labels.hours}</dt><dd>${C.hours}</dd></div>
        <div><dt>${C.labels.email}</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
        ${site.instagram ? `<div><dt>${C.labels.instagram}</dt><dd><a href="${site.instagram}" target="_blank" rel="noopener">${site.instagram.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a></dd></div>` : ''}
        <div><dt>${C.labels.address}</dt><dd>${C.address}</dd></div></dl>
        <div class="row">${waBtn(ctx, t.cta.whatsapp, t.waText)}${btn(site.map2gis, t.cta.route, 'ghost')}</div></div>
        <div class="formbox"><h2>${C.formTitle}</h2>${L.bookingForm(ctx)}</div></div>`)
    );
  },
  privacy(ctx) {
    const { t } = ctx;
    return L.pageHead(ctx, { h1: t.privacy.h1, trail: [['privacy/', t.privacy.h1]] }) + sec('sec--article', `<div class="prose prose--article">${t.privacy.body.map((p) => `<p>${p}</p>`).join('')}</div>`);
  },
};

/* ---------- structured data ---------- */
function jsonLd(ctx, page) {
  const { t, lang } = ctx;
  const base = ctx.abs(lang, '');
  // The same academy, coaches and site on every page and in both languages: one set of ids.
  const id = (x) => ctx.abs('ru', '').replace(/ru\/$/, '') + '#' + x;
  const answers = (items) => items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: L.plain(t, a) } }));
  const org = {
    '@type': ['SportsActivityLocation', 'LocalBusiness'],
    '@id': id('academy'),
    name: site.name,
    alternateName: lang === 'ru' ? [t.brandRu, 'Figure Skating Academy'] : ['Figure Skating Academy', 'Академия фигурного катания в Алматы'],
    description: t.footer.about,
    url: base,
    telephone: site.phone,
    email: site.email,
    logo: `${site.url}${ctx.v.dir}assets/icon-512.png`,
    image: [`${site.url}${ctx.v.dir}${shareImage(ctx.lang)}`, `${site.url}assets/${site.photos.hero}-1600.jpg`],
    priceRange: '10000–160000 KZT',
    currenciesAccepted: 'KZT',
    paymentAccepted: lang === 'ru' ? 'Наличные, перевод' : 'Cash, bank transfer',
    address: { '@type': 'PostalAddress', streetAddress: site.street[lang], addressLocality: t.city, addressRegion: t.district, addressCountry: 'KZ' },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo[0], longitude: site.geo[1] },
    containedInPlace: { '@type': 'Place', name: t.schedule.rinkTitle + ' (MegaIce)', hasMap: site.map2gis },
    areaServed: { '@type': 'City', name: t.city },
    hasMap: site.map2gis,
    sport: lang === 'ru' ? 'Фигурное катание' : 'Figure skating',
    knowsLanguage: ['ru', 'en'],
    openingHoursSpecification: site.hours.map(([d, o, c]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: d, opens: o, closes: c })),
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: site.phone, availableLanguage: ['Russian', 'English'], hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' } },
    founder: { '@id': id('coach') },
    employee: [{ '@id': id('coach') }, { '@id': id('coach2') }],
    ...(site.instagram ? { sameAs: [site.instagram] } : {}),
  };
  const coach = {
    '@type': 'Person',
    '@id': id('coach'),
    name: t.coach.name,
    jobTitle: `${t.coach.role}, ${t.coach.tier.toLowerCase()}`,
    description: t.coach.lead,
    image: `${site.url}assets/${site.photos.coach2}-1600.jpg`,
    worksFor: { '@id': id('academy') },
    knowsAbout: t.coach.skills,
    url: ctx.abs(lang, 'coach/'),
  };
  const coach2 = { '@type': 'Person', '@id': id('coach2'), name: t.coach.second.name, jobTitle: t.coach.second.tier, description: `${t.coach.second.lead} ${t.coach.second.now}`, award: t.coach.second.award, image: `${site.url}assets/${site.photos.coach3}-1600.jpg`, knowsAbout: t.coach.second.skills, worksFor: { '@id': id('academy') }, url: ctx.abs(lang, 'coach/') };
  const graph = [org, coach, coach2, { '@type': 'WebSite', '@id': id('site'), url: id('').replace('#', ''), name: site.name, alternateName: site.domain, inLanguage: ['ru', 'en'], publisher: { '@id': id('academy') } }];
  const pageUrl = ctx.abs(lang, page.path);
  graph.push({ '@type': page.kind === 'faq' ? 'FAQPage' : page.kind === 'contacts' ? 'ContactPage' : 'WebPage', '@id': pageUrl + '#page', url: pageUrl, name: page.title, description: page.desc, inLanguage: lang, isPartOf: { '@id': id('site') }, about: { '@id': id('academy') }, ...(page.kind === 'faq' ? { mainEntity: answers(t.faq.items) } : {}), ...(page.kind === 'coach' ? { mainEntity: [{ '@id': id('coach') }, { '@id': id('coach2') }] } : {}) });
  const own = page.kind === 'program' ? t.programs.items[page.key].faq : page.kind === 'personal' ? t.personal.faq : null;
  if (own) graph.push({ '@type': 'FAQPage', '@id': pageUrl + '#faq', mainEntity: answers(own) });
  if (page.kind === 'coaches') graph.push(...coachesLd(ctx, pageUrl));
  if (page.path) {
    const parts = page.path.split('/').filter(Boolean);
    const items = [{ name: t.common.home, item: base }];
    let acc = '';
    parts.forEach((p) => {
      acc += p + '/';
      const pg = ctx.pages.find((x) => x.path === acc);
      if (pg) items.push({ name: pg.name, item: ctx.abs(lang, acc) });
    });
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, ...it })) });
  }
  if (page.kind === 'prices' || page.kind === 'home' || page.kind === 'personal') {
    const P = t.prices;
    const offer = (name, price, desc) => ({ '@type': 'Offer', name, price, priceCurrency: 'KZT', description: desc, availability: 'https://schema.org/LimitedAvailability', url: ctx.abs(lang, 'prices/') });
    graph.push({
      '@type': 'Service', '@id': ctx.abs(lang, 'prices/') + '#service', name: lang === 'ru' ? 'Тренировки по фигурному катанию' : 'Figure skating lessons', serviceType: lang === 'ru' ? 'Персональные и групповые тренировки по фигурному катанию' : 'Private and group figure skating lessons', provider: { '@id': id('academy') }, areaServed: t.city,
      hasOfferCatalog: { '@type': 'OfferCatalog', name: P.h1, itemListElement: P.coaches.flatMap((c) => [offer(`${c.tier}: ${P.trialName.toLowerCase()}`, c.trial, P.trialNote), ...P.formats.flatMap((r) => [offer(`${c.tier}, ${r.name.toLowerCase()}: ${P.cols[1].toLowerCase()}`, c.rows[r.id][0], r.sub), offer(`${c.tier}, ${r.name.toLowerCase()}: ${P.cols[2].toLowerCase()}`, c.rows[r.id][1], r.sub)]), offer(`${c.tier}: ${c.office.name}`, c.office.price, P.officeSub)]) },
    });
  }
  if (page.kind === 'program') {
    const p = t.programs.items[page.key];
    graph.push({ '@type': 'Service', name: p.h1, description: page.desc, provider: { '@id': id('academy') }, areaServed: t.city, url: pageUrl, offers: { '@type': 'AggregateOffer', lowPrice: page.key === 'off-ice' ? Math.min(...t.prices.coaches.map((c) => c.office.price)) : (page.key === 'kids' || page.key === 'athletes') ? t.prices.coaches.find((c) => c.id === 'elite').trial : L.minTrial(t), priceCurrency: 'KZT', name: page.key === 'off-ice' ? p.name : t.prices.trialName } });
  }
  if (page.kind === 'guide') {
    graph.push({ '@type': 'Article', headline: page.title, description: page.desc, inLanguage: lang, datePublished: t.guides.items.find((g) => g.slug === page.key).published || site.published, dateModified: site.updated, image: `${site.url}assets/${site.photos.training}-1600.jpg`, mainEntityOfPage: pageUrl, author: { '@id': id('academy') }, publisher: { '@id': id('academy') } });
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

/* ---------- document ---------- */
// Picture shown when a link is shared. Messengers cache it by address: raise the number in the file name when it changes.
// Small previews show only the middle square, so the logo, the title and the photo stay inside it.
export const shareImage = (lang) => `assets/share-${lang}-1.jpg`;

export function documentHtml(ctx, page, body) {
  const { t, lang, v } = ctx;
  const url = ctx.abs(lang, page.path);
  const title = page.kind === 'home' ? `${page.title} | ${site.name}` : `${page.title} | ${site.name}`;
  const fonts = v.preload.map((f) => `<link rel="preload" href="${ctx.shared('fonts/' + f)}" as="font" type="font/woff2" crossorigin>`).join('\n');
  return `<!doctype html>
<html lang="${lang}" data-variant="${v.id}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.desc)}">
<meta name="robots" content="${site.index && !page.minor ? 'index, follow, max-image-preview:large' : 'noindex, follow'}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="ru" href="${ctx.abs('ru', page.path)}">
<link rel="alternate" hreflang="en" href="${ctx.abs('en', page.path)}">
<link rel="alternate" hreflang="x-default" href="${ctx.abs('ru', page.path)}">
<meta property="og:type" content="${page.kind === 'guide' ? 'article' : 'website'}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${lang === 'ru' ? 'en_US' : 'ru_KZ'}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}${v.dir}${shareImage(lang)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:alt" content="${esc(t.brand)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="KZ-ALA">
<meta name="geo.placename" content="${t.city}">
<meta name="theme-color" content="${v.theme}">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="${ctx.asset('favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${ctx.asset('icon-192.png')}" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="${ctx.asset('icon-180.png')}">
${fonts}
<link rel="stylesheet" href="${ctx.asset('site.css')}?v=${ctx.ver}">
${jsonLd(ctx, page)}
</head>
<body class="k-${page.kind}">
${L.header(ctx)}
<main id="main">
${body}
</main>
${L.footer(ctx)}
${L.stickyBar(ctx)}
<a class="fab" href="${esc(ctx.wa())}" target="_blank" rel="noopener" aria-label="${t.cta.whatsapp}">${L.waIcon}</a>
<script src="${ctx.shared('app.js')}?v=${ctx.ver}" defer></script>
</body>
</html>
`;
}
