// Home page, composed differently for each design variant.
import { site } from './site.mjs';
import * as L from './lib.mjs';

const { secHead, btn, waBtn, photo, traces } = L;
const sec = (cls, inner, attrs = '') => `<section class="sec ${cls}"${attrs}><div class="wrap">${inner}</div></section>`;

const S = (ctx) => ctx.t.sell;
const whySec = (ctx) => sec('sec--why', secHead(S(ctx).whyKicker, S(ctx).whyTitle) + L.why(ctx));
const pathSec = (ctx) => sec('sec--path', secHead(S(ctx).pathKicker, S(ctx).pathTitle, S(ctx).pathLead) + L.pathBlock(ctx));
const coachSec = (ctx) => sec('sec--coachT', secHead(S(ctx).coachKicker, S(ctx).coachTitle, S(ctx).coachLead) + L.coachTeaser(ctx));
const doubtsSec = (ctx) => sec('sec--doubts', secHead(S(ctx).doubtsKicker, S(ctx).doubtsTitle) + L.doubts(ctx));
const trialSec = (ctx) => sec('sec--trial', `<div class="trial-grid"><div>${secHead(S(ctx).trialKicker, S(ctx).trialTitle)}${L.trialSteps(ctx)}</div>${L.offer(ctx)}</div>`);
const pickerSec = (ctx) => sec('sec--picker', secHead(ctx.t.home.pickerKicker, ctx.t.home.pickerTitle, ctx.t.home.pickerLead) + L.picker(ctx));
const formatsSec = (ctx) => sec('sec--formats', secHead(ctx.t.home.formatsKicker, ctx.t.home.formatsTitle, ctx.t.home.formatsLead) + L.formats(ctx));

/* "Академия в кадрах": a small mosaic of chosen photos, no link to a gallery */
const framesSec = (ctx) => site.frames && site.frames.length ? sec('sec--frames', secHead(ctx.t.gallery.kicker, ctx.t.gallery.homeTitle) + `<ul class="frames" data-gal>${site.frames.map((id, i) => { const w = site.wide.includes(id); return `<li class="ph ph--img${w ? ' frames-w' : ''}"><a href="${ctx.shared(id + '-1600.jpg')}" data-zoom aria-label="${ctx.t.gallery.open}">${L.localImg(ctx, id, `${ctx.t.gallery.alt}, ${ctx.t.gallery.photo} ${i + 1}`, false, w ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 900px) 50vw, 25vw')}</a></li>`; }).join('')}</ul>`) : '';

/* Home: a light first screen, then short chapters that continue the story */
export function homeA(ctx) {
  const { t } = ctx;
  const H = t.home;
  const bg = site.photos.hero ? L.localImg(ctx, site.photos.hero, t.photoAlt.hero, true, '(max-width: 900px) 100vw, 50vw').replace('<img ', '<img class="heroA-img" ') : '';
  return `<section class="heroA${bg ? ' heroA--photo' : ''}">
  ${bg}${traces('heroA-tr')}
  <div class="wrap heroA-in">
    <p class="heroA-k">${H.kicker}</p>
    <h1 class="heroA-h"><span><b>${H.h1a}</b></span> <span><b>${H.h1b}</b></span>${H.script ? `<em class="heroA-s">${H.script}</em>` : ''}</h1>
    <p class="heroA-l">${H.lead}</p>
    <div class="row">${waBtn(ctx, t.cta.trial, t.waText, 'invert')}${btn(ctx.href('prices/'), t.cta.prices, 'ghost-light')}</div>
    ${site.photos.hero ? `<figure class="heroA-m">${L.localImg(ctx, site.photos.hero, t.photoAlt.hero, false, '100vw')}</figure>` : ''}
  </div>
  <a class="heroA-next" href="#story" aria-label="${H.programsTitle}"><i></i></a>
</section>
${L.marquee(ctx)}
<div id="story" class="story">
${sec('sec--progs', secHead(H.programsKicker, H.programsTitle) + L.programCards(ctx, { extra: false }))}
${sec('sec--about', `<div class="aboutA"><div>${secHead(H.aboutKicker, H.aboutTitle)}${H.about.map((p) => `<p>${p}</p>`).join('')}<p>${btn(ctx.href('groups/'), t.cta.groups, 'link')}</p></div><p class="aboutA-q"><em>${H.scriptAlt}</em></p></div>${L.factsRow(ctx)}`)}
${framesSec(ctx)}
${formatsSec(ctx)}
${coachSec(ctx)}
${trialSec(ctx)}
${doubtsSec(ctx)}
${sec('sec--more', secHead(H.alsoKicker, H.alsoTitle) + `<ul class="more">${t.navMore.map(([s, n]) => `<li><a href="${ctx.href(s + '/')}"><b>${n}</b><span>${H.also[s]}</span>${L.arrow}</a></li>`).join('')}</ul>`)}
${sec('sec--place', `<div class="place-grid"><div>${secHead(H.placeKicker, H.placeTitle)}${L.place(ctx)}</div>${photo(ctx, 'rink', 'ph--wide')}</div>`)}
</div>
${L.ctaBand(ctx)}`;
}

export const homes = { a: homeA };
