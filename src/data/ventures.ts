import { divisions } from './divisions';

/** One logo tile in "The Group": every company under the i5 Group, each linking to its own website. */
export type Venture = {
  id: string;
  name: string;
  /** One line for the logo tile. */
  oneLine: string;
  /** Where the logo tile leads. */
  website: { href: string; label: string };
  /** Brand colour used on the tile. */
  hue: string;
  logo: string;
};

/** Sister companies outside the i5 real-estate divisions. Descriptions follow each company's own website. */
const sisterCompanies: Venture[] = [
  {
    id: 'probridge',
    name: 'Probridge',
    oneLine: 'Authorised channel partner for buying, selling and renting property, without brokerage.',
    website: { href: 'https://www.probridge.co.in/test/', label: 'probridge.co.in' },
    hue: '#c8901c',
    logo: '/media/logo-probridge.webp',
  },
  {
    id: 'sasa-digitals',
    name: 'SASA Digitals',
    oneLine: 'Websites, branding, social media and paid campaigns that grow brands.',
    website: { href: 'https://www.sasadigitals.com/', label: 'sasadigitals.com' },
    hue: '#1a7cf0',
    logo: '/media/logo-sasa-digitals.webp',
  },
  {
    id: 'sasa-party-hall',
    name: 'SASA Party Hall',
    oneLine: 'A luxury event venue and wedding hall for celebrations of every size.',
    website: { href: 'https://www.sasapartyhall.com/', label: 'sasapartyhall.com' },
    hue: '#d4246e',
    logo: '/media/logo-sasa-party-hall.webp',
  },
];

export const ventures: Venture[] = [
  ...divisions.map(({ id, name, oneLine, website, hue, logo }) => ({ id, name, oneLine, website, hue, logo })),
  ...sisterCompanies,
];
