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
  // Temporary demo photos from Unsplash (free licence). Empty value shows a labelled placeholder instead.
  photos: {
    coach: '1557398623-96e0965d09f9',
    coach2: '1557398622-b1a9f9a89f8c',
    training: '1682953393270-1dd49c0c4989',
    rink: '1682953390639-381112a2c4f0',
    kids: '1768852662798-a9afcf9a06c0',
    adults: '1782970794104-c1cb0f71ba71',
    hall: '1534971142555-884e9edc15e9',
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
  { id: 'b', name: 'Ice Poster', theme: '#DCEAF0' },
  { id: 'c', name: 'Atelier', theme: '#F5F1EA' },
];
