import { SOURCES } from './company';

export type Testimonial = { quote: string; name: string; place?: string; division: 'housing' | 'builders'; source: string };

/**
 * Quoted verbatim from the official websites. Names appear exactly as published there.
 * No surnames, photos or contact details are added.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      'I had a good experience from the initial site visit to the registration. The payment and documentation process was seamless, and it is a good area to invest in for the future. Thanks to Mrs. Ramadevi, Mrs. Vidhya and Mr. Promod for guiding me throughout this investment.',
    name: 'Mr. Mohammed Sirajudeen',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote:
      'I personally feel i5 Housing & Properties LLP offers very reasonable prices compared with other promoters. They keep their promises and give good service right up to registration. The sales executive, Mr. Gokul, is very genuine, supportive and helpful to clients.',
    name: 'Mr. Pradeepa',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote:
      'I booked a plot with i5 Housing & Properties and paid ₹2,00,000 as an advance. For personal reasons I could not go ahead with the purchase, so I informed them and asked for a refund. Mr. Udaykumar helped me get my refund in full within two months.',
    name: 'Mr. Devavenkat',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote:
      'The i5 Group is one of the best providers of quality service and customer satisfaction in Chennai. The team gives excellent guidance at every step up to property registration. If you need a property with clear legal documents, contact the i5 team right away.',
    name: 'Mrs. Kavi S.',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote:
      'I am happy to say I am a customer of i5. Their customer service is good both before and after the purchase of a plot, and the prices suit all kinds of buyers, from low budget to high budget.',
    name: 'Mr. Amar Nath',
    division: 'housing',
    source: SOURCES.home,
  },
  {
    quote: 'I purchased a property from i5 Housing. Wilson from the admin section coordinated professionally for a smooth registration, and Mr. Prabu made sure the whole process went smoothly.',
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
    quote: 'Excellent work ethic, skilled team, and a very professional approach. i5 Builders doesn’t just build buildings—they build long-term trust.',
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
    place: 'Iyyappanthangal',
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
