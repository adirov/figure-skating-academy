// "Для тренеров" (coach recruitment) page. Demo only: built for the GitHub Pages copy, never for the domain
// (site.hosting), until Emil approves it for fsacademy.kz. Text from Ester's WhatsApp 24.12.2026.
import { site } from './site.mjs';
import * as L from './lib.mjs';

const T = {
  ru: {
    title: 'Работа тренером по фигурному катанию в Алматы',
    desc: 'Almaty Figure Skating Academy ищет тренеров: от КМС, опыт от 3 лет. Свободный график, оплата выше рынка. Отклик в WhatsApp.',
    name: 'Для тренеров',
    kicker: 'Вакансия',
    h1: 'Для тренеров',
    lead: 'Академия растёт, и мы приглашаем в команду тренеров по фигурному катанию. Работайте в удобном графике и получайте больше, чем в других школах.',
    heroCta: 'Откликнуться',
    heroAlt: 'Тренер академии на льду с учеником',
    facts: [['от КМС', 'спортивная квалификация'], ['от 3 лет', 'тренерского опыта'], ['выше рынка', 'оплата тренера']],
    reqKicker: 'Требования',
    reqTitle: 'Кого мы ищем',
    reqLead: 'Нам важны не только спортивные достижения, но и то, как тренер работает с людьми.',
    req: [
      ['Квалификация от КМС', 'Кандидат в мастера спорта и выше.'],
      ['Опыт от 3 лет', 'Тренерская работа с детьми, взрослыми или спортсменами.'],
      ['Клиентоориентированность', 'Внимание к каждому ученику и его родителям, вежливое и бережное общение.'],
      ['Презентабельный внешний вид', 'Тренер представляет академию на льду и вне его.'],
      ['Пунктуальность и ответственность', 'Тренировки начинаются вовремя, договорённости выполняются.'],
    ],
    offerKicker: 'Условия',
    offerTitle: 'Что мы предлагаем',
    offer: [
      ['График по договорённости', 'Вы сами выбираете дни и часы, в которые готовы работать.'],
      ['Сколько хотите, столько работаете', 'Объём нагрузки определяете вы: от нескольких тренировок в неделю до полной занятости.'],
      ['Оплата выше рынка', 'Больше, чем в других школах фигурного катания.'],
    ],
    placeKicker: 'Об академии',
    placeTitle: 'Где и с кем предстоит работать',
    place: [
      ['Каток', `Крытый каток Сункар, ${site.street.ru}. Тренировки круглый год.`],
      ['Ученики', 'Дети от 3 лет, подростки, взрослые любители любого возраста и действующие спортсмены.'],
      ['Форматы', 'Индивидуальные тренировки, занятия вдвоём и мини-группы: до 4 детей в группе начинающих, до 6 человек в остальных.'],
    ],
    howKicker: 'Отклик',
    howTitle: 'Как откликнуться',
    how: [
      ['Напишите в WhatsApp', `Номер ${site.phoneText}. Кнопка ниже откроет чат с готовым сообщением.`],
      ['Расскажите о себе', 'Спортивное звание, тренерский стаж, где работали и с какими учениками.'],
      ['Познакомимся', 'Обсудим удобный график и условия работы.'],
    ],
    ctaTitle: 'Хотите работать с нами?',
    ctaLead: 'Напишите нам в WhatsApp: ответим и договоримся о встрече.',
    cta: 'Написать в WhatsApp',
    wa: 'Здравствуйте! Я тренер по фигурному катанию и хочу работать в академии. Звание: … Тренерский стаж: … лет.',
  },
  en: {
    title: 'Figure skating coach jobs in Almaty',
    desc: 'Almaty Figure Skating Academy is hiring coaches: CMS level and above, 3+ years of experience. Flexible schedule, above-market pay. Apply on WhatsApp.',
    name: 'For coaches',
    kicker: 'We are hiring',
    h1: 'For coaches',
    lead: 'The academy is growing, and we are inviting figure skating coaches to join the team. Work on your own schedule and earn more than at other schools.',
    heroCta: 'Apply',
    heroAlt: 'Academy coach on the ice with a student',
    facts: [['CMS+', 'sports qualification'], ['3+ years', 'of coaching'], ['above market', 'coach pay']],
    reqKicker: 'Requirements',
    reqTitle: 'Who we are looking for',
    reqLead: 'Sporting achievements matter, and so does the way a coach works with people.',
    req: [
      ['CMS level or higher', 'Candidate Master of Sport or above.'],
      ['3+ years of experience', 'Coaching children, adults or athletes.'],
      ['Client focus', 'Attention to every student and their parents, polite and caring communication.'],
      ['Presentable appearance', 'A coach represents the academy on and off the ice.'],
      ['Punctuality and responsibility', 'Sessions start on time, agreements are kept.'],
    ],
    offerKicker: 'Terms',
    offerTitle: 'What we offer',
    offer: [
      ['Schedule by agreement', 'You choose the days and hours you are ready to work.'],
      ['Work as much as you want', 'You set your own load: from a few sessions a week to full time.'],
      ['Above-market pay', 'More than at other figure skating schools.'],
    ],
    placeKicker: 'About the academy',
    placeTitle: 'Where and with whom you will work',
    place: [
      ['Rink', `Sunkar indoor rink, ${site.street.en}. Training all year round.`],
      ['Students', 'Children from 3, teenagers, adult amateurs of any age and competitive athletes.'],
      ['Formats', 'Private lessons, lessons for two and small groups: up to 4 children in the beginners group, up to 6 people in the others.'],
    ],
    howKicker: 'Apply',
    howTitle: 'How to apply',
    how: [
      ['Message us on WhatsApp', `Number ${site.phoneText}. The button below opens a chat with a ready message.`],
      ['Tell us about yourself', 'Sports title, coaching experience, where you worked and with which students.'],
      ['Let’s meet', 'We will discuss a convenient schedule and the terms.'],
    ],
    ctaTitle: 'Would you like to work with us?',
    ctaLead: 'Message us on WhatsApp: we will reply and arrange a meeting.',
    cta: 'Message on WhatsApp',
    wa: 'Hello! I am a figure skating coach and would like to work at the academy. Title: … Coaching experience: … years.',
  },
};

