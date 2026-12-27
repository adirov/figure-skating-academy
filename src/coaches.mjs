// "Для тренеров" (coach recruitment) page. Text from Ester's WhatsApp 24.12.2026; on fsacademy.kz since 25.12.2026.
import { site } from './site.mjs';
import * as L from './lib.mjs';

const T = {
  ru: {
    title: 'Вакансия тренера по фигурному катанию в Алматы',
    desc: 'Работа тренером по фигурному катанию в Алматы: академия ищет тренеров от КМС с опытом от 3 лет. График по договорённости, оплата выше рынка. Отклик в WhatsApp.',
    name: 'Для тренеров',
    kicker: 'Для тренеров · вакансия',
    h1: 'Работа тренером по фигурному катанию',
    lead: 'Almaty Figure Skating Academy растёт и приглашает в команду тренеров по фигурному катанию в Алматы. Работайте в удобном графике и получайте больше, чем в других школах.',
    heroCta: 'Откликнуться',
    heroAlt: 'Тренер академии на льду с учеником',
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
      ['Оплата выше рынка', 'Больше, чем в других школах фигурного катания.'],
    ],
    placeKicker: 'Об академии',
    placeTitle: 'Где и с кем предстоит работать',
    place: [
      ['Каток', `Крытый каток Сункар, ${site.street.ru}.`],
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
    faqKicker: 'Вопросы',
    faqTitle: 'Вопросы о работе тренером',
    faq: [
      ['Какие требования к тренеру по фигурному катанию?', 'Спортивная квалификация от КМС, тренерский опыт от 3 лет, клиентоориентированность, презентабельный внешний вид, пунктуальность и ответственность.'],
      ['Какой график работы?', 'График по договорённости: вы сами выбираете дни и часы, в которые готовы проводить тренировки.'],
      ['Какая оплата у тренера?', 'Оплата выше рынка, больше, чем в других школах фигурного катания. Конкретные условия обсуждаем при знакомстве.'],
      ['Где проходят тренировки?', `На крытом катке Сункар (филиал MegaIce) в Алматы, ${site.street.ru}.`],
      ['С какими учениками предстоит работать?', 'С детьми от 3 лет, подростками, взрослыми любителями любого возраста и действующими спортсменами: индивидуально, вдвоём и в мини-группах до 4–6 человек.'],
      ['Как откликнуться на вакансию?', `Напишите в WhatsApp ${site.phoneText}: укажите спортивное звание, тренерский стаж и где работали. Мы ответим и договоримся о встрече.`],
    ],
    ctaTitle: 'Хотите работать с нами?',
    ctaLead: 'Напишите нам в WhatsApp: ответим и договоримся о встрече.',
    cta: 'Написать в WhatsApp',
    wa: 'Здравствуйте! Я тренер по фигурному катанию и хочу работать в академии. Звание: … Тренерский стаж: … лет.',
  },
  en: {
    title: 'Figure skating coach job in Almaty',
    desc: 'Figure skating coach vacancy in Almaty: the academy is hiring coaches of CMS level and above with 3+ years of experience. Schedule by agreement, above-market pay. Apply on WhatsApp.',
    name: 'For coaches',
    kicker: 'For coaches · vacancy',
    h1: 'Figure skating coach job',
    lead: 'Almaty Figure Skating Academy is growing and invites figure skating coaches in Almaty to join the team. Work on your own schedule and earn more than at other schools.',
    heroCta: 'Apply',
    heroAlt: 'Academy coach on the ice with a student',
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
      ['Above-market pay', 'More than at other figure skating schools.'],
    ],
    placeKicker: 'About the academy',
    placeTitle: 'Where and with whom you will work',
    place: [
      ['Rink', `Sunkar indoor rink, ${site.street.en}.`],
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
    faqKicker: 'Questions',
    faqTitle: 'Questions about the coach job',
    faq: [
      ['What are the requirements for a figure skating coach?', 'CMS level (Candidate Master of Sport) or higher, 3+ years of coaching experience, client focus, presentable appearance, punctuality and responsibility.'],
      ['What is the schedule?', 'Schedule by agreement: you choose the days and hours when you are ready to coach.'],
      ['What is the pay?', 'Above-market pay, more than at other figure skating schools. We discuss the exact terms when we meet.'],
      ['Where do sessions take place?', `At the Sunkar indoor rink (a MegaIce branch) in Almaty, ${site.street.en}.`],
      ['Who are the students?', 'Children from 3, teenagers, adult amateurs of any age and competitive athletes: private lessons, lessons for two and small groups of 4–6.'],
      ['How do I apply?', `Message us on WhatsApp ${site.phoneText} with your sports title, coaching experience and previous workplaces. We will reply and arrange a meeting.`],
    ],
    ctaTitle: 'Would you like to work with us?',
    ctaLead: 'Message us on WhatsApp: we will reply and arrange a meeting.',
    cta: 'Message on WhatsApp',
    wa: 'Hello! I am a figure skating coach and would like to work at the academy. Title: … Coaching experience: … years.',
  },
};

