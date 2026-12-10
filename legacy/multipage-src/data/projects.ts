import { H, OFFICIAL } from './company';

export type ProjectStatus = 'ongoing' | 'completed' | 'upcoming';
export type ProjectCategory = 'Plots' | 'Villas' | 'Apartments' | 'Farm Lands' | 'Commercial';

export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  location: string;
  division: 'housing' | 'global-city';
  flagship?: boolean;
  /** Official overview text (quoted or lightly condensed from the project page). */
  overview?: string;
  /** Only facts that agree across official pages. Conflicting figures are left out (report C7). */
  highlights?: { label: string; value: string }[];
  amenities?: string[];
  image?: string;
  logo?: string;
  gallery?: string[];
  brochure?: string;
  map?: { lat: number; lng: number; label: string };
  officialUrl?: string;
};

const P = (path: string) => H(`/images/plots/${path}`);

export const projects: Project[] = [
  // ───────────────────────── Ongoing (i5housing.com home page, "Ongoing Projects") ─────────────────────────
  {
    slug: 'i5-global-city',
    name: 'i5 Global City',
    status: 'ongoing', // report C4: also listed under Completed on the completed-projects page
    categories: ['Plots'],
    location: 'Keelvalam, Maduranthakam, Chengalpattu',
    division: 'global-city',
    flagship: true,
    overview:
      'i5 Global City, located in Keelvalam Village, Maduranthakam Taluk, offers diverse plot sizes from 444 to 5,180 sq. ft. Prioritising security, it is a gated community with avenue trees and a grand entrance arch.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Community', value: 'Gated layout with security features' },
      { label: 'Roads', value: '40 ft / 33 ft / 30 ft blacktop' },
      { label: 'Plot sizes', value: '444 – 5,180 sq. ft.' },
    ],
    amenities: ['Water', 'Street lighting', 'Compound wall', 'Blacktop roads', 'Water connection', 'Fully fenced'],
    image: P('i5-global-city/gallery1.webp'),
    logo: P('i5-global-city/logo.svg'),
    gallery: [P('i5-global-city/gallery2.webp'), P('i5-global-city/gallery3.webp'), P('i5-global-city/gallery4.webp')],
    brochure: OFFICIAL('/images/brochure/i5global-city-brochure.pdf'),
    map: { lat: 12.4223039, lng: 79.7769494, label: 'i5 Global City Phase 1' },
    officialUrl: 'https://www.i5housing.com/plots-in-maduranthakam-chengalpattu/i5-global-city',
  },
  {
    slug: 'i5-aurowin-enclave',
    name: 'i5 Aurowin Enclave',
    status: 'ongoing',
    categories: ['Plots'],
    location: 'Anumandai, Marakkanam, ECR',
    division: 'housing',
    overview:
      'A premium on-road ECR plotted development at Anumandai, near Pondicherry, positioned along the four-lane corridor connecting Mahabalipuram to Pondicherry.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Community', value: 'Gated layout with security features' },
      { label: 'Roads', value: 'Blacktop roads' },
    ],
    amenities: ['Ready to construct', 'Solar street lighting', 'Compound wall', 'Blacktop roads', 'Potable ground water', 'Grand entry arch', '24/7 security'],
    image: P('i5-aurowin/gallery5.webp'),
    logo: P('i5-aurowin/logo.jpg'),
    gallery: [P('i5-aurowin/gallery1.webp'), P('i5-aurowin/gallery2.webp'), P('i5-aurowin/gallery3.webp'), P('i5-aurowin/gallery4.webp')],
    brochure: OFFICIAL('/images/brochure/i5aurowin-brochure.pdf'),
    map: { lat: 12.1240579, lng: 79.9132643, label: 'Aurowin Enclave' },
    officialUrl: 'https://www.i5housing.com/plots-in-markkanam-ecr/i5-aurowin',
  },
  {
    slug: 'i5-sai-garden',
    name: 'i5 Sai Garden',
    status: 'ongoing',
    categories: ['Plots'],
    location: 'Koovathur, ECR',
    division: 'housing',
    overview:
      'A DTCP / RERA approved residential plotted development in Koovathur along the East Coast Road, with plots from 420 to 2,400 sq. ft. for first-time land buyers, families and long-term buyers.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Community', value: 'Gated layout with security features' },
      { label: 'Plot sizes', value: '420 – 2,400 sq. ft.' },
    ],
    amenities: ['Ready to construct', 'Compound wall', 'Blacktop roads', 'Potable ground water'],
    image: P('sai-garden/gallery4.avif'),
    logo: P('sai-garden/logo.jpg'),
    gallery: [P('sai-garden/gallery1.avif'), P('sai-garden/gallery2.avif'), P('sai-garden/gallery3.avif'), P('sai-garden/gallery7.avif')],
    brochure: OFFICIAL('/images/brochure/i5saigarden-brochure.pdf'),
    map: { lat: 12.4468779, lng: 80.0709323, label: 'Sai Gardens' },
    officialUrl: 'https://www.i5housing.com/plots-in-koovathur-ecr/i5-sai-garden',
  },
  {
    slug: 'vel-nagar',
    name: 'i5 Vel Nagar',
    status: 'ongoing',
    categories: ['Plots'],
    location: 'Oragadam, Sriperumbudur',
    division: 'housing',
    overview:
      'A DTCP-approved residential plotted development in the Oragadam industrial corridor, spread across 56 acres, with plots from 456 to 2,888 sq. ft.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Total area', value: '56 acres' },
      { label: 'Plot sizes', value: '456 – 2,888 sq. ft.' },
    ],
    amenities: ['Well-planned wide roads', 'Well-proportioned plots'],
    image: P('vel-nagar/project-overview.jpg'),
    logo: P('vel-nagar/logo.jpg'),
    brochure: OFFICIAL('/images/brochure/vel-brochure.pdf'),
    officialUrl: 'https://www.i5housing.com/plots-in-oragdam-sriperumbudur/vel-nagar',
  },
  {
    slug: 'i5-palace-city',
    name: 'i5 Palace City',
    status: 'ongoing',
    categories: ['Plots', 'Villas'],
    location: 'Nellikuppam – Keezhur, near Guduvanchery',
    division: 'housing',
    overview:
      'A 92-acre township at Nellikuppam – Keezhur, minutes from Guduvanchery, with open spaces and planned plots and villas.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Township', value: '92 acres' },
      { label: 'Roads', value: '40 ft and 30 ft blacktop' },
      { label: 'Legal', value: 'Clear title with document support' },
    ],
    amenities: ['24/7 water supply', 'Street lighting', 'Compound wall', 'Internal roads'],
    image: H('/images/villas/i5-palace/project-overview.webp'),
    logo: H('/images/villas/i5-palace/logo.jpg'),
    brochure: OFFICIAL('/images/brochure/i5-palace-city-brochure.pdf'),
    map: { lat: 12.7483116, lng: 80.1161456, label: 'The Palace' },
    officialUrl: 'https://www.i5housing.com/plots-in-nellikuppam-chengalpattu/i5-palace',
  },
  {
    slug: 'i5-wonder-city',
    name: 'i5 Wonder City',
    status: 'ongoing',
    categories: ['Plots', 'Villas'],
    location: 'Illalur, Thiruporur',
    division: 'housing',
    overview: 'DTCP & RERA approved villa plots about 500 metres from Wonderla, with connectivity to ECR and OMR.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Roads', value: '30 ft blacktop' },
      { label: 'Legal', value: 'Clear title with document support' },
    ],
    amenities: ['24/7 water supply', 'Street lighting', 'Compound wall', 'Internal roads'],
    image: P('wonder-city/project-overview.jpg'),
    logo: P('wonder-city/logo.svg'),
    brochure: OFFICIAL('/images/brochure/i5-wonder-brochure.pdf'),
    map: { lat: 12.7442592, lng: 80.1630864, label: 'i5 Wonder City' },
    officialUrl: 'https://www.i5housing.com/plots-in-thiruporur-chengalpattu/wonder-city',
  },
  {
    slug: 'ck-madhavan-nagar',
    name: 'CK Madhavan Nagar',
    status: 'ongoing',
    categories: ['Plots', 'Commercial'],
    location: 'Madhavaram, Chennai',
    division: 'housing',
    overview:
      'A CMDA-approved plotted development across 15 acres (about 4,00,000 sq. ft.) with 285 plots that blends residential living with commercial uses such as sheds, warehouses and storage, near Madhavaram Metro and the MMBT bus terminus.',
    highlights: [
      { label: 'Approval', value: 'CMDA / RERA approved' },
      { label: 'Area', value: '15 acres · 285 plots' },
      { label: 'Roads', value: '40 ft and 30 ft blacktop' },
    ],
    amenities: ['Gated layout', 'Near warehouses and small-scale industries'],
    image: P('madhavan-nagar/gallery1.webp'),
    logo: P('madhavan-nagar/logo.jpg'),
    gallery: [P('madhavan-nagar/gallery2.webp'), P('madhavan-nagar/gallery3.webp'), P('madhavan-nagar/gallery4.webp')],
    brochure: OFFICIAL('/images/brochure/madhavan-nagar-brochure.pdf'),
    map: { lat: 13.1729273, lng: 80.2413126, label: 'i5 Madhavan Nagar' },
    officialUrl: 'https://www.i5housing.com/plots-in-madhavaram-chennai/madhavan-nagar',
  },
  {
    slug: 'i5-sri-sai-city',
    name: 'i5 Sri Sai City',
    status: 'ongoing',
    categories: ['Plots'],
    location: 'West Tambaram, Chennai',
    division: 'housing',
    overview: 'A residential plotted development in West Tambaram, Greater Chennai.',
    highlights: [
      { label: 'Approval', value: 'CMDA / RERA approved' },
      { label: 'Roads', value: '40 ft and 23 ft blacktop' },
      { label: 'Legal', value: 'Clear title with document support' },
    ],
    amenities: ['24/7 water supply', 'Street lighting', 'Gated community', 'Compound wall', 'Internal roads'],
    image: P('i5-sri-sai-city/project-overview.webp'),
    logo: P('i5-sri-sai-city/logo.svg'),
    brochure: OFFICIAL('/images/brochure/sai-city-brochure.pdf'),
    officialUrl: 'https://www.i5housing.com/plots-in-west-tambaram-chennai/i5-sri-sai-city',
  },
  {
    slug: 'somas-garden',
    name: 'Somas Garden',
    status: 'ongoing',
    categories: ['Plots'],
    location: 'Vandalur, Chennai',
    division: 'housing',
    overview: 'A housing plots project located between two arterial highways of Chennai: GST Road (NH-45) and OMR.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Legal', value: 'Clear title with document support' },
    ],
    image: P('somas-garden/project-overview.jpg'),
    logo: P('somas-garden/logo.svg'),
    brochure: OFFICIAL('/images/brochure/somas-garden-brochure.pdf'),
    map: { lat: 12.800606, lng: 80.1193317, label: 'Somas Garden' },
    officialUrl: 'https://www.i5housing.com/plots-in-vandalur-chennai/somas-garden',
  },
  {
    slug: 'happy-i5-town',
    name: 'Happy i5 Town',
    status: 'ongoing',
    categories: ['Plots'],
    location: 'Mahindra World City, Chennai',
    division: 'housing',
    overview: 'A gated plotted layout near Mahindra World City.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Community', value: 'Gated layout with security features' },
      { label: 'Roads', value: '20 ft blacktop' },
    ],
    image: P('happy-i5-town/project-overview.jpg'),
    logo: P('happy-i5-town/logo.svg'),
    brochure: OFFICIAL('/images/brochure/happy-i5-town-brochure.pdf'),
    officialUrl: 'https://www.i5housing.com/plots-in-mahindra-world-city-chennai/happy-i5-town',
  },
  {
    slug: 'omr-i5-city',
    name: 'OMR i5 City',
    status: 'ongoing',
    categories: ['Plots'],
    location: 'OMR – Thiruporur',
    division: 'housing',
    overview: 'Residential plots close to educational institutions, grocery stores and healthcare centres.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Roads', value: '40 ft and 23 ft blacktop' },
    ],
    amenities: ['Near state highway', 'Entrance arch', 'Potable water', 'Ready for immediate construction'],
    image: P('omr-i5-city/project-overview.jpg'),
    logo: P('omr-i5-city/logo.svg'),
    brochure: OFFICIAL('/images/brochure/omr-i5-brochure.pdf'),
    map: { lat: 12.695379, lng: 80.1407911, label: 'OMR i5 City' },
    officialUrl: 'https://www.i5housing.com/plots-in-omr-chennai/omr-i5-city',
  },
  {
    slug: 'shanthi-park',
    name: 'Shanthi Park',
    status: 'ongoing',
    categories: ['Plots'],
    location: 'Kalavakkam, Kelambakkam',
    division: 'housing',
    overview: 'Villa plots at Kalavakkam, close to SSN College of Engineering and surrounded by residential projects and educational institutions.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Roads', value: '23 ft blacktop' },
    ],
    amenities: ['Park', 'Blacktop roads', 'Water', 'Street lights'],
    image: P('shanthi-park/project-overview.jpg'),
    logo: P('shanthi-park/logo.svg'),
    brochure: OFFICIAL('/images/brochure/shanthi-park-brochure.pdf'),
    map: { lat: 12.7368244, lng: 80.1964157, label: 'Shanthi Park' },
    officialUrl: 'https://www.i5housing.com/plots-in-kelambakkam-chengalpattu/shanthi-park-plots',
  },
  {
    slug: 'spyka-bliss',
    name: 'Spyka Bliss',
    status: 'ongoing',
    categories: ['Apartments'],
    location: 'Perumattunallur, Guduvancheri',
    division: 'housing',
    overview:
      'Lakeside apartments on Perumattunallur Main Road, Guduvancheri, about 4.5 km from GST Road and 1.5 km from the 200 ft Nellikuppam Road. Listed as ready to move, launched March 2024.',
    highlights: [
      { label: 'Configuration', value: '1, 2 & 3 BHK' },
      { label: 'Units', value: '192 units · 5 blocks' },
      { label: 'Floors', value: 'Stilt + 4' },
      { label: 'Status', value: 'Ready to move' },
    ],
    amenities: ['33 ft road', 'Compound wall', '3-phase EB', 'Lift', 'Inverter provision', 'Water sump'],
    image: H('/images/apartments/spyka/project-overview.jpg'),
    logo: H('/images/apartments/spyka/logo.jpg'),
    brochure: OFFICIAL('/images/brochure/spyka-bliss-brochure.pdf'),
    map: { lat: 12.813921, lng: 80.090414, label: 'Spyka Bliss' },
    officialUrl: 'https://www.i5housing.com/apartments-in-guduvancheri-chennai/spyka-bliss',
  },
  {
    slug: 'gokul-avenue',
    name: 'Gokul Avenue',
    status: 'ongoing',
    categories: ['Villas'],
    location: 'Thiruporur, Chengalpattu',
    division: 'housing',
    overview: 'Phase 2 villa community in Thiruporur, on Old Mahabalipuram Road between Kelambakkam and the Alathur industrial estate.',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Units', value: '12 villas' },
    ],
    amenities: ['24/7 water supply', 'Street lighting', 'Compound wall', 'Blacktop road', 'Children’s play area'],
    image: H('/images/villas/gokul-avenue/project-overview.jpg'),
    logo: H('/images/villas/gokul-avenue/logo.svg'),
    brochure: OFFICIAL('/images/brochure/gokul-avenue.pdf'),
    map: { lat: 12.783575, lng: 80.222168, label: 'Gokul Avenue' },
    officialUrl: 'https://www.i5housing.com/villas-in-thiruporur-chengalpattu/gokul-avenue',
  },
  {
    slug: 'tamara-farms',
    name: 'Tamara Farms',
    status: 'ongoing',
    categories: ['Farm Lands'],
    location: 'Mamandur, Chengalpattu',
    division: 'housing',
    overview:
      'A gated farmland project with clearly demarcated plots for weekend homes, retirement living and long-term land holding, near Chengalpattu and Madurantakam.',
    highlights: [
      { label: 'Approval', value: 'DTCP approved' },
      { label: 'Plots', value: 'From 20 cents' },
      { label: 'Project area', value: '6 acres' },
      { label: 'Roads', value: '24 ft internal roads' },
    ],
    image: H('/images/farm-lands/tamara-farms/project-overview-home.jpg'),
    logo: H('/images/farm-lands/tamara-farms/logo.svg'),
    officialUrl: 'https://www.i5housing.com/farm-lands-in-mamandur-chengalpattu/tamara-farms',
  },

  // ───────────────────────── Upcoming (confirmed on the official YouTube channel) ─────────────────────────
  {
    slug: 'i5-global-city-phase-1',
    name: 'i5 Global City Phase 1',
    status: 'upcoming',
    categories: ['Plots'],
    location: 'Maduranthakam – Thimmapuram',
    division: 'global-city',
    overview: 'Announced as “Soon Launch” on the official i5 Housing & Properties YouTube channel in July 2026: a DTCP-approved plotted development at Maduranthakam – Thimmapuram.',
    image: P('i5-global-city/gallery3.webp'),
    logo: P('i5-global-city/logo.svg'),
    officialUrl: 'https://www.youtube.com/watch?v=Hd-LQC-f888',
  },

  // ───────────────────────── Completed (i5housing.com/completed-projects) ─────────────────────────
  {
    slug: 'i5-global-city-jmr-nagar',
    name: 'i5 Global City – JMR Nagar',
    status: 'completed',
    categories: ['Plots'],
    location: 'Mangalam (Nelvai), Chengalpattu',
    division: 'global-city',
    highlights: [
      { label: 'Approval', value: 'DTCP / RERA approved' },
      { label: 'Roads', value: '30 ft blacktop' },
      { label: 'Plot sizes', value: '1,500 – 3,000 sq. ft.' },
    ],
    image: P('i5-global-city-jmr-nagar/project-overview.jpg'),
    logo: P('i5-global-city-jmr-nagar/logo.svg'),
    map: { lat: 12.604062, lng: 79.851836, label: 'JMR Nagar' },
    officialUrl: 'https://www.i5housing.com/plots-in-mangalam-chengalpattu/i5-global-city-jmr-nagar',
  },
  {
    slug: 'i5-cynosure',
    name: 'i5 Cynosure',
    status: 'completed',
    categories: ['Plots'],
    location: 'West Tambaram, Chennai',
    division: 'housing',
    highlights: [
      { label: 'Approval', value: 'DTCP approved' },
      { label: 'Roads', value: '40 ft and 23 ft blacktop' },
      { label: 'Plot sizes', value: '800 – 2,400 sq. ft.' },
    ],
    amenities: ['24/7 water supply', 'Street lighting', 'Gated community', 'Compound wall', 'Internal roads'],
    image: P('i5-cynosure/project-overview.jpg'),
    logo: P('i5-cynosure/logo.svg'),
    brochure: OFFICIAL('/images/brochure/cynosure-brochure.pdf'),
    map: { lat: 12.945126, lng: 80.003208, label: 'i5 Cynosure' },
    officialUrl: 'https://www.i5housing.com/plots-in-west-tambaram-chennai/i5-cynosure',
  },
  {
    slug: 'the-enclave',
    name: 'The Enclave',
    status: 'completed',
    categories: ['Plots'],
    location: 'Nellikuppam Main Road, Guduvancheri',
    division: 'housing',
    overview: 'DTCP-approved villa plots in a gated layout on Nellikuppam Main Road, connecting Guduvanchery and Thiruporur.',
    highlights: [
      { label: 'Approval', value: 'DTCP approved' },
      { label: 'Roads', value: '50 ft blacktop' },
      { label: 'Plot sizes', value: '800 – 2,400 sq. ft.' },
    ],
    amenities: ['24/7 water supply', 'Street lighting', 'Gated community', 'Compound wall', 'Internal roads'],
    image: P('the-enclave/project-overview.jpg'),
    logo: P('the-enclave/logo.svg'),
    brochure: OFFICIAL('/images/brochure/enclave-brochure.pdf'),
    map: { lat: 12.7403568, lng: 80.1078874, label: 'The Enclave' },
    officialUrl: 'https://i5housing.com/plots-in-guduvancheri-chennai/the-enclave',
  },
];

