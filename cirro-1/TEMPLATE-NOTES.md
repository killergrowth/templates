# TEMPLATE-NOTES: Cirro — Forex & Finance HTML Template

**Template ID:** cirro-1
**Source:** Blockit / Indonez — Forex and Finance HTML Template
**Stack:** Bootstrap 5.2 + FontAwesome + custom SCSS (compiled to style.css) + jQuery-free vanilla JS
**Imported:** 2026-05-11
**Imported by:** Tyler Norris

---

## File Structure

```
cirro-1/
├── _partials/
│   ├── header.html       ← shared navbar + page loader
│   └── footer.html       ← shared footer + to-top button
├── build.js              ← assembles dist/ from partials + pages
├── dist/                 ← built output (do NOT edit directly)
├── css/
│   └── style.css         ← single compiled stylesheet (~23k lines)
├── js/
│   ├── config-theme.js   ← theme config (colors, slider init, TradingView init)
│   ├── utilities.min.js  ← core utility scripts (lazy load, scroll, etc.)
│   └── vendors/
│       ├── bootstrap.bundle.min.js
│       ├── tradingview-widget.min.js  ← live market widget (index, homepage3)
│       ├── bigger-picture.min.js      ← lightbox (careers, homepage4)
│       ├── shuffle.min.js             ← filterable grid (careers)
│       └── vanilla-marquee.min.js     ← scrolling ticker (homepage3)
├── img/
│   ├── user/             ← editable client assets (logos, etc.)
│   │   ├── header-logo-LxR0VE.svg
│   │   └── footer-logo-5vqlhb.svg
│   ├── blockit/          ← template decorative assets (do not swap unless needed)
│   └── in-cirro-*.{svg,jpg,png}  ← section-specific images
├── fonts/                ← Poppins (300/400/700) + Merriweather (900) + FontAwesome
└── blog/                 ← individual blog post HTML files (10 demo posts)
```

---

## Pages

| File | Purpose | Special JS |
|------|---------|-----------|
| `index.html` | Homepage v1 — slideshow hero, trading stats, TradingView widget, FAQ, CTA | TradingView |
| `homepage2.html` | Homepage v2 — alternate hero layout, no TradingView | Bootstrap only |
| `homepage3.html` | Homepage v3 — marquee ticker bar, TradingView widget | TradingView, Marquee |
| `homepage4.html` | Homepage v4 — lightbox gallery section | BiggerPicture |
| `about.html` | Company overview — team, mission, press logos, awards | Bootstrap only |
| `markets.html` | Markets/instruments page | Bootstrap only |
| `education.html` | Education/learning hub | Bootstrap only |
| `blog.html` | Blog listing page | Bootstrap only |
| `blog-find.html` | Blog search page | Bootstrap only |
| `blog-page-2.html` | Blog listing page 2 | Bootstrap only |
| `blog-page-3.html` | Blog listing page 3 | Bootstrap only |
| `blog-page-4.html` | Blog listing page 4 | Bootstrap only |
| `blog/*.html` | 10 individual blog post pages | Bootstrap only |
| `careers.html` | Careers page — filterable job grid + lightbox | BiggerPicture, Shuffle |
| `contact.html` | Contact page — form + map section | Bootstrap only |
| `customers.html` | Testimonials/case studies | Bootstrap only |
| `help-center.html` | Help/FAQ center | Bootstrap only |
| `roadmap.html` | Product roadmap | Bootstrap only |
| `legal-docs.html` | Legal documents page | Bootstrap only |
| `signin.html` | Sign in / login page | Bootstrap only |
| `404.html` | Error page | Bootstrap only |

---

## CSS Classes & Sections — Key Patterns

All section-specific styles use `in-cirro-N` prefixed classes (e.g. `in-cirro-1`, `in-cirro-2`, `in-cirro-footer`). These are defined in `style.css` and map to specific page sections.

### Homepage Sections (index.html)
- `in-cirro-1` — dark blue stats bar (trading conditions + ticker logos)
- `in-cirro-2` — features card grid (4 columns)
- `in-cirro-3` — live prices section with TradingView widget
- `in-cirro-4` — testimonial card
- `in-cirro-5` — FAQ accordion (Bootstrap accordion, style-5 variant)
- `in-cirro-6` — CTA bar (dark teal/info background)
- `in-cirro-footer` — footer

### Navbar
- `navbar navbar-expand-lg navbar-light` — Bootstrap navbar
- Logo at `img/user/header-logo-LxR0VE.svg` — swap this for client
- Mobile nav: uses Bootstrap collapse, no hamburger icon visible by default (template uses d-xl-block to hide on mobile — mobile nav may need additional work for client builds)
- Login button + "Request a demo" CTA in `.optional-link`

### Footer
- Logo at `img/user/footer-logo-5vqlhb.svg` — swap for client
- Email: update `href="mailto:"` and display text
- Footer links: two rows — main links + legal links
- Social media: Facebook, Twitter, LinkedIn (update hrefs)
- Copyright: update year and company name

### Page Loader
- Spinner shows on load, hidden once page is ready via `utilities.min.js`
- Uses `page-loader` class with Bootstrap spinner-grow components

### Accordion Style
- FAQ uses `accordion-style-5` class (custom variant in style.css)

### Carousel/Slideshow
- Bootstrap native carousel (`#main-slideshow`)
- 3 slides in index.html, each with hero image + headline + CTA buttons
- Slide images: `in-cirro-slide-1.jpg`, `in-cirro-slide-2.jpg`, `in-cirro-slide-3.jpg`

---

## Client Customization Checklist

When using for a client build:

1. **Logos** — replace `img/user/header-logo-LxR0VE.svg` and `img/user/footer-logo-5vqlhb.svg`
2. **Nav links** — update all nav items in `_partials/header.html`
3. **Footer** — update email, company name, copyright year, social links
4. **Theme color** — `#1A5C96` (primary blue) in `<meta name="theme-color">` and configurable in `style.css` via CSS variables
5. **Page title** — update `<title>` on each page
6. **Favicon** — replace `img/favicon.ico` and `img/apple-touch-icon.png`
7. **TradingView widget** — configured in `js/config-theme.js`; may not be relevant for non-finance clients — remove `<div id="tradingview-widget">` and the vendor script if so

---

## Known Issues / Quirks

- **Mobile nav**: The hamburger toggle button is present in the HTML but the nav is hidden via `d-none d-xl-block` — mobile menu functionality may need testing/adjustment depending on the Bootstrap collapse setup
- **Logo filenames**: The `img/user/` folder contains oddly-named SVGs (`header-logo-LxR0VE.svg`). When replacing, either use the same filename or update references in `_partials/header.html` and `_partials/footer.html`
- **Double Bootstrap script tag**: Several pages include `bootstrap.bundle.min.js` twice (once as preload, once as script tag) — this is intentional (preload + actual load pattern)
- **TradingView widget**: Requires the `tradingview-widget.min.js` vendor — if client doesn't need it, remove both the script tag and `<div id="tradingview-widget">` placeholder
- **Blog posts**: Demo blog posts use generic lorem/news content — all 10 must be replaced with real client content or removed entirely
- **`.DS_Store`**: Mac artifact present in source — excluded from dist by build.js (not copied)

---

## Build Notes

- Run `node build.js` from template root to assemble `dist/`
- Partials are injected via `<!-- HEADER -->` and `<!-- FOOTER -->` placeholders
- Asset folders (css, js, img, fonts) are copied as-is into dist/
- Blog posts in `blog/` subdirectory are assembled into `dist/blog/`
- Never edit files in `dist/` directly — always edit source files and rebuild
