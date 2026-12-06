// Inner pages (same content for every variant) and the document shell with SEO markup.
import { site } from './site.mjs';
import * as L from './lib.mjs';

const { esc, money, secHead, btn, waBtn, photo } = L;

/* ---------- page list ---------- */
export function pageList(t) {
  const P = t.programs.items;
  const list = [
    { path: '', kind: 'home', title: t.home.title, desc: t.home.desc },
    { path: 'programs/', kind: 'programs', title: t.programs.title, desc: t.programs.desc, name: t.programs.h1 },
    ...Object.values(P).map((p) => ({ path: `programs/${p.slug}/`, kind: 'program', key: p.slug, title: p.title, desc: p.desc, name: p.name })),
    { path: 'prices/', kind: 'prices', title: t.prices.title, desc: t.prices.desc, name: t.prices.h1 },
    { path: 'schedule/', kind: 'schedule', title: t.schedule.title, desc: t.schedule.desc, name: t.schedule.h1 },
    { path: 'coach/', kind: 'coach', title: t.coach.title, desc: t.coach.desc, name: t.coach.h1 },
    { path: 'events/', kind: 'events', title: t.events.title, desc: t.events.desc, name: t.events.h1 },
    { path: 'reviews/', kind: 'reviews', title: t.reviews.title, desc: t.reviews.desc, name: t.reviews.h1 },
    { path: 'faq/', kind: 'faq', title: t.faq.title, desc: t.faq.desc, name: t.faq.h1 },
    { path: 'guides/', kind: 'guides', title: t.guides.title, desc: t.guides.desc, name: t.guides.h1 },
    ...t.guides.items.map((g) => ({ path: `guides/${g.slug}/`, kind: 'guide', key: g.slug, title: g.title, desc: g.desc, name: g.name })),
    { path: 'contacts/', kind: 'contacts', title: t.contacts.title, desc: t.contacts.desc, name: t.contacts.h1 },
    { path: 'privacy/', kind: 'privacy', title: t.privacy.title, desc: t.privacy.desc, name: t.privacy.h1, minor: true },
  ];
  return list;
}

/* ---------- inner page bodies ---------- */
const sec = (cls, inner) => `<section class="sec ${cls}"><div class="wrap">${inner}</div></section>`;