export const coachesPath = 'for-coaches/';
export const coachesText = (lang) => T[lang];
// Date the vacancy was published (JobPosting.datePosted).
export const coachesPosted = '2026-12-25';

// Structured data for Google job search: a JobPosting plus the page's own FAQ.
export function coachesLd(ctx, pageUrl) {
  const c = T[ctx.lang];
  const ru = ctx.lang === 'ru';
  const html = `<p>${c.lead}</p><h3>${c.reqTitle}</h3><ul>${c.req.map(([h, p]) => `<li><b>${h}.</b> ${p}</li>`).join('')}</ul><h3>${c.offerTitle}</h3><ul>${c.offer.map(([h, p]) => `<li><b>${h}.</b> ${p}</li>`).join('')}</ul><p>${c.how.map(([h]) => h).join('. ')}.</p>`;
  return [
    {
      '@type': 'JobPosting',
      '@id': pageUrl + '#job',
      title: ru ? 'Тренер по фигурному катанию' : 'Figure skating coach',
      description: html,
      datePosted: coachesPosted,
      employmentType: ['FULL_TIME', 'PART_TIME'],
      hiringOrganization: { '@type': 'Organization', name: site.name, sameAs: `https://${site.domain}/`, logo: `${site.url}${ctx.v.dir}assets/icon-512.png` },
      jobLocation: { '@type': 'Place', name: ru ? 'Каток Сункар' : 'Sunkar rink', address: { '@type': 'PostalAddress', streetAddress: site.street[ctx.lang], addressLocality: ru ? 'Алматы' : 'Almaty', addressRegion: ru ? 'Алматы' : 'Almaty', postalCode: site.postalCode, addressCountry: 'KZ' } },
      experienceRequirements: { '@type': 'OccupationalExperienceRequirements', monthsOfExperience: 36 },
      qualifications: c.req.map(([h]) => h).join('; '),
      responsibilities: ru ? 'Индивидуальные и групповые тренировки по фигурному катанию для детей, подростков, взрослых любителей и спортсменов.' : 'Private and group figure skating lessons for children, teenagers, adult amateurs and athletes.',
      jobBenefits: c.offer.map(([h, p]) => `${h}: ${p}`).join(' '),
      occupationalCategory: '27-2022.00 Coaches and Scouts',
      industry: ru ? 'Спорт, фигурное катание' : 'Sports, figure skating',
      directApply: false,
      url: pageUrl,
    },
    { '@type': 'FAQPage', '@id': pageUrl + '#faq', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
}

// Page entry for pageList.
export const coachesPage = (lang) => ({ path: coachesPath, kind: 'coaches', title: T[lang].title, desc: T[lang].desc, name: T[lang].name });

const num = (i) => String(i + 1).padStart(2, '0');

export function coachesBody(ctx) {
  const c = T[ctx.lang];
  const wa = (label, kind) => L.waBtn(ctx, label, c.wa, kind);
  return (
    L.pageHead(ctx, { h1: c.h1, lead: c.lead, kicker: c.kicker, trail: [[coachesPath, c.name]] }) +
    `<style>${CSS}</style>` +
    `<section class="sec jb-top"><div class="wrap jb-top-in">
      <figure class="ph ph--img jb-ph">${L.localImg(ctx, 'photos/p6142', c.heroAlt, true, '(max-width: 900px) 100vw, 45vw')}</figure>
      <div class="jb-top-b" id="jb-req">${L.secHead(c.reqKicker, c.reqTitle, c.reqLead)}
        <ol class="jb-list">${c.req.map(([h, p], i) => `<li><span class="jb-n">${num(i)}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol>
        <div class="row">${wa(c.heroCta)}<a class="btn btn--ghost" href="#jb-offer"><span>${c.offerTitle}</span>${L.arrow}</a></div>
      </div>
    </div></section>` +
    `<section class="sec jb-offer" id="jb-offer"><div class="wrap">${L.secHead(c.offerKicker, c.offerTitle)}
      <ul class="jb-cards">${c.offer.map(([h, p], i) => `<li><span class="jb-n">${num(i)}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul>
    </div>${L.traces('jb-traces')}</section>` +
    `<section class="sec sec--tint jb-place"><div class="wrap">${L.secHead(c.placeKicker, c.placeTitle)}
      <dl class="rules">${c.place.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      ${L.gallery(ctx, ['photos/p6415', 'photos/p6449', 'photos/p5956', 'photos/p6500'], c.heroAlt, 'gal--row')}
    </div></section>` +
    `<section class="sec jb-how"><div class="wrap">${L.secHead(c.howKicker, c.howTitle)}
      <ol class="steps">${c.how.map(([h, p], i) => `<li class="step"><span class="step-n">${num(i)}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
    </div></section>` +
    `<section class="sec sec--tint jb-faq"><div class="wrap">${L.secHead(c.faqKicker, c.faqTitle)}${L.faqList(ctx, c.faq)}</div></section>` +
    `<section class="cta"><div class="wrap cta-in">${L.traces('cta-traces')}<div class="cta-b"><h2>${c.ctaTitle}</h2><p>${c.ctaLead}</p></div><div class="cta-act">${wa(c.cta, 'invert')}<a class="cta-tel" href="tel:${site.phone}">${site.phoneText}</a><p class="cta-h">${ctx.t.common.replyHours}</p></div></div></section>`
  );
}

// Page styles, used only by this page.
const CSS = `
.k-coaches .sbar { display: none !important; }
.jb-top-in { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(28px, 5vw, 72px); align-items: center; }
.jb-ph { aspect-ratio: 2 / 3; }
.jb-ph img { width: 100%; height: 100%; object-fit: contain; }
.jb-top-b { display: grid; gap: clamp(20px, 2.6vw, 30px); }
.jb-top-b .sh { margin-bottom: 0; }
.jb-top-h { font-size: .9rem; color: var(--muted); }
.jb-n { font: 300 1.5rem/1 var(--f-display); color: var(--bordeaux); }
.jb-list { display: grid; border-top: 1px solid var(--line-strong); }
.jb-list li { display: grid; grid-template-columns: 2.6rem 1fr; gap: 14px; align-items: baseline; padding: 16px 0; border-bottom: 1px solid var(--line); }
.jb-list h3 { margin-bottom: 4px; overflow-wrap: anywhere; hyphens: auto; }
.jb-top-in > *, .jb-list li > div { min-width: 0; }
.jb-list h3, .jb-cards h3 { font: var(--h3); text-transform: var(--h3-tt); letter-spacing: var(--h3-ls); }
.jb-list p { color: var(--muted); font-size: .97rem; }
.jb-offer { position: relative; overflow: hidden; background: var(--bordeaux); color: var(--ivory); }
.jb-offer .wrap { position: relative; z-index: 1; }
.jb-offer .sh-k, .jb-offer .sh-t { color: var(--ivory); }
.jb-traces { position: absolute; inset: 0; width: 100%; height: 100%; color: var(--sky); opacity: .18; pointer-events: none; }
.jb-cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(14px, 2vw, 26px); }
.jb-cards li { display: grid; gap: 14px; align-content: start; padding: clamp(24px, 3vw, 38px); border: 1px solid rgba(245, 241, 234, .28); border-top: 3px solid var(--sky); background: rgba(255, 255, 255, .04); }
.jb-cards .jb-n { color: var(--sky); }
.jb-cards p { color: rgba(245, 241, 234, .82); }
.jb-place .rules { margin-bottom: clamp(28px, 4vw, 44px); }
@media (max-width: 1000px) { .jb-cards { grid-template-columns: 1fr; } }
@media (max-width: 900px) { .jb-top-in { grid-template-columns: 1fr; } .jb-ph { width: min(100%, 460px); } }
@media (max-width: 560px) {
}
`;
