# TEMPLATE-NOTES: Idvero — Insurance Company HTML Template

**Template ID:** idvero-1
**Stack:** Bootstrap 3 + jQuery + Owl Carousel + WOW.js + Isotope + Fancybox + Google Maps
**Niche:** Insurance company / professional services
**Imported:** 2026-05-11
**Imported by:** Tyler Norris

---

## File Structure

```
idvero-1/
├── _partials/
│   ├── header.html       ← preloader + main header + sticky header
│   └── footer.html       ← full footer with newsletter, links, contact info
├── build.js              ← assembles dist/ from partials + pages
├── dist/                 ← built output (do NOT edit directly)
├── css/
│   ├── style.css         ← primary custom stylesheet
│   ├── responsive.css    ← responsive/mobile overrides
│   ├── bootstrap.css     ← Bootstrap 3
│   ├── animate.css       ← WOW.js animation library
│   ├── flaticon.css      ← Flaticon icon font definitions
│   ├── font-awesome-all.css ← FontAwesome 5
│   ├── jquery-ui.css     ← jQuery UI styles
│   ├── jquery.fancybox.min.css ← Lightbox styles
│   └── owl.css           ← Owl Carousel styles
├── js/
│   ├── script.js         ← main init script (carousels, counters, map, etc.)
│   ├── jquery.js         ← jQuery
│   ├── bootstrap.min.js  ← Bootstrap 3 JS
│   ├── popper.min.js     ← Popper (tooltip/dropdown utility)
│   ├── owl.js            ← Owl Carousel
│   ├── wow.js            ← WOW.js scroll animations
│   ├── isotope.js        ← Filterable/masonry grid
│   ├── appear.js         ← Element visibility detection (counter triggers)
│   ├── jquery-ui.js      ← jQuery UI
│   ├── jquery.fancybox.js ← Lightbox/video popup
│   ├── SmoothScroll.js   ← Smooth scroll behavior
│   ├── validation.js     ← Form validation
│   ├── gmaps.js          ← Google Maps init helper
│   └── map-helper.js     ← Custom map configuration
├── images/
│   ├── logo.png          ← Header logo (replace for client)
│   ├── small-logo.png    ← Sticky header logo (replace for client)
│   ├── footer-logo.png   ← Footer logo (replace for client)
│   ├── favicon.ico       ← Favicon (replace for client)
│   ├── background/       ← Section BG images (hero slides, page title, mission, video)
│   ├── brand/            ← Partner/client brand logos
│   ├── icons/            ← Service and feature icons
│   ├── main-slider/      ← Hero slider images
│   └── resource/         ← Team, about, content images
└── fonts/
    ├── Flaticon.*        ← Custom insurance/business icon font
    ├── fa-brands-*       ← FontAwesome brands
    ├── fa-regular-*      ← FontAwesome regular
    ├── fa-solid-*        ← FontAwesome solid
    ├── glyphicons-*      ← Bootstrap 3 Glyphicons (legacy)
    └── revicons*         ← Revolution Slider icon font (not actively used)
```

---

## Pages

| File | Purpose | Special JS |
|------|---------|-----------|
| `index.html` | Homepage v1 — hero slider, services, quote calculator, stats, testimonials, Google Map | Owl, WOW, Google Maps, Appear (counters) |
| `index-2.html` | Homepage v2 — alternate header style (condensed top bar) | Owl, WOW |
| `about.html` | About Us — team grid, mission section, partner logos | WOW, Owl |
| `benefits.html` | Our Benefits — icon feature grid, stats bar | WOW, Appear |
| `service-one.html` | Services listing v1 — card grid layout | WOW |
| `service-two.html` | Services listing v2 — list layout with sidebar | WOW |
| `personal-insurance.html` | Personal Insurance service detail | WOW |
| `business-insurance.html` | Business Insurance service detail | WOW |
| `car-insurance.html` | Car Insurance service detail | WOW |
| `health-insurance.html` | Health Insurance service detail | WOW |
| `blog.html` | Blog listing | WOW, Owl |
| `blog-single.html` | Single blog post with sidebar | WOW |
| `contact.html` | Contact page with form + Google Map | Google Maps, Validation |
| `error.html` | 404 error page | — |