export const bodies = {
  programs(ctx) {
    const { t } = ctx;
    return (
      L.pageHead(ctx, { h1: t.programs.h1, lead: t.programs.lead, trail: [['programs/', t.programs.h1]] }) +
      sec('sec--progs', L.programCards(ctx)) +
      sec('sec--tint', secHead(t.home.pickerKicker, t.home.pickerTitle, t.home.pickerLead) + L.picker(ctx)) +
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
        <aside class="split-a">${photo(ctx, p.photo, 'ph--tall')}<div class="card card--price"><p class="card-k">${t.prices.trialName}</p><p class="card-n">${p.slug === 'off-ice' ? money(t.prices.office.price, lang) : money(t.prices.trial, lang)}</p><p class="card-s">${p.slug === 'off-ice' ? t.prices.office.sub : t.common.notIncluded}</p>${waBtn(ctx, t.cta.trial, wa)}${btn(ctx.href('prices/'), t.cta.prices, 'link')}</div></aside></div>`) +
      sec('sec--tint', secHead(t.home.stepsKicker, t.home.stepsTitle) + L.steps(ctx)) +
      sec('sec--doubts', secHead(t.sell.doubtsKicker, t.sell.doubtsTitle) + L.doubts(ctx)) +
      sec('sec--more', secHead(t.home.programsKicker, t.cta.all) + `<ul class="more">${others.map((o) => `<li><a href="${ctx.href('programs/' + o.slug + '/')}"><b>${o.name}</b><span>${o.short}</span>${L.arrow}</a></li>`).join('')}</ul>`) +
      L.ctaBand(ctx, wa)
    );
  },
  prices(ctx) {
    const { t } = ctx;
    const P = t.prices;
    return (
      L.pageHead(ctx, { h1: P.h1, lead: P.lead, trail: [['prices/', P.h1]] }) +
      sec('sec--ptable', L.priceTable(ctx) + `<p class="note">${t.common.notIncluded}</p>`) +
      sec('sec--tint', `<div class="split split--even"><div>${secHead(null, P.calcTitle, P.calcLead)}${L.calc(ctx)}</div><div>${secHead(null, P.rulesTitle)}<dl class="rules">${P.rules.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></div>`) +
      L.ctaBand(ctx)
    );
  },
  schedule(ctx) {
    const { t } = ctx;
    const S = t.schedule;
    return (
      L.pageHead(ctx, { h1: S.h1, lead: S.lead, trail: [['schedule/', S.h1]] }) +
      sec('sec--sched', `<div class="split split--even"><div>${L.scheduleTable(ctx)}<p class="note">${S.note}</p></div><div class="rink"><h2>${S.rinkTitle}</h2>${S.rink.map((p) => `<p>${p}</p>`).join('')}<p>${btn(site.map2gis, t.cta.route, 'ghost')}</p>${photo(ctx, 'rink', 'ph--wide')}</div></div>`) +
      sec('sec--tint', secHead(null, S.bringTitle, S.bringLead) + L.bringList(ctx)) +
      L.ctaBand(ctx)
    );
  },
  coach(ctx) {
    const { t } = ctx;
    const C = t.coach;
    return (
      L.pageHead(ctx, { h1: C.name, kicker: C.role, lead: C.lead, trail: [['coach/', C.h1]] }) +
      sec('sec--coach', `<div class="split"><div class="split-m prose">${C.bio.map((p) => `<p>${p}</p>`).join('')}<h2>${C.skillsTitle}</h2><ul class="tags">${C.skills.map((s) => `<li>${s}</li>`).join('')}</ul><p class="note">${C.teamNote}</p></div><aside class="split-a">${photo(ctx, 'coach2', 'ph--tall')}<dl class="rules rules--tight">${C.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></aside></div>`) +
      L.ctaBand(ctx)
    );
  },
  events(ctx) {
    const { t } = ctx;
    const E = t.events;
    return (
      L.pageHead(ctx, { h1: E.h1, lead: E.lead, trail: [['events/', E.h1]] }) +
      sec('sec--events', `<ul class="cards3">${E.items.map(([h, p]) => `<li class="card"><h2>${h}</h2><p>${p}</p></li>`).join('')}</ul><div class="empty"><p><b>${E.empty}</b></p><p>${E.ask}</p>${waBtn(ctx, t.cta.whatsapp, E.wa)}</div>`)
    );
  },
  reviews(ctx) {
    const { t } = ctx;
    const R = t.reviews;
    return (
      L.pageHead(ctx, { h1: R.h1, lead: R.lead, trail: [['reviews/', R.h1]] }) +
      sec('sec--reviews', `<div class="empty"><p><b>${R.empty}</b></p></div><div class="empty empty--ask"><h2>${R.askTitle}</h2><p>${R.ask}</p>${waBtn(ctx, t.cta.whatsapp, R.wa)}</div>`)
    );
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
      .map(([k, v]) => (k === 'h' ? `<h2>${v}</h2>` : k === 'p' ? `<p>${v}</p>` : `<ul class="ticks">${v.map((i) => `<li>${i}</li>`).join('')}</ul>`))
      .join('');
    const rest = t.guides.items.filter((x) => x.slug !== g.slug);
    return (
      L.pageHead(ctx, { h1: g.name, lead: g.lead, kicker: `${g.mins} ${t.common.minutes}`, trail: [['guides/', t.guides.h1], [page.path, g.name]] }) +
      sec('sec--article', `<article class="prose prose--article">${body}${g.checklist ? `<h2>${t.schedule.bringTitle}</h2><p>${t.schedule.bringLead}</p>${L.bringList(ctx)}` : ''}</article>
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
  const org = {
    '@type': ['SportsActivityLocation', 'LocalBusiness'],
    '@id': base + '#academy',
    name: site.name,
    alternateName: t.brandRu,
    description: t.footer.about,
    url: base,
    telephone: site.phone,
    email: site.email,
    image: `${site.url}${ctx.v.id}/assets/og.png`,
    priceRange: '7500–115000 KZT',
    currenciesAccepted: 'KZT',
    paymentAccepted: lang === 'ru' ? 'Наличные, перевод Kaspi' : 'Cash, Kaspi transfer',
    address: { '@type': 'PostalAddress', streetAddress: site.street[lang], addressLocality: t.city, addressCountry: 'KZ' },
    areaServed: { '@type': 'City', name: t.city },
    hasMap: site.map2gis,
    sport: lang === 'ru' ? 'Фигурное катание' : 'Figure skating',
    knowsLanguage: ['ru', 'en'],
    openingHoursSpecification: site.hours.map(([d, o, c]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: d, opens: o, closes: c })),
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: site.phone, availableLanguage: ['Russian', 'English'], hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' } },
    founder: { '@id': base + '#coach' },
  };
  const coach = {
    '@type': 'Person',
    '@id': base + '#coach',
    name: t.coach.name,
    jobTitle: t.coach.role,
    description: t.coach.lead,
    worksFor: { '@id': base + '#academy' },
    knowsAbout: t.coach.skills,
    url: ctx.abs(lang, 'coach/'),
  };
  const graph = [org, coach, { '@type': 'WebSite', '@id': base + '#site', url: base, name: site.name, inLanguage: lang, publisher: { '@id': base + '#academy' } }];
  const pageUrl = ctx.abs(lang, page.path);
  graph.push({ '@type': page.kind === 'faq' ? 'FAQPage' : page.kind === 'contacts' ? 'ContactPage' : page.kind === 'coach' ? 'ProfilePage' : 'WebPage', '@id': pageUrl + '#page', url: pageUrl, name: page.title, description: page.desc, inLanguage: lang, isPartOf: { '@id': base + '#site' }, about: { '@id': base + '#academy' }, ...(page.kind === 'faq' ? { mainEntity: t.faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) } : {}), ...(page.kind === 'coach' ? { mainEntity: { '@id': base + '#coach' } } : {}) });
  if (page.kind === 'home') {
    graph.push({ '@type': 'FAQPage', '@id': pageUrl + '#faq', mainEntity: t.faq.items.slice(0, t.faq.homeCount).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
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
  if (page.kind === 'prices' || page.kind === 'home') {
    const P = t.prices;
    const offer = (name, price, desc) => ({ '@type': 'Offer', name, price, priceCurrency: 'KZT', description: desc, availability: 'https://schema.org/InStock', url: ctx.abs(lang, 'prices/') });
    graph.push({
      '@type': 'Service', '@id': ctx.abs(lang, 'prices/') + '#service', name: lang === 'ru' ? 'Тренировки по фигурному катанию' : 'Figure skating lessons', serviceType: lang === 'ru' ? 'Персональные тренировки по фигурному катанию' : 'Private figure skating lessons', provider: { '@id': base + '#academy' }, areaServed: t.city,
      hasOfferCatalog: { '@type': 'OfferCatalog', name: P.h1, itemListElement: [offer(P.trialName, P.trial, P.trialNote), ...P.rows.flatMap((r) => [offer(`${r.name}: ${P.cols[1].toLowerCase()}`, r.single, r.sub), offer(`${r.name}: ${P.cols[2].toLowerCase()}`, r.pack, r.sub)]), offer(P.office.name, P.office.price, P.office.sub)] },
    });
  }
  if (page.kind === 'program') {
    const p = t.programs.items[page.key];
    graph.push({ '@type': 'Service', name: p.h1, description: p.desc, provider: { '@id': base + '#academy' }, areaServed: t.city, url: pageUrl, offers: { '@type': 'Offer', price: page.key === 'off-ice' ? t.prices.office.price : t.prices.trial, priceCurrency: 'KZT', name: page.key === 'off-ice' ? t.prices.office.name : t.prices.trialName } });
  }
  if (page.kind === 'guide') {
    graph.push({ '@type': 'Article', headline: page.title, description: page.desc, inLanguage: lang, datePublished: site.published, dateModified: site.published, mainEntityOfPage: pageUrl, author: { '@id': base + '#academy' }, publisher: { '@id': base + '#academy' } });
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

/* ---------- document ---------- */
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
<meta property="og:image" content="${site.url}${v.id}/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="KZ-ALA">
<meta name="geo.placename" content="${t.city}">
<meta name="theme-color" content="${v.theme}">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="${ctx.asset('favicon.svg')}" type="image/svg+xml">
${fonts}
<link rel="stylesheet" href="${ctx.asset('site.css')}">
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
<script src="${ctx.shared('app.js')}" defer></script>
</body>
</html>
`;
}
