import { SOURCES } from './company';

export type Testimonial = { quote: string; name: string; place?: string; division: 'housing' | 'builders'; source: string };

/**
 * Quoted verbatim from the official websites. Names appear exactly as published there.
 * No surnames, photos or contact details are added.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      'Had a good experience from the initial site visit till the registration process. Seamless procedure for payment and documentation. Good area to invest for the future. Thanks to Mrs Ramadevi, Mrs Vidhya and Mr Promod for guiding throughout this investment.',
    name: 'Mr. Mohammed Sirajudeen',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote:
      'I personally feel i5 Housing and Properties LLP are giving very reasonable price while comparing with other promotors. They keep their promising and good service till registration. The sales executive Mr. Gokul is very genuine and very support and helpful for clients.',
    name: 'Mr. Pradeepa',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote:
      'I booked one plot from i5 Housing & Properties and paid Rs.2,00,000/- as advance. For some personal reasons I could not purchase the same. I conveyed the same and asked for refund. Mr. Udaykumar helped me to get my refund in full within two months.',
    name: 'Mr. Devavenkat',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote:
      'i5 group is one of the best quality service and customer satisfaction providers in Chennai. The team members provide excellent guidance for every process up to property registration. if you need quality legal documents properties immediately contact to i5 team.',
    name: 'Mrs. Kavi .S',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote:
      'I am happy to say I am customer of i5. Customer service before purchase of plot and after purchase of plots is good and price is also suitable to all kind of people from low budget to high budget.',
    name: 'Mr. Amar Nath',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote: 'Purchased property from i5 housing. Wilson Admin section coordinated well professionally for smooth registration. Overall Mr. Prabu ensured the process goes smoothly.',
    name: 'Mr. JM',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote:
      'Our dream home was delivered right on schedule, with no compromise in quality. The process was smooth, and every update was communicated with clarity. Kudos to the entire team.',
    name: 'Praveen',
    place: 'Porur',
    division: 'builders',
    source: SOURCES.builders,
  },
  {
    quote: 'The interiors were beautifully done and customized to our taste. i5 Builders made sure every element matched our vision while staying within budget. Highly recommended.',
    name: 'Shaylaja',
    place: 'Valasaravakkam',
    division: 'builders',
    source: SOURCES.builders,
  },
  {
    quote: 'Excellent work ethic, skilled team, and a very professional approach. I5 Builders doesn’t just build buildings—they build long-term trust.',
    name: 'Christopher',
    place: 'Perumbakkam',
    division: 'builders',
    source: SOURCES.builders,
  },
  {
    quote: 'They handled our renovation project with precision and care. From design suggestions to execution, the entire journey was hassle-free. Thank you, i5 Builders.',
    name: 'Md. Ismail',
    place: 'Saligramam',
    division: 'builders',
    source: SOURCES.builders,
  },
  {
    quote:
      'i5 Builders turned our vision into reality with utmost professionalism. From planning to handover, the team was transparent, prompt, and committed. Truly grateful for the experience.',
    name: 'Karthick',
    place: 'Chennai',
    division: 'builders',
    source: SOURCES.builders,
  },
  {
    quote:
      'We wanted a builder who understood local requirements and delivered on time—and i5 Builders exceeded expectations. The quality of construction and finishing was top-class.',
    name: 'Arivu',
    place: 'Redhills',
    division: 'builders',
    source: SOURCES.builders,
  },
  {
    quote: 'Their team’s dedication, especially in project coordination and approvals, was remarkable. I was impressed by their on-site execution and attention to detail.',
    name: 'Prasad',
    place: 'Iyappanthangal',
    division: 'builders',
    source: SOURCES.builders,
  },
];

/** Customer testimonial videos embedded on i5housing.com/testimonials. */
export const testimonialVideos: { id: string; title: string }[] = [
  { id: '5fuF5HGcrWw', title: 'OMR i5 City: happy customer testimonial' },
  { id: 'ZqchwCLaSFg', title: 'Customer testimonial: OMR i5 City' },
  { id: 'CS54qxJj5M0', title: 'Customer testimonial: OMR i5 City, Thiruporur' },
  { id: '6m0lj-i22ec', title: 'Customer testimonial: OMR i5 City, Thiruporur' },
  { id: 'ROt740X2g6A', title: 'Customer testimonial: i5 Housing and Properties' },
  { id: 'GKWxvypJFNY', title: 'Customer testimonial: i5 Housing and Properties' },
  { id: '0ppEYe43gaQ', title: 'Customer testimonial: i5 Housing and Properties' },
  { id: 'T8H9c_VOCtM', title: 'Customer testimonial: i5 Housing and Properties' },
  { id: '2c5sa7Bn_OQ', title: 'Customer testimonial: i5 Housing and Properties' },
  { id: 'Ay6Ip2MZ3hg', title: 'Customer testimonial: i5 Housing and Properties' },
  { id: 'n0WXvJwxXjQ', title: 'Welcome to the i5 Housing and Properties family' },
  { id: 'JwFOcb61gZs', title: 'Welcome to the i5 Housing and Properties family' },
];
