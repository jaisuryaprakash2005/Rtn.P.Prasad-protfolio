import { B, H } from './company';

export type VideoCategory = 'MD Speeches' | 'Interviews' | 'Company Journey' | 'Events' | 'Motivational Talks';
export type Video = { id: string; title: string; category: VideoCategory; date?: string };

/** Official YouTube videos (titles condensed; promotional price videos are deliberately excluded). */
export const videos: Video[] = [
  { id: 'I2iFsXWx9hA', title: 'The Untold Success Story of Rtn. P. Prasad', category: 'Interviews', date: '2026-06-20' },
  { id: '7NQ8jDt4YaY', title: 'The journey of Rtn. P. Prasad: documentary', category: 'Interviews', date: '2026-06-16' },
  { id: 'Y308_SQAnJ8', title: 'A Vision That Built 15 Years of Excellence: inauguration address', category: 'MD Speeches', date: '2026-04-06' },
  { id: 'TwOBjqpAwYA', title: 'i5 Aurowin Enclave brochure launch: address by Mr. Prasad', category: 'MD Speeches', date: '2026-03-15' },
  { id: 'kwM5hMtcvO0', title: 'i5 NRI & ROI Business Meet with Rtn. P. Prasad', category: 'MD Speeches', date: '2026-06-27' },
  { id: 'UG_8fmgelOQ', title: 'Because of you, we are 17 years strong: anniversary', category: 'Company Journey', date: '2026-05-18' },
  { id: '5t86I2XuOnk', title: 'From Vision to Landmark: corporate office opening', category: 'Company Journey', date: '2026-01-29' },
  { id: 'krSNtK7GVFQ', title: 'Aerial view of the Grand Corporate Office, Valasaravakkam', category: 'Company Journey' },
  { id: 'EpDSNvoiaYk', title: 'Logo reveal: Think High. Achieve High.', category: 'Company Journey', date: '2025-09-24' },
  { id: 'tW3PsTyHpv8', title: '2026 Rewind: happy customers, happier beginnings', category: 'Company Journey', date: '2026-12-05' },
  { id: 'GVW-iRLFj7c', title: '15 Years of Trust: grand inauguration & Ganapathy Homam', category: 'Events', date: '2026-03-09' },
  { id: 'UkNjvtWFrjw', title: 'Trailblazers Tamil Nadu 2026', category: 'Events', date: '2026-06-27' },
  { id: 'RiFK6A3fR74', title: 'Times Business Awards Chennai 2026, Hilton Chennai', category: 'Events', date: '2026-09-18' },
  { id: '4oDx6DLKUJQ', title: 'Prime Awards 2026', category: 'Events', date: '2026-10-16' },
  { id: 'DTkzxg_hLlw', title: 'Modern Madras Marathon 2026: title sponsor', category: 'Events', date: '2026-08-18' },
  { id: 'vxRXEDh6rjE', title: 'Idhu Ungal Sothu Mega Property Expo 2026', category: 'Events', date: '2026-07-08' },
  { id: 'YLQBsOjz8g0', title: 'RAI Event 2026, ITC Hotel Chennai', category: 'Events', date: '2026-09-01' },
  { id: 'UkLYFfBIyqE', title: 'Inspiring words by Dr. C. Sylendra Babu at the grand inauguration', category: 'Motivational Talks', date: '2026-03-14' },
  { id: 'nhCh--C5W04', title: 'Not just training: building future leaders', category: 'Motivational Talks', date: '2026-04-28' },
  { id: 'pTB-7moyvVE', title: 'Our talents, our champions: Q1 Awards 2026', category: 'Motivational Talks', date: '2026-08-01' },
];

export const videoCategories: VideoCategory[] = ['MD Speeches', 'Interviews', 'Company Journey', 'Events', 'Motivational Talks'];

export type GalleryCategory = 'Awards' | 'Office & Events' | 'Projects' | 'Construction';
export type Photo = { src: string; alt: string; category: GalleryCategory };

const many = (paths: string[], alt: string, category: GalleryCategory): Photo[] => paths.map((src) => ({ src, alt, category }));

export const photos: Photo[] = [
  ...many(
    [1, 2, 3, 4, 5, 6, 7, 8].map((n) => H(`/images/trend_setter_${n}.jpg`)),
    'i5 Housing & Properties at The Times of India Trendsetters',
    'Awards',
  ),
  ...many(
    [1, 2, 3, 4, 5, 6, 7, 8].map((n) => H(`/images/times_emerging_${n}.jpg`)),
    'i5 Housing & Properties at Times Emerging Icons',
    'Awards',
  ),
  ...many(
    [2, 3, 4, 5, 7, 8, 9, 10, 11].map((n) => H(`/images/news18_2022_${n}.jpg`)),
    'i5 Housing & Properties at the News18 Property Awards 2022',
    'Awards',
  ),
  ...many(
    Array.from({ length: 15 }, (_, i) => H(`/images/new-office-img-${i + 1}.jpg`)),
    'The new i5 Housing & Properties office',
    'Office & Events',
  ),
  ...many(
    Array.from({ length: 14 }, (_, i) => H(`/images/central_office_${i + 1}.jpg`)),
    'Central office opening, i5 Housing & Properties',
    'Office & Events',
  ),
  ...many(
    [1, 2, 3, 4].map((n) => H(`/images/plots/i5-global-city/gallery${n}.webp`)),
    'i5 Global City, Maduranthakam',
    'Projects',
  ),
  ...many(
    [1, 2, 3, 4, 5].map((n) => H(`/images/plots/i5-aurowin/gallery${n}.webp`)),
    'i5 Aurowin Enclave, ECR',
    'Projects',
  ),
  ...many(
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => H(`/images/plots/sai-garden/gallery${n}.avif`)),
    'i5 Sai Garden, Koovathur ECR',
    'Projects',
  ),
  ...many(
    [1, 2, 3, 4].map((n) => H(`/images/plots/madhavan-nagar/gallery${n}.webp`)),
    'CK Madhavan Nagar, Madhavaram',
    'Projects',
  ),
  ...many(
    ['gallery1.jpg', 'g3.jpg', 'gallery6.jpg', 'g4.jpg', 'g5.jpg', 'why.jpg'].map((f) => B(`/assets/img/${f}`)),
    'i5 Builders construction site',
    'Construction',
  ),
];

export const galleryCategories: GalleryCategory[] = ['Awards', 'Office & Events', 'Projects', 'Construction'];

export const ytThumb = (id: string, q: 'hq' | 'maxres' | 'sd' = 'hq') => `https://i.ytimg.com/vi/${id}/${q}default.jpg`;
