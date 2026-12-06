// Home page, composed differently for each design variant.
import { site } from './site.mjs';
import * as L from './lib.mjs';

const { secHead, btn, waBtn, photo, traces } = L;
const sec = (cls, inner, attrs = '') => `<section class="sec ${cls}"${attrs}><div class="wrap">${inner}</div></section>`;

function tail(ctx) {
  const { t } = ctx;
  const H = t.home;
  return (
    sec('sec--steps', secHead(H.stepsKicker, H.stepsTitle) + L.steps(ctx)) +
    sec('sec--place', `<div class="place-grid"><div>${secHead(H.placeKicker, H.placeTitle)}${L.place(ctx)}</div>${photo(ctx, 'rink', 'ph--wide')}</div>`) +
    sec('sec--guides', secHead(H.guidesKicker, H.guidesTitle) + L.guideCards(ctx)) +
    sec('sec--faq', `<div class="faq-grid">${secHead(H.faqKicker, H.faqTitle)}<div>${L.faqList(ctx, t.faq.items.slice(0, t.faq.homeCount))}<p class="faq-all">${btn(ctx.href('faq/'), t.navMore[2][1], 'link')}</p></div></div>`) +
    L.ctaBand(ctx)
  );
}

const S = (ctx) => ctx.t.sell;
const whySec = (ctx) => sec('sec--why', secHead(S(ctx).whyKicker, S(ctx).whyTitle) + L.why(ctx));
const pathSec = (ctx) => sec('sec--path', secHead(S(ctx).pathKicker, S(ctx).pathTitle, S(ctx).pathLead) + L.pathBlock(ctx));
const coachSec = (ctx) => sec('sec--coachT', L.coachTeaser(ctx));
const doubtsSec = (ctx) => sec('sec--doubts', secHead(S(ctx).doubtsKicker, S(ctx).doubtsTitle) + L.doubts(ctx));
const trialSec = (ctx) => sec('sec--trial', `<div class="trial-grid"><div>${secHead(S(ctx).trialKicker, S(ctx).trialTitle)}${L.trialSteps(ctx)}</div>${L.offer(ctx)}</div>`);
const pickerSec = (ctx) => sec('sec--picker', secHead(ctx.t.home.pickerKicker, ctx.t.home.pickerTitle, ctx.t.home.pickerLead) + L.picker(ctx));
const formatsSec = (ctx) => sec('sec--formats', secHead(ctx.t.home.formatsKicker, ctx.t.home.formatsTitle, ctx.t.home.formatsLead) + L.formats(ctx));

/* A. Bordeaux: full-colour editorial, wide grotesque capitals with script accents */
export function homeA(ctx) {
  const { t } = ctx;
  const H = t.home;
  const P = Object.values(t.programs.items);
  return `<section class="heroA" data-trace-host>
  <canvas class="heroA-canvas" data-trace aria-hidden="true"></canvas>
  <span class="ring ring--1" aria-hidden="true"></span><span class="ring ring--2" aria-hidden="true"></span>
  <div class="wrap heroA-in">
    <div class="heroA-text">
      <p class="heroA-k">${H.kicker}</p>
      <h1 class="heroA-h"><span class="heroA-h1">${H.h1a}</span><span class="heroA-h2">${H.h1b}</span><em class="heroA-s">${H.script}</em></h1>
      <p class="heroA-l">${H.lead}</p>
      <div class="row">${waBtn(ctx, t.cta.trial, t.waText, 'invert')}${btn(ctx.href('prices/'), t.cta.prices, 'ghost-light')}</div>
      ${L.trust(ctx)}
    </div>
    <div class="heroA-side">${photo(ctx, 'coach', 'heroA-ph', true)}${L.stamp(ctx, 'heroA-stamp')}</div>
  </div>
  <ol class="heroA-strip wrap">${P.slice(0, 3).map((p, i) => `<li><a href="${ctx.href('programs/' + p.slug + '/')}"><span>${String(i + 1).padStart(2, '0')}</span><b>${p.name}</b><small>${p.short}</small></a></li>`).join('')}</ol>
</section>
${L.marquee(ctx)}
${sec('sec--about', `<div class="aboutA"><div>${secHead(H.aboutKicker, H.aboutTitle)}${H.about.map((p) => `<p>${p}</p>`).join('')}<p>${btn(ctx.href('coach/'), t.coach.name, 'link')}</p></div><p class="aboutA-q"><em>${H.scriptAlt}</em></p></div>${L.factsRow(ctx)}`)}
${whySec(ctx)}
${formatsSec(ctx)}
${pathSec(ctx)}
${sec('sec--progs', secHead(H.programsKicker, H.programsTitle) + L.programCards(ctx))}
${coachSec(ctx)}
${doubtsSec(ctx)}
${trialSec(ctx)}
${pickerSec(ctx)}
${tail(ctx)}`;
}

