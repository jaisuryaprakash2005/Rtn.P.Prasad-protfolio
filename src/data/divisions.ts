import { B, H, SOURCES, contact } from './company';

export type DivisionId = 'housing' | 'builders' | 'global-city';

export type Division = {
  id: DivisionId;
  name: string;
  short: string;
  tagline: string;
  /** Official description. */
  summary: string;
  /** One line for the logo tiles. */
  oneLine: string;
  /** Where the logo tile leads. */
  website: { href: string; label: string };
  /** Brand colour used on the tile. */
  hue: string;
  services: { title: string; text: string }[];
  facts: string[];
  image: { src: string; alt: string };
  gallery: { src: string; alt: string }[];
  logo: string;
  links: { label: string; href: string }[];
  contact?: { phones: { label: string; href: string }[]; email: string; whatsapp: string };
  accent: string;
  source: string;
};

export const divisions: Division[] = [
  {
    id: 'housing',
    name: 'i5 Housing & Properties',
    short: 'Housing & Properties',
    tagline: 'Rooted in Trust, Growing with You',
    summary:
      'Plots, villas, apartments, farmland and commercial land across Chennai and Tamil Nadu, with DTCP / CMDA and RERA-approved layouts and guidance from site visit to registration.',
    oneLine: 'Approved plots, villas, apartments and farmland across Chennai and Tamil Nadu.',
    website: { href: 'https://www.i5housing.com/', label: 'i5housing.com' },
    hue: '#b68b78',
    services: [
      { title: 'Residential plots', text: 'Gated, approved layouts from West Tambaram to ECR, OMR, Oragadam and Maduranthakam.' },
      { title: 'Villas', text: 'Villa communities in Nellikuppam, Thiruporur and Guduvanchery.' },
      { title: 'Apartments', text: 'Ready apartments such as Spyka Bliss in Guduvanchery.' },
      { title: 'Farm lands', text: 'Gated farmland such as Tamara Farms near Chengalpattu.' },
      { title: 'Commercial land', text: 'CMDA-approved commercial plots at CK Madhavan Nagar, Madhavaram.' },
      { title: 'NRI guidance', text: 'Support for NRI buyers, from legal vetting to loan syndication.' },
    ],
    facts: ['Established 2010', 'Incorporated 2015', 'Corporate office in Valasaravakkam'],
    image: { src: H('/images/plots/i5-aurowin/gallery5.webp'), alt: 'Palm-lined blacktop road at i5 Aurowin Enclave, ECR' },
    gallery: [
      { src: H('/images/plots/sai-garden/gallery4.avif'), alt: 'Internal road at i5 Sai Garden, Koovathur' },
      { src: H('/images/plots/madhavan-nagar/gallery3.webp'), alt: 'Blacktop road at CK Madhavan Nagar, Madhavaram' },
    ],
    logo: '/media/logo-i5-housing.webp',
    links: [
      { label: 'i5housing.com', href: 'https://www.i5housing.com/' },
      { label: 'NRI guidelines', href: 'https://www.i5housing.com/nri' },
    ],
    contact: { phones: contact.phones, email: contact.email, whatsapp: contact.whatsapp.number },
    accent: 'amber',
    source: SOURCES.about,
  },
  {
    id: 'builders',
    name: 'i5 Builders',
    short: 'Builders',
    tagline: 'Your Dream, Our Blueprint',
    summary:
      'A construction company and a strategic extension of i5 Housing & Properties, building homes, villas and commercial spaces with a 10-year structural guarantee.',
    oneLine: 'Homes, villas and commercial spaces, built with a 10-year structural guarantee.',
    website: { href: 'https://i5builders.in/', label: 'i5builders.in' },
    hue: '#2aa9df',
    services: [
      { title: 'Residential construction', text: 'Individual houses, villas and bungalows built with quality, comfort and care.' },
      { title: 'Commercial construction', text: 'Office spaces and retail complexes that are functional and scalable.' },
      { title: 'Renovation & remodeling', text: 'Home upgrades and workspace transformations.' },
      { title: 'Architectural designs', text: 'Regulation-compliant designs balancing form, function and aesthetics.' },
      { title: 'Modern interiors', text: 'Contemporary, ergonomic interiors tailored for comfort.' },
      { title: '2D / 3D planning', text: 'Detailed floor plans and 3D designs before construction begins.' },
      { title: 'Consultation', text: 'Advice on construction planning, budgeting, materials and approvals.' },
    ],
    facts: ['25+ projects completed in 5 years', '10-year structural guarantee', 'Government-certified quality materials'],
    image: { src: B('/assets/img/gallery6.jpg'), alt: 'A multi-storey i5 Builders project under construction' },
    gallery: [
      { src: B('/assets/img/g3.jpg'), alt: 'Foundation reinforcement at an i5 Builders project' },
      { src: B('/assets/img/gallery1.jpg'), alt: 'An i5 Builders residential building under construction' },
      { src: B('/assets/img/g5.jpg'), alt: 'i5 Builders crew at work on site' },
    ],
    logo: '/media/logo-i5-builders.webp',
    links: [{ label: 'i5builders.in', href: 'https://i5builders.in/' }],
    contact: {
      phones: [
        { label: '99621 67778', href: 'tel:+919962167778' },
      ],
      email: 'director@i5builders.in',
      whatsapp: '919962167778',
    },
    accent: 'gold',
    source: SOURCES.builders,
  },
  {
    id: 'global-city',
    name: 'i5 Global City',
    short: 'Global City',
    tagline: 'The flagship plotted development',
    summary:
      'A gated plotted community in Keelvalam Village, Maduranthakam Taluk, with plots from 444 to 5,180 sq. ft., avenue trees and a grand entrance arch, close to the GST Road (NH-32) corridor.',
    oneLine: 'The flagship gated plotted community at Maduranthakam, off GST Road.',
    website: { href: 'https://i5housing.com/plots-in-maduranthakam-chengalpattu/i5-global-city', label: 'i5housing.com · Global City' },
    hue: '#8cc63f',
    services: [
      { title: 'Plot sizes', text: '444 to 5,180 sq. ft., for first homes and long-term holdings.' },
      { title: 'Roads', text: '40 ft, 33 ft and 30 ft blacktop roads.' },
      { title: 'Security', text: 'Gated, fully fenced layout with compound wall.' },
      { title: 'Utilities', text: 'Water connection and street lighting.' },
      { title: 'Approvals', text: 'DTCP / RERA approved, as stated on the project page.' },
      { title: 'Phase 1', text: 'i5 Global City Phase 1 at Maduranthakam – Thimmapuram announced in 2026.' },
    ],
    facts: ['Keelvalam Village, Maduranthakam', '444 – 5,180 sq. ft. plots', 'Gated & fully fenced'],
    image: { src: H('/images/plots/i5-global-city/gallery1.webp'), alt: 'The i5 Global City entrance arch, Maduranthakam' },
    gallery: [
      { src: H('/images/plots/i5-global-city/gallery2.webp'), alt: 'Blacktop approach road at i5 Global City' },
      { src: H('/images/plots/i5-global-city/gallery3.webp'), alt: 'Visitors arriving at i5 Global City' },
      { src: H('/images/plots/i5-global-city/gallery4.webp'), alt: 'Fenced plots and road at i5 Global City' },
    ],
    logo: H('/images/plots/i5-global-city/logo.svg'),
    links: [
      { label: 'Official project page', href: 'https://i5housing.com/plots-in-maduranthakam-chengalpattu/i5-global-city' },
      { label: 'Brochure (PDF)', href: 'https://i5housing.com/images/brochure/i5global-city-brochure.pdf' },
    ],
    accent: 'champagne',
    source: 'https://i5housing.com/plots-in-maduranthakam-chengalpattu/i5-global-city',
  },
];

export const divisionById = (id: DivisionId) => divisions.find((d) => d.id === id)!;
