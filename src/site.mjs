// Facts and settings shared by every page.
// Own domain without https:// and www, e.g. 'example.kz'. Empty: only the GitHub Pages copy is built.
const domain = process.env.DOMAIN || 'fsacademy.kz';
// HOSTING=1 builds the version for the domain: pages at /ru/ and /en/, open to search engines.
const hosting = process.env.HOSTING === '1';
if (hosting && !domain) throw new Error('HOSTING=1 needs a domain (src/site.mjs)');

export const site = {
  domain,
  hosting,
  // Address of this build.
  url: hosting ? `https://${domain}/` : 'https://adirov.github.io/figure-skating-academy/',
  // Only the domain is open to search engines; the GitHub Pages copy never is.
  index: hosting,
  name: 'Almaty Figure Skating Academy',
  whatsapp: '77078606124',
  phone: '+77078606124',
  phoneText: '+7 707 860 61 24',
  email: 'lanest05@mail.ru',
  // Instagram address; the links appear once it is filled in.
  instagram: '',
  // Reviews: Supabase project "figure-skating-academy". The key is the public (publishable) one:
  // it can only read approved reviews. Sending goes through the submit-review function, moderation through review-admin.
  reviewsApi: { url: 'https://rnzdygazxasvojamcqwn.supabase.co', key: 'sb_publishable_ipXIhAMeBMVZxuMF-LIKSQ_nVBMOYOL' },
  map2gis: 'https://2gis.kz/almaty/geo/70000001078525798',
  street: { ru: 'ул. Нурлана Каппарова, 167/1', en: '167/1 Nurlan Kapparov Street' },
  // Photos for the slots (hero, coach2, coach3, training, rink, kids, adults, hall): 'photos/NAME' means
  // src/assets/photos/NAME-800.jpg and NAME-1600.jpg. An empty slot is hidden.
  // Shoot of 06.12.2026 (photographer Kamilla). The hero photo is Ester with her youngest students.
  photos: {
    hero: 'photos/hero',
    rink: 'photos/rink',
    coach2: 'photos/coach2',
    coach3: 'photos/coach3',
    kids: 'photos/kids-2',
    adults: 'photos/adults',
    training: 'photos/athletes',
  },
  // Photos under each program, by program slug.
  gallery: {
    kids: ['photos/kids', 'photos/p6384', 'photos/p6415', 'photos/p6363', 'photos/p6108', 'photos/p6115', 'photos/p6487', 'photos/p6480', 'photos/p6011', 'photos/p6046'],
    adults: ['photos/adults-2', 'photos/adults-3', 'photos/adults-4', 'photos/p6142', 'photos/p6172', 'photos/p6177', 'photos/p6185', 'photos/p6247', 'photos/p6500', 'photos/p7408', 'photos/p7309', 'photos/p6305', 'photos/p6134', 'photos/p5753'],
    athletes: ['photos/athletes-2', 'photos/athletes-3', 'photos/p5814', 'photos/p5818', 'photos/p5879', 'photos/p5956', 'photos/p5977', 'photos/p6449', 'photos/p6523', 'photos/p6554', 'photos/p6463'],
  },
  // Photo gallery page, by section.
  album: {
    kids: ['photos/p6011', 'photos/kids', 'photos/p6384', 'photos/p6415', 'photos/p6046', 'photos/p6363', 'photos/p6108', 'photos/p6115', 'photos/p6487', 'photos/p6394', 'photos/p6480', 'photos/kids-2'],
    amateurs: ['photos/p5753', 'photos/adults-2', 'photos/p6142', 'photos/p6172', 'photos/p6134', 'photos/p6177', 'photos/p6185', 'photos/p7309', 'photos/p5741', 'photos/p6247', 'photos/adults-4', 'photos/p6305', 'photos/p7327', 'photos/p5689', 'photos/p6500', 'photos/p7408', 'photos/p7355', 'photos/p7437', 'photos/p6498', 'photos/p6129', 'photos/adults', 'photos/p7299'],
    athletes: ['photos/athletes', 'photos/p5814', 'photos/p5818', 'photos/p5902', 'photos/athletes-2', 'photos/p5956', 'photos/p6449', 'photos/p5977', 'photos/p6571', 'photos/p6523', 'photos/p6554', 'photos/athletes-3', 'photos/p6463', 'photos/p5879'],
    details: ['photos/adults-3', 'photos/p5945', 'photos/p7725', 'photos/p6204', 'photos/p5716', 'photos/p6318', 'photos/p7335', 'photos/p7787'],
  },
  // Landscape photos take two columns in a photo grid.
  // One photo per group poster on /groups/, in the order of groups.items (Ester's picks 16.12)
  groupPhotos: ['photos/p6367', 'photos/p6137', 'photos/p6327', 'photos/p6945'],
  // Home "Академия в кадрах": Ester's 6 picks 16.12; p5691 and p6134 are landscape (wide cells)
  frames: ['photos/p6049', 'photos/p5691', 'photos/p5865', 'photos/p7583', 'photos/p6134', 'photos/p6307'],
  wide: ['photos/p5691', 'photos/p6011', 'photos/p6046', 'photos/p6394', 'photos/p6129', 'photos/p6134', 'photos/p5689', 'photos/p5741', 'photos/p5753', 'photos/p7299', 'photos/p5902', 'photos/p6571', 'photos/p6995', 'photos/kids-2', 'photos/rink'],
  // Short photo rows on other pages.
  strip: {
    home: ['photos/p6384', 'photos/p5814', 'photos/p6177', 'photos/p6415', 'photos/p7004', 'photos/p6142', 'photos/p5945', 'photos/p7309'],
    groups: ['photos/p6394', 'photos/p6046', 'photos/p5741', 'photos/p6134'],
    invite: ['photos/p6488', 'photos/p7309', 'photos/p7299'],
    events: ['photos/p5689', 'photos/p6500', 'photos/p7437'],
    programs: ['photos/kids', 'photos/adults-2', 'photos/athletes-2', 'photos/p6523'],
  },
  year: 2026,
  published: '2026-12-06',
  // Date of the last content change, for sitemap.xml.
  updated: '2026-12-23',
  // Ice hours, used for structured data: [schema.org day, opens, closes]
  hours: [
    ['Monday', '07:00', '19:00'], ['Tuesday', '07:00', '18:00'], ['Wednesday', '07:00', '19:00'], ['Thursday', '07:00', '18:00'],
    ['Friday', '07:00', '19:00'], ['Saturday', '07:00', '13:00'], ['Sunday', '10:00', '15:00'],
  ],
};

export const variants = [
  // dir: folder of the pages. The domain serves them from the root.
  { id: 'a', dir: hosting ? '' : 'a/', name: 'Bordeaux', theme: '#5B0015' },
];
