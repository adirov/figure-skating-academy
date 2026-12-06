// Facts and settings shared by every page.
export const site = {
  // Public address of the site. Change when the domain is connected.
  url: (process.env.SITE_URL || '').replace(/\/?$/, '/').replace(/^\/$/, '') || 'https://adirov.github.io/figure-skating-academy/',
  // While design variants are being compared, pages stay out of search results.
  index: process.env.ALLOW_INDEXING === '1',
  name: 'Almaty Figure Skating Academy',
  whatsapp: '77078606124',
  phone: '+77078606124',
  phoneText: '+7 707 860 61 24',
  email: 'Lanest05@mail.ru',
  map2gis: 'https://2gis.kz/almaty/geo/70000001078525798',
  street: { ru: 'ул. Сатпаева, 29/2', en: '29/2 Satpayev Street' },
  // Photo ids for the slots (coach, coach2, training, rink, kids, adults, hall). Empty shows a labelled placeholder.
  photos: {},
  year: 2026,
  published: '2026-12-06',
  // Ice hours, used for structured data: [schema.org day, opens, closes]
  hours: [
    ['Monday', '07:00', '19:00'], ['Tuesday', '07:00', '18:00'], ['Wednesday', '07:00', '19:00'], ['Thursday', '07:00', '18:00'],
    ['Friday', '07:00', '19:00'], ['Saturday', '07:00', '13:00'], ['Sunday', '10:00', '15:00'],
  ],
};

export const variants = [
  { id: 'a', name: 'Bordeaux', theme: '#5B0015' },
  { id: 'b', name: 'Ice Poster', theme: '#DCEAF0' },
  { id: 'c', name: 'Atelier', theme: '#F5F1EA' },
];
