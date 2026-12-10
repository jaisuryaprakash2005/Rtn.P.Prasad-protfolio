import { H, SOURCES } from './company';

export type Award = {
  id: string;
  title: string;
  organisation: string;
  year: string;
  recipient: string;
  text: string;
  photos: { src: string; alt: string }[];
  video?: string;
  source: string;
  featured?: boolean;
};

const range = (prefix: string, items: (number | string)[]) => items.map((n) => H(`/images/${prefix}${n}.jpg`));

export const awards: Award[] = [
  {
    id: 'trailblazers-2026',
    title: 'Trailblazers Tamil Nadu',
    organisation: 'The Times of India',
    year: '2026',
    recipient: 'Rtn. P. Prasad',
    text: 'Rtn. P. Prasad was honoured at Trailblazers Tamil Nadu 2026, presented by the Hon’ble Health Minister Dr. K. G. Arunraj, for visionary leadership and contributions to the real estate industry.',
    photos: [],
    video: 's5_5r0_pkqo',
    source: 'https://www.youtube.com/watch?v=s5_5r0_pkqo',
    featured: true,
  },
  {
    id: 'times-business-2026',
    title: 'Affordable Housing Project of 2026',
    organisation: 'Times Business Awards Chennai',
    year: '2026',
    recipient: 'i5 Housing & Properties LLP',
    text: 'Recognised with the Affordable Housing Project of 2026 award at the Times Business Awards Chennai 2026, held at Hilton Chennai.',
    photos: [],
    video: 'qDHtkjE_2ZY',
    source: 'https://www.youtube.com/watch?v=qDHtkjE_2ZY',
    featured: true,
  },
  {
    id: 'trendsetters',
    title: 'Trendsetters',
    organisation: 'The Times of India',
    year: '2022 & 2024',
    recipient: 'i5 Housing & Properties',
    text: 'Twice recognised among The Times of India Trendsetters, in 2022 and again in 2024.',
    photos: range('trend_setter_', [1, 2, 3, 4, 5, 6, 7, 8]).map((src) => ({ src, alt: 'i5 Housing & Properties at The Times of India Trendsetters' })),
    source: SOURCES.md,
    featured: true,
  },
  {
    id: 'best-farmland-2022',
    title: 'Best Farmland Promoters',
    organisation: 'The Times of India',
    year: '2022',
    recipient: 'i5 Housing & Properties',
    text: 'Named Best Farmland Promoters by The Times of India in 2022.',
    photos: [{ src: H('/images/award.jpg'), alt: 'i5 Housing award trophy' }],
    source: SOURCES.md,
    featured: true,
  },
  {
    id: 'emerging-icon-2019',
    title: 'Emerging Icon',
    organisation: 'The Times of India',
    year: '2019',
    recipient: 'i5 Housing & Properties',
    text: 'Recognised as an Emerging Icon by The Times of India in 2019.',
    photos: range('times_emerging_', [1, 2, 3, '3b', 4, 5, 6, 7, 8, '8b']).map((src) => ({ src, alt: 'i5 Housing & Properties at Times Emerging Icons' })),
    source: SOURCES.md,
    featured: true,
  },
  {
    id: 'news18-2022',
    title: 'News18 Property Awards',
    organisation: 'News18',
    year: '2022',
    recipient: 'i5 Housing & Properties',
    text: 'Participation and recognition at the News18 Property Awards 2022, as documented in the official gallery. The award category is not stated on the official site.',
    photos: range('news18_2022_', [2, 3, 4, 5, 7, 8, 9, 10, 11]).map((src) => ({ src, alt: 'i5 Housing & Properties at the News18 Property Awards 2022' })),
    source: SOURCES.gallery,
  },
  {
    id: 'prime-2026',
    title: 'Prime Awards',
    organisation: 'Prime Awards',
    year: '2026',
    recipient: 'i5 Housing & Properties LLP',
    text: 'Part of the Prime Awards 2026, celebrating excellence in the real estate industry. The category is not stated in official sources.',
    photos: [],
    video: '4oDx6DLKUJQ',
    source: 'https://www.youtube.com/watch?v=4oDx6DLKUJQ',
  },
];

export const featuredAwards = awards.filter((a) => a.featured);
