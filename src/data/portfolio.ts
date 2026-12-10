/** Single-page structure: section ids, navigation and hero copy for Rtn. P. Prasad's portfolio. */
export const navItems = [
  { id: 'about', label: 'Founder' },
  { id: 'vision', label: 'Vision' },
  { id: 'ventures', label: 'Ventures' },
  { id: 'projects', label: 'Projects' },
  { id: 'honours', label: 'Honours' },
  { id: 'spotlight', label: 'Spotlight' },
  { id: 'contact', label: 'Contact' },
] as const;

/** Lines that rotate under the name in the hero. Each is stated in an official source. */
export const roles = [
  'Founder & Chairman, i5 Group',
  'Founder & MD, i5 Housing & Properties',
  'Trailblazer, Tamil Nadu 2026',
  'Rotarian',
];

export const heroLine = 'Turning approved land into the first address of thousands of families across Chennai and Tamil Nadu.';

export const marqueeHonours = [
  'Trailblazers Tamil Nadu 2026',
  'Times Business Awards Chennai 2026',
  'Trendsetters 2024',
  'Best Farm Land Promoter · News18 2022',
  'Chennai Retail Summit 2026',
  'Trendsetters 2022',
  'Emerging Icon 2019',
  'Prime Awards 2026',
];

/** Associate partnership shown in the Spotlight section (from the supplied Galatta post). */
export const partnership = {
  title: 'Galatta Digital Stars 2026',
  edition: '4th Edition',
  role: 'Associate Partner',
  text: 'i5 Housing & Properties joined Galatta Digital Stars 2026 as Associate Partner, presenting honours to the creators shaping Tamil digital culture.',
  image: { src: '/media/galatta-digital-stars-2026.webp', alt: 'Galatta Digital Stars 2026 honour presented with i5 Housing & Properties as Associate Partner' },
};