/** Listed by name on i5housing.com/completed-projects. No detail page exists for these. */
export const completedArchive: { name: string; location?: string }[] = [
  { name: 'Villa Green', location: 'West Tambaram, Chennai' },
  { name: 'Jayam Avenue', location: 'Vandalur, Kolapakkam' },
  { name: 'Shree Chaitanya', location: 'Kovalam – ECR' },
  { name: 'Hifi Enclave', location: 'Iyyappanthangal' },
  { name: 'Crescent', location: 'Oragadam, Chennai' },
  { name: 'Panorama Park', location: 'Thaiyur – OMR' },
  { name: 'Cyril Castle', location: 'Padappai' },
  { name: 'Victory Rising', location: 'Kelambakkam' },
  { name: 'Green Garden', location: 'Tambaram' },
  { name: 'Skanda', location: 'Thoraipakkam' },
  { name: 'Akshya & Lakshya Apartment', location: 'Noombal' },
  { name: 'Galaxy', location: 'Thoraipakkam' },
  { name: 'Sai Mangal Avenue', location: 'Kelambakkam' },
  { name: 'i5 Palm Enclave', location: 'Thaiyur – OMR' },
  { name: 'Mithra', location: 'Kolathur, Chennai' },
  { name: 'Abinaya', location: 'Pallikaranai, Chennai' },
  { name: 'Water Front' },
  { name: 'Alpha Green' },
  { name: 'Ivory State' },
  { name: 'Millennium Square' },
  { name: 'Mountain View' },
  { name: 'Ster Breeze' },
  { name: 'Crystal Dreams' },
];

export const completedPhotos = Array.from({ length: 27 }, (_, i) => i + 1)
  .filter((n) => n !== 8)
  .map((n) => H(`/images/completed-project-slider${n}.webp`));

export const categories: ProjectCategory[] = ['Plots', 'Villas', 'Apartments', 'Farm Lands', 'Commercial'];
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