/* B. Ice Poster: pale ice ground, serif headlines, a collage of printed posters */
export function homeB(ctx) {
  const { t } = ctx;
  const H = t.home;
  return `<section class="heroB">
  <div class="wrap heroB-in">
    <div class="heroB-text">
      <p class="heroB-k">${H.kicker}</p>
      <h1 class="heroB-h">${H.h1a} ${H.h1b} <em>${H.script}</em></h1>
      <p class="heroB-l">${H.lead}</p>
      <div class="row">${waBtn(ctx, t.cta.trial, t.waText)}${btn(ctx.href('programs/'), t.cta.all, 'ghost')}</div>
      ${L.trust(ctx)}
    </div>
    <div class="posters" data-drift aria-hidden="false">
      <div class="poster poster--denim" data-depth="6"><p class="poster-big">${H.aboutTitle}</p><p class="poster-script"><em>${H.scriptAlt}</em></p>${traces('poster-tr')}</div>
      ${photo(ctx, 'coach', 'poster poster--photo', true)}
      <div class="poster poster--wine" data-depth="10"><p class="poster-brand"><span>Almaty</span><em>Figure Skating</em><b>Academy</b></p><p class="poster-foot">${t.lang === 'ru' ? 'с 2020 года' : 'since 2020'}</p></div>
      ${L.stamp(ctx, 'heroB-stamp')}
    </div>
  </div>
</section>
${sec('sec--facts', L.factsRow(ctx))}
${L.marquee(ctx)}
${sec('sec--about', `<div class="aboutB">${photo(ctx, 'training', 'ph--tall')}<div>${secHead(H.aboutKicker, H.aboutTitle)}${H.about.map((p) => `<p>${p}</p>`).join('')}<p>${btn(ctx.href('coach/'), t.coach.name, 'link')}</p></div></div>`)}
${whySec(ctx)}
${sec('sec--progs', secHead(H.programsKicker, H.programsTitle) + L.programCards(ctx))}
${pathSec(ctx)}
${formatsSec(ctx)}
${coachSec(ctx)}
${doubtsSec(ctx)}
${trialSec(ctx)}
${pickerSec(ctx)}
${tail(ctx)}`;
}

/* C. Atelier: ivory grid with hairlines, condensed capitals, coloured bands */
export function homeC(ctx) {
  const { t } = ctx;
  const H = t.home;
  const P = Object.values(t.programs.items);
  return `<section class="heroC">
  <div class="wrap">
    <div class="heroC-top"><p class="heroC-k">${H.kicker}</p><p class="heroC-side">${t.brandRu}</p></div>
    <h1 class="heroC-h"><span>${H.h1a}</span> <span>${H.h1b}</span><i class="heroC-ring" aria-hidden="true"></i></h1>
    ${L.trust(ctx)}
  </div>
  <div class="heroC-band">
    <div class="wrap heroC-band-in">
      <ul class="heroC-list">${P.map((p) => `<li><a href="${ctx.href('programs/' + p.slug + '/')}">${p.name}</a></li>`).join('')}</ul>
      ${photo(ctx, 'coach', 'heroC-ph', true)}
      <div class="heroC-box"><p>${H.lead}</p><p class="heroC-price"><span>${t.sell.offerName}</span><b>${L.money(t.prices.trial, t.lang)}</b></p>${waBtn(ctx, t.cta.trial, t.waText, 'invert')}</div>
    </div>
  </div>
</section>
${L.marquee(ctx)}
${sec('sec--about', `<div class="aboutC">${photo(ctx, 'training', 'ph--wide')}<div>${secHead(H.aboutKicker, H.aboutTitle)}${H.about.map((p) => `<p>${p}</p>`).join('')}<p>${btn(ctx.href('coach/'), t.coach.name, 'link')}</p></div></div>`)}
<section class="sec sec--facts"><div class="wrap factsC"><p class="factsC-t"><em>${H.scriptAlt}</em></p>${L.factsRow(ctx)}</div></section>
${whySec(ctx)}
${sec('sec--progs', secHead(H.programsKicker, H.programsTitle) + L.programCards(ctx))}
${pathSec(ctx)}
${formatsSec(ctx)}
${coachSec(ctx)}
${doubtsSec(ctx)}
${trialSec(ctx)}
${pickerSec(ctx)}
${tail(ctx)}`;
}

export const homes = { a: homeA, b: homeB, c: homeC };
