'use strict';

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE: contractor-1b (Timnath Painting clean build)
// Replace every TODO with real client data before running build.js
// ─────────────────────────────────────────────────────────────────────────────

const CLIENT = {
  name:        'TODO: Business Name',
  phone:       'TODO: (XXX) XXX-XXXX',
  phoneTel:    'TODO: XXXXXXXXXX',         // digits only, no formatting
  email:       'TODO: contact@domain.com',
  address:     'TODO: 123 Main St',
  city:        'TODO: City',
  state:       'TODO: ST',
  zip:         'TODO: XXXXX',
  domain:      'TODO: https://www.domain.com',
  facebook:    'TODO: https://facebook.com/handle',
  instagram:   'TODO: https://instagram.com/handle',
  tagline:     'TODO: Short punchy tagline',
  description: 'TODO: 140-160 char meta description for the homepage.',
  placeId:     'TODO: Google Business Profile Place ID (ChIJ...)',
  cfProject:   'TODO: cloudflare-pages-project-name',
  siteId:      'TODO: kebab-case-site-id',
};

// ─── COLORS ──────────────────────────────────────────────────────────────────
// Used in CSS custom properties and meta theme-color
const COLORS = {
  primary:   'TODO: #XXXXXX',   // main brand color
  secondary: 'TODO: #XXXXXX',   // accent / CTA color
  dark:      'TODO: #XXXXXX',   // dark background
  light:     'TODO: #XXXXXX',   // light background
};

// ─── SERVICES ────────────────────────────────────────────────────────────────
// Each service gets its own page at /services/<slug>/
// img: filename in assets/images/
const SERVICES = [
  {
    label:   'TODO: Service 1',
    slug:    'TODO: service-1-slug',
    icon:    'fa-solid fa-TODO',
    img:     'TODO: service-1-image.jpg',
    tagline: 'TODO: One sentence that sells this service.',
  },
  // Add more services...
];

// ─── CITIES ──────────────────────────────────────────────────────────────────
// Each city gets its own page at /areas/<slug>/
const CITIES = [
  { label: 'TODO: City 1', slug: 'TODO: city-1-state' },
  // Add more cities...
];

// ─── SERVICE DATA ─────────────────────────────────────────────────────────────
// Full content for each service page.
// Keys must match the slugs defined in SERVICES above.
const SERVICE_DATA = {
  'TODO: service-1-slug': {
    title:           'TODO: Service 1 in [City]',
    metaTitle:       'TODO: Primary Keyword | Business Name | City, ST',
    metaDesc:        'TODO: 140-160 char description. Include primary keyword + CTA.',
    tagline:         'TODO: Hero sub-headline',
    heroTitle:       'TODO: H1 for the service page',
    intro:           `TODO: 2-3 paragraph introduction to this service.`,
    process:         `TODO: Describe the process step by step.`,
    whyUs:           `TODO: Why should they choose this business for this service?`,
    timeline:        `TODO: What does the timeline look like?`,
    relatedServices: [
      // { label: 'Service 2', slug: 'service-2-slug', desc: 'Short description.' },
    ],
    faq: [
      { q: 'TODO: Frequently asked question?', a: 'TODO: Answer.' },
    ],
  },
  // Add more service entries...
};

// ─── CITY DATA ────────────────────────────────────────────────────────────────
// Full content for each city/area page.
// Keys must match the slugs defined in CITIES above.
const CITY_DATA = {
  'TODO: city-1-state': {
    label:     'TODO: City 1',
    state:     'TODO: ST',
    metaTitle: 'TODO: Primary Keyword in [City] | Business Name',
    metaDesc:  'TODO: 140-160 char description.',
    heroTitle: 'TODO: H1 for the city page',
    intro:     `TODO: Introduce the city and why this business serves it.`,
    body:      `TODO: Additional content about the service area.`,
    services:  ['TODO: service-1-slug'],  // services available in this city
  },
  // Add more city entries...
};

// ─── REVIEWS ─────────────────────────────────────────────────────────────────
// Static fallback. Live data is loaded from data/reviews.json (fetched from Google).
// If data/reviews.json exists and has reviews, it takes precedence over this.
const REVIEWS = [
  {
    author:   'TODO: Reviewer Name',
    rating:   5,
    date:     'TODO: YYYY-MM-DD',
    text:     'TODO: Review text.',
  },
  // Add more reviews...
];

// ─── AGGREGATE RATING ────────────────────────────────────────────────────────
// Pull from Google Business Profile. Required for schema. Use real numbers.
const AGGREGATE_RATING = {
  ratingValue:  'TODO: 4.9',
  reviewCount:  'TODO: 100',
};

// ─── HOMEPAGE CONTENT ────────────────────────────────────────────────────────
const HOMEPAGE = {
  heroTitle:    'TODO: Homepage H1 — primary keyword + city',
  heroSubtitle: 'TODO: Hero sub-headline or tagline',
  heroCTA:      'TODO: Get a Free Quote',
  heroImg:      'TODO: hero-image.jpg',  // filename in assets/images/
  aboutTitle:   'TODO: About section heading',
  aboutBody:    `TODO: About section body copy. 2-3 paragraphs.`,
  aboutImg:     'TODO: about-image.jpg',
};

// ─── ABOUT PAGE ──────────────────────────────────────────────────────────────
const ABOUT = {
  metaTitle:  'TODO: About | Business Name | City, ST',
  metaDesc:   'TODO: 140-160 char description.',
  heroTitle:  'TODO: About page H1',
  body:       `TODO: Full about page body. Company story, team, credentials, etc.`,
  img:        'TODO: about-page-image.jpg',
};

// ─── CONTACT PAGE ────────────────────────────────────────────────────────────
const CONTACT = {
  metaTitle:  'TODO: Contact | Business Name | City, ST',
  metaDesc:   'TODO: 140-160 char description.',
  heroTitle:  'TODO: Contact page H1',
  hours:      [
    'Monday – Friday: 7am – 6pm',
    'Saturday: 8am – 4pm',
    'Sunday: Closed',
  ],
  mapsEmbed:  'TODO: Google Maps embed URL (from maps.google.com → Share → Embed)',
};

// ─────────────────────────────────────────────────────────────────────────────
// EXPORTS — build.js reads these
// ─────────────────────────────────────────────────────────────────────────────
module.exports = {
  CLIENT,
  COLORS,
  SERVICES,
  CITIES,
  SERVICE_DATA,
  CITY_DATA,
  REVIEWS,
  AGGREGATE_RATING,
  HOMEPAGE,
  ABOUT,
  CONTACT,
};
