// Writes sitemap.xml and robots.txt into dist/ from the same data the site uses,
// and dist/investors/index.html: the app shell with the Investor Relations page's own
// title, description, canonical, Open Graph tags and structured data, so crawlers and
// link previews see the right page before any JavaScript runs.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { loadData } from './load-data.mjs';

const data = await loadData();
const base = (process.env.SITE_URL || data.company.site.url).replace(/\/$/, '');
const ir = data.investors;
const routes = [
  { path: '/', priority: '1.0' },
  { path: ir.irSeo.path, priority: '0.9' },
];
const today = new Date().toISOString().slice(0, 10);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${base}${r.path}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${r.priority}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync('dist/sitemap.xml', xml);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
console.log(`sitemap.xml (${routes.length} URLs) and robots.txt written for ${base}`);

// ── /investors/ ──
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const url = `${base}${ir.irSeo.path}`;
const image = `${base}${ir.irSeo.image}`;
const { contact, site } = data.company;
const office = contact.offices[0];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${url}#page`,
      url,
      name: ir.irSeo.title,
      description: ir.irSeo.description,
      inLanguage: 'en-IN',
      about: { '@id': `${base}/#org` },
      primaryImageOfPage: image,
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: site.name, item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'Investor Relations', item: url },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': `${base}/#org`,
      name: site.officialGroupName,
      alternateName: [ir.groupName, site.legalName],
      url: 'https://www.i5housing.com/',
      logo: site.logo,
      slogan: site.tagline,
      foundingDate: '2010',
      email: contact.email,
      telephone: '+91-9962167778',
      address: {
        '@type': 'PostalAddress',
        streetAddress: office.lines.slice(0, 2).join(', '),
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600116',
        addressCountry: 'IN',
      },
      contactPoint: [{ '@type': 'ContactPoint', contactType: 'investor relations', email: contact.email, telephone: '+91-9962167778', areaServed: 'Worldwide', availableLanguage: ['English', 'Tamil'] }],
      subOrganization: ir.verticals.map((v) => ({ '@type': 'Organization', name: v.name, url: v.href })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: ir.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

let html = readFileSync('dist/index.html', 'utf8');
const swap = (re, replacement, label) => {
  if (!re.test(html)) throw new Error(`postbuild: could not find ${label} in dist/index.html`);
  html = html.replace(re, replacement);
};
swap(/<title>[\s\S]*?<\/title>/, `<title>${esc(ir.irSeo.title)}</title>`, 'title');
swap(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${esc(ir.irSeo.description)}" />`, 'description');
swap(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, 'canonical');
swap(/<meta property="og:type" content="[^"]*" \/>/, '<meta property="og:type" content="website" />', 'og:type');
swap(/<meta property="og:site_name" content="[^"]*" \/>/, `<meta property="og:site_name" content="${esc(ir.groupName)}" />`, 'og:site_name');
swap(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(ir.irSeo.title)}" />`, 'og:title');
swap(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${esc(ir.irSeo.description)}" />`, 'og:description');
swap(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, 'og:url');
swap(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${image}" />`, 'og:image');
swap(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`, 'JSON-LD');
swap(
  /<noscript>[\s\S]*?<\/noscript>/,
  `<noscript>
      <p style="padding:24px;font-family:sans-serif">${esc(ir.groupName)} Investor Relations: i5 Housing &amp; Properties, i5 Builders and i5 Global City. For investor enquiries call 99621 67778 or email ${esc(contact.email)}.</p>
    </noscript>`,
  'noscript',
);
mkdirSync('dist/investors', { recursive: true });
writeFileSync('dist/investors/index.html', html);
console.log(`investors/index.html written (${url})`);

// ── Hostinger: Apache/LiteSpeed rules and the PHP enquiry endpoint ──
// .htaccess routes /api/investor-enquiry to PHP and falls back to the app for other paths.
// The PHP validates against the same options and limits the form uses, written here as JSON.
const q = data.enquiry;
const pick = (list, ...keys) => list.map((item) => Object.fromEntries(keys.map((k) => [k, item[k]])));
const options = {
  categories: pick(q.INVESTOR_CATEGORIES, 'value', 'label'),
  interests: pick(q.INTEREST_AREAS, 'value', 'label'),
  budgets: pick(q.BUDGETS, 'value', 'label'),
  dialCodes: pick(q.DIAL_CODES, 'code', 'label', 'min', 'max'),
  countries: pick(q.COUNTRIES, 'name'),
  messageMax: q.MESSAGE_MAX,
  minFillMs: q.MIN_FILL_MS,
};
mkdirSync('dist/api', { recursive: true });
writeFileSync('dist/api/enquiry-options.json', JSON.stringify(options));
copyFileSync('hostinger/api/investor-enquiry.php', 'dist/api/investor-enquiry.php');
copyFileSync('hostinger/.htaccess', 'dist/.htaccess');
console.log('Hostinger files written (.htaccess, api/investor-enquiry.php, api/enquiry-options.json)');
