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
  email: 'lanest05@mail.ru',
  // Instagram address; the links appear once it is filled in.
  instagram: '',
  map2gis: 'https://2gis.kz/almaty/geo/70000001078525798',
  street: { ru: 'ул. Сатпаева, 29/2', en: '29/2 Satpayev Street' },
  // Photos for the slots (hero, coach2, coach3, training, rink, kids, adults, hall): 'photos/NAME' means
  // src/assets/photos/NAME-800.jpg and NAME-1600.jpg. An empty slot is hidden.
  // Shoot of 06.12.2026 (photographer Kamilla). Hero is temporary until Ester sends her photo with the kids.
  photos: {
    hero: 'photos/hero',
    rink: 'photos/rink',
    coach2: 'photos/coach2',
    kids: 'photos/kids-2',
    adults: 'photos/adults',
    training: 'photos/athletes',
  },
  // Extra photos under each program, by program slug.
  gallery: {
    kids: ['photos/kids', 'photos/kids-3', 'photos/kids-4'],
    adults: ['photos/adults-2', 'photos/adults-3', 'photos/adults-4'],
    athletes: ['photos/athletes-2', 'photos/athletes-3'],
  },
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
];