export const coachesPath = 'for-coaches/';

// Page entry for pageList: only in the GitHub Pages demo build.
export const coachesPage = (lang) => (site.hosting ? null : { path: coachesPath, kind: 'coaches', title: T[lang].title, desc: T[lang].desc, name: T[lang].name, minor: true });

const num = (i) => String(i + 1).padStart(2, '0');

export function coachesBody(ctx) {
  const c = T[ctx.lang];
  const wa = (label, kind) => L.waBtn(ctx, label, c.wa, kind);
  return (
    L.pageHead(ctx, { h1: c.h1, lead: c.lead, kicker: c.kicker, trail: [[coachesPath, c.name]] }) +
    `<style>${CSS}</style>` +
    `<section class="sec jb-top"><div class="wrap jb-top-in">
      <figure class="ph ph--img jb-ph">${L.localImg(ctx, 'photos/p6142', c.heroAlt, true, '(max-width: 900px) 100vw, 45vw')}</figure>
      <div class="jb-top-b">
        <ul class="jb-facts">${c.facts.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul>
        <p class="jb-top-l">${c.offer.map(([h]) => h).join(' · ')}</p>
        <div class="row">${wa(c.heroCta)}<a class="btn btn--ghost" href="#jb-req"><span>${c.reqTitle}</span>${L.arrow}</a></div>
      </div>
    </div></section>` +
    `<section class="sec jb-req" id="jb-req"><div class="wrap">${L.secHead(c.reqKicker, c.reqTitle, c.reqLead)}
      <ol class="jb-list">${c.req.map(([h, p], i) => `<li><span class="jb-n">${num(i)}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
    </div></section>` +
    `<section class="sec jb-offer"><div class="wrap">${L.secHead(c.offerKicker, c.offerTitle)}
      <ul class="jb-cards">${c.offer.map(([h, p], i) => `<li><span class="jb-n">${num(i)}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul>
    </div>${L.traces('jb-traces')}</section>` +
    `<section class="sec sec--tint jb-place"><div class="wrap">${L.secHead(c.placeKicker, c.placeTitle)}
      <dl class="rules">${c.place.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      ${L.gallery(ctx, ['photos/p6415', 'photos/p6449', 'photos/p5956', 'photos/p6500'], c.heroAlt, 'gal--row')}
    </div></section>` +
    `<section class="sec jb-how"><div class="wrap">${L.secHead(c.howKicker, c.howTitle)}
      <ol class="steps">${c.how.map(([h, p], i) => `<li class="step"><span class="step-n">${num(i)}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
    </div></section>` +
    `<section class="cta"><div class="wrap cta-in">${L.traces('cta-traces')}<div class="cta-b"><h2>${c.ctaTitle}</h2><p>${c.ctaLead}</p></div><div class="cta-act">${wa(c.cta, 'invert')}<a class="cta-tel" href="tel:${site.phone}">${site.phoneText}</a><p class="cta-h">${ctx.t.common.replyHours}</p></div></div></section>`
  );
}

// Page styles live here (not in a.css) so the domain build stays byte-for-byte unchanged.
const CSS = `
.jb-top { padding-bottom: 0; }
.k-coaches .sbar { display: none !important; }
.jb-top-in { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(28px, 5vw, 72px); align-items: center; }
.jb-ph { aspect-ratio: 4 / 5; }
.jb-ph img { width: 100%; height: 100%; object-fit: cover; }
.jb-top-b { display: grid; gap: clamp(22px, 3vw, 34px); }
.jb-facts { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line-strong); }
.jb-facts li { display: grid; gap: 6px; padding: 18px 16px 18px 0; border-bottom: 1px solid var(--line); }
.jb-facts li + li { padding-left: 16px; border-left: 1px solid var(--line); }
.jb-facts b { font: 600 clamp(1.25rem, 2.4vw, 2rem)/1.1 var(--f-display); color: var(--bordeaux); text-transform: uppercase; letter-spacing: .02em; }
.jb-facts span { font-size: .9rem; color: var(--muted); }
.jb-top-l { font: 500 clamp(1.05rem, 1.6vw, 1.3rem)/1.5 var(--f-display); padding-left: 18px; border-left: 3px solid var(--sky); }
.jb-n { font: 300 1.5rem/1 var(--f-display); color: var(--bordeaux); }
.jb-list { display: grid; grid-template-columns: repeat(3, 1fr); column-gap: clamp(20px, 3vw, 44px); }
.jb-list li { display: grid; gap: 12px; align-content: start; padding: 24px 0 30px; border-top: 1px solid var(--line-strong); }
.jb-list h3, .jb-cards h3 { font: var(--h3); text-transform: var(--h3-tt); letter-spacing: var(--h3-ls); }
.jb-list p { color: var(--muted); font-size: .97rem; }
.jb-offer { position: relative; overflow: hidden; background: var(--bordeaux); color: var(--ivory); }
.jb-offer .wrap { position: relative; z-index: 1; }
.jb-offer .sh-k, .jb-offer .sh-t { color: var(--ivory); }
.jb-traces { position: absolute; inset: 0; width: 100%; height: 100%; color: var(--sky); opacity: .18; pointer-events: none; }
.jb-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(14px, 2vw, 26px); }
.jb-cards li { display: grid; gap: 14px; align-content: start; padding: clamp(24px, 3vw, 38px); border: 1px solid rgba(245, 241, 234, .28); border-top: 3px solid var(--sky); background: rgba(255, 255, 255, .04); }
.jb-cards .jb-n { color: var(--sky); }
.jb-cards p { color: rgba(245, 241, 234, .82); }
.jb-place .rules { margin-bottom: clamp(28px, 4vw, 44px); }
@media (max-width: 1000px) { .jb-list { grid-template-columns: 1fr 1fr; } .jb-cards { grid-template-columns: 1fr; } }
@media (max-width: 900px) { .jb-top-in { grid-template-columns: 1fr; } .jb-ph { aspect-ratio: 4 / 3; } }
@media (max-width: 560px) {
  .jb-list { grid-template-columns: 1fr; }
  .jb-facts { grid-template-columns: 1fr; }
  .jb-facts li + li { padding-left: 0; border-left: 0; }
}
`;
