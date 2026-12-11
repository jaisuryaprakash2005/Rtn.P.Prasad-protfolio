import { B, H, SOURCES } from './company';

export const md = {
  name: 'Rtn. P. Prasad',
  /**
   * Official sources use different titles (report C1):
   *  - "Founder & Managing Director, i5 Housing & Properties LLP" (i5housing.com/md-profile)
   *  - "Chairman, i5 Group of Companies" (i5builders.in)
   *  - "Founder & Chairman" (official YouTube, 2026)
   * Both lines below are quoted from official sources. Confirm which one to show.
   */
  title: 'Founder & Chairman, i5 Group of Companies',
  subtitle: 'Founder & Managing Director, i5 Housing & Properties LLP',
  portrait: '/media/prasad-portrait.webp',
  standing: '/media/prasad-standing.webp',
  /** Supplied clip of Rtn. P. Prasad walking the red carpet, cropped to 4:5 (public/media). */
  walk: { video: '/media/prasad-walk.mp4', poster: '/media/prasad-walk-poster.webp' },
  bio: [
    'With a Bachelor’s Degree in Business Management, Rtn. P. Prasad is a results-driven entrepreneur with a long career in real estate sales and marketing. He has played multiple roles across verticals and leads the i5 Group of Companies with a vision to deliver affordable, transparent and value-driven real estate solutions across Tamil Nadu.',
    'Under his leadership, i5 Housing has grown from a startup into a multi-location brand with a growing reputation for trust and transparency.',
  ],
  milestones: [
    'Led the planning and execution of projects across Chennai and Tamil Nadu',
    'Set a record by selling 100 plots in a single month',
    'Expanded operations across housing, villas, farmland and plotted development',
    'Honoured at The Times of India Trailblazers Tamil Nadu 2026',
  ],
  vision: 'To become one of the Top 10 Real Estate Brands in Tamil Nadu by 2035, and in India by 2045.',
  /** The MD message video named in the brief. */
  messageVideo: 'I2iFsXWx9hA',
  source: SOURCES.md,
};

export type Leader = { name: string; role: string; text: string; source: string };

/** i5 Builders leadership, quoted from i5builders.in. No photos are published for them. */
export const buildersLeaders: Leader[] = [
  {
    name: 'Mr. Hari Babu',
    role: 'Managing Director, i5 Builders',
    text: 'With over 25 years of engineering experience and more than 200 projects to his credit, he leads the operations of i5 Builders with technical excellence and practical insight.',
    source: SOURCES.builders,
  },
  {
    name: 'Ms. Archana',
    role: 'Vice President, Financial & Digital',
    text: 'With over 10 years of experience in financial planning and digital integration, she oversees financial strategy and digital operations for i5 Builders.',
    source: SOURCES.builders,
  },
  {
    name: 'Ms. Indu',
    role: 'Vice President, Sales & Marketing',
    text: 'A seasoned entrepreneur with 15+ years of experience, she leads sales and marketing at i5 Builders.',
    source: SOURCES.builders,
  },
];

export const leadershipPhotos = [
  { src: H('/images/new-office-img-1.jpg'), alt: 'Guests welcomed at the i5 Housing & Properties new office' },
  { src: H('/images/central_office_4.jpg'), alt: 'Ribbon cutting at the i5 Housing & Properties central office opening' },
  { src: B('/assets/img/why.jpg'), alt: 'Visitors in hard hats at an i5 Builders construction site' },
];