---

## Key Sections & CSS Classes

### Header (`.main-header`)
- Two-tier header: top info bar (phone, email, hours, CTA) + navigation
- Logo: `images/logo.png` (left column)
- Social links: Facebook, Twitter, LinkedIn, YouTube in `.social-style-one`
- Navigation: Bootstrap 3 collapse with custom `.navigation` styling
- CTA button: `.theme-btn` class (orange/accent color)
- Sticky header: `.sticky-header` — uses `images/small-logo.png` on scroll

### Hero Slider
- Owl Carousel on `.main-slider`
- Slides in `images/main-slider/`
- Init via `script.js`

### Quote Calculator
- `index.html` has an insurance type dropdown + code input + CTA form
- Pure HTML form — no backend integration by default

### Services Grid
- Flaticon icons throughout — class pattern `flaticon-*`
- Service cards use `.service-block` with hover state

### Stats / Counters
- `.counter-section` with animated number counters
- Triggered by `appear.js` (fires when element scrolls into view)

### WOW.js Animations
- Elements with `class="wow ..."` animate on scroll
- Patterns: `wow fadeInUp`, `wow fadeInLeft`, `wow fadeInRight`
- Configured in `script.js`

### Google Maps
- All map pages need a valid Google Maps API key
- Key is hardcoded in each page's script tag: `maps.googleapis.com/maps/api/js?key=AIzaSy...`
- Replace key with client's Google Maps API key on contact.html / index.html
- Map config in `js/map-helper.js`

### Testimonials
- Owl Carousel slider on `.testimonial-carousel`
- Avatar images in `images/resource/`

### Footer (`.main-footer`)
- 4-column layout: About blurb + email subscribe | Explore links | Products links | Contact info
- Newsletter form: `<input type="email">` — wire up to GHL or email provider
- Social icons in `.social-style-one`
- Footer logo: `images/footer-logo.png`

---

## Client Customization Checklist

1. **Logos** — replace `images/logo.png`, `images/small-logo.png`, `images/footer-logo.png`
2. **Favicon** — replace `images/favicon.ico`
3. **Phone + Email** — update in `_partials/header.html` (top info bar) and `_partials/footer.html`
4. **Hours** — update in `_partials/header.html`
5. **Nav links** — update in `_partials/header.html` (both main nav + sticky nav — they're duplicated)
6. **Footer links** — update all `<a href="#">` links in `_partials/footer.html`
7. **Footer blurb + copyright** — update company description and year in `_partials/footer.html`
8. **Google Maps API key** — replace in `contact.html` and `index.html` script tags
9. **Hero images** — replace `images/main-slider/` and `images/background/` files
10. **Insurance type options** — update quote form dropdown on homepage if relevant

---

## Known Issues / Quirks

- **Bootstrap 3 (not 5)** — this template uses Bootstrap 3, not Bootstrap 5. Classes differ from newer templates (e.g. `col-lg-4` is the same, but modals, nav, utilities differ). Do not mix with Bootstrap 5 patterns.
- **Duplicate sticky nav** — the sticky header in `_partials/header.html` duplicates the nav markup. When updating nav links, update *both* the main nav and the sticky nav sections.
- **Google Maps API key** — the default key (`AIzaSyBevTAR...`) is a demo key and will likely be restricted/expired. Must replace for client builds.
- **sendemail.php** — the original ZIP includes a PHP mail handler. Not needed for static deploys on Cloudflare Pages — remove or ignore it.
- **WOW.js animations** — elements only animate on first scroll-into-view. Works well; no action needed unless client wants no animation.
- **Encoding artifact** — original template had a garbled character in footer ("You???ve question?" in the widget title). Cleaned up in the extracted partial to "You've got questions?"
- **Bootstrap 3 Glyphicons** — included in fonts/ but not actively used in this template. Safe to leave; won't affect anything.
