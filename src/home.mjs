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
    sec('sec--faq', `<div class="faq-grid">${secHead(H.faqKicker, H.faqTitle)}<div>${L.faqList(ctx, t.faq.items.slice(0, t.faq.homeCount))}<p class="faq-all">${btn(ctx.href('faq/'), t.faq.h1, 'link')}</p></div></div>`) +
    L.ctaBand(ctx)
  );
}

const S = (ctx) => ctx.t.sell;
const whySec = (ctx) => sec('sec--why', secHead(S(ctx).whyKicker, S(ctx).whyTitle) + L.why(ctx));
const pathSec = (ctx) => sec('sec--path', secHead(S(ctx).pathKicker, S(ctx).pathTitle, S(ctx).pathLead) + L.pathBlock(ctx));
const coachSec = (ctx) => sec('sec--coachT', secHead(S(ctx).coachKicker, S(ctx).coachTitle, S(ctx).coachLead) + L.coachTeaser(ctx));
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
      ${L.trialTag(ctx)}
    </div>
    <div class="heroA-side">${photo(ctx, 'coach', 'heroA-ph', true)}</div>
  </div>
  <ol class="heroA-strip wrap">${P.slice(0, 3).map((p, i) => `<li><a href="${ctx.href('programs/' + p.slug + '/')}"><span>${String(i + 1).padStart(2, '0')}</span><b>${p.name}</b><small>${p.short}</small></a></li>`).join('')}</ol>
</section>
${L.marquee(ctx)}
${sec('sec--about', `<div class="aboutA"><div>${secHead(H.aboutKicker, H.aboutTitle)}${H.about.map((p) => `<p>${p}</p>`).join('')}<p>${btn(ctx.href('groups/'), t.cta.groups, 'link')}</p></div><p class="aboutA-q"><em>${H.scriptAlt}</em></p></div>${L.factsRow(ctx)}`)}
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

export const homes = { a: homeA };
