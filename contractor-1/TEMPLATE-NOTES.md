# TEMPLATE-NOTES.md
# Contractor 1 — Wallox (Painting & Interior Design HTML Template)
# Source: Envato Elements / bracket-web

---

## Overview

Wallox is a Bootstrap 5-based HTML template designed for contractor, painting, wallpapering, and interior design businesses. It is best suited for general contractors, renovation companies, interior designers, wall painters, and home improvement services. The color scheme is warm amber/gold (`#DF9E42`) on dark charcoal backgrounds (`#2E2A20`) with cream/beige accents (`#F4EDE4`). Typography uses **Plus Jakarta Sans** (body + headings) and **Outfit** as a secondary/accent font. The design is modern and premium-feeling with animated elements, a custom cursor, and scroll-triggered GSAP text animations.

**Pages:** index.html, about.html, services.html, project.html, project-details.html, team.html, contact.html, blog-grid.html, blog-details.html, faq.html, gallery.html

**Partials system:** Header and footer are in `_partials/`. Run `node build.js` to assemble into `dist/`. Never edit files in `dist/` directly.

---

## CSS Files

| File | Purpose |
|------|---------|
| `assets/css/wallox.css` | **Main template stylesheet.** All component styles: nav, hero/slider, sections, cards, forms, footer. Primary file to edit when adapting. ~250KB. |
| `assets/css/wallox-dark.css` | Dark mode variant styles — not used in core pages. |
| `assets/css/wallox-rtl.css` | RTL (right-to-left) layout overrides — not used in core pages. |
| `assets/css/wallox-custom-rtl.css` | Additional RTL customizations — not used in core pages. |
| `assets/css/wallox-landing.css` | Landing page variant styles — not used in core pages. |
| `assets/vendors/bootstrap/css/bootstrap.min.css` | Bootstrap 5 grid + components. All layout uses Bootstrap rows/cols. |
| `assets/vendors/animate/animate.min.css` | CSS animation keyframes used by WOW.js for scroll-triggered animations. |
| `assets/vendors/fontawesome/css/all.min.css` | Font Awesome 6 icons used in footers, team cards, blog tags. |
| `assets/vendors/jarallax/jarallax.css` | Parallax background styles. |
| `assets/vendors/jquery-magnific-popup/jquery.magnific-popup.css` | Lightbox styles for image popups and video modals. |
| `assets/vendors/tiny-slider/tiny-slider.css` | Tiny Slider carousel base styles. |
| `assets/vendors/wallox-icons/style.css` | Custom Wallox icon font (icon-maps-and-flags, icon-telephone, icon-email, icon-search, icon-cart, icon-arrow-point-to-right, icon-up-right-arrow1, etc.). Used throughout header, footer, and info cards. |
| `assets/vendors/owl-carousel/css/owl.carousel.min.css` | Owl Carousel base styles. |
| `assets/vendors/owl-carousel/css/owl.theme.default.min.css` | Owl Carousel default theme. |
| `assets/vendors/slick-carousel/slick.css` | Slick carousel base styles. |
| `assets/vendors/slick-carousel/slick-theme.css` | Slick carousel theme styles. |
| `assets/vendors/bootstrap-select/bootstrap-select.min.css` | Custom styled select dropdowns. |
| `assets/vendors/jquery-ui/jquery-ui.css` | jQuery UI datepicker and other widget styles. |
| `assets/vendors/nouislider/nouislider.min.css` | Range slider styles (used on shop pages — not in core pages). |
| `assets/vendors/nouislider/nouislider.pips.css` | noUiSlider pip/tick-mark styles — loaded on all pages but only relevant for shop/range slider contexts. |

**Primary brand color:** `--wallox-base: #DF9E42` (warm amber/gold). **Dark text:** `--wallox-text-dark: #2E2A20`. **Body text:** `--wallox-text: #7E7C76`. **Gray bg:** `--wallox-gray: #F4EDE4`. Search and replace CSS variables in `wallox.css` when branding for a client.

---

## JS Plugins and What They Power

| Plugin | File | Powers |
|--------|------|--------|
| **jQuery 3.7.0** | `assets/vendors/jquery/jquery-3.7.0.min.js` | Foundation for all other plugins. |
| **Bootstrap Bundle** | `assets/vendors/bootstrap/js/bootstrap.bundle.min.js` | Dropdowns, collapse, modals. Includes Popper.js. |
| **Bootstrap Select** | `assets/vendors/bootstrap-select/bootstrap-select.min.js` | Styled `<select>` elements. |
| **Jarallax** | `assets/vendors/jarallax/jarallax.min.js` | Parallax scrolling backgrounds on sections with `data-jarallax` attribute and `data-speed` value. Used on hero banners, CTA sections, and footer. |
| **jQuery UI** | `assets/vendors/jquery-ui/jquery-ui.js` | Date picker on form inputs with `.wallox-datepicker` class. |
| **jQuery AjaxChimp** | `assets/vendors/jquery-ajaxchimp/jquery.ajaxchimp.min.js` | Mailchimp newsletter form in footer (`.mc-form`). Set `data-url` to Mailchimp form action URL. |
| **jQuery Appear** | `assets/vendors/jquery-appear/jquery.appear.min.js` | Viewport detection for counter animations (`.count-box`) and progress bars (`.count-bar`). |
| **jQuery Circle Progress** | `assets/vendors/jquery-circle-progress/jquery.circle-progress.min.js` | Circular skill/progress indicators. |
| **Magnific Popup** | `assets/vendors/jquery-magnific-popup/jquery.magnific-popup.min.js` | Video lightbox (`.video-popup` — opens YouTube/Vimeo in modal) and image gallery lightbox (`.img-popup` with `data-group` attribute). |
| **jQuery Validate** | `assets/vendors/jquery-validate/jquery.validate.min.js` | Contact form validation on `.contact-form-validated`. Validates name, email, message, subject fields. |
| **noUiSlider** | `assets/vendors/nouislider/nouislider.min.js` | Price range slider (shop pages only — not in core pages). |
| **Tiny Slider** | `assets/vendors/tiny-slider/tiny-slider.js` | Slider carousels via `.thm-tiny__slider` elements with `data-tiny-options` JSON. |
| **wNumb** | `assets/vendors/wnumb/wNumb.min.js` | Number formatting helper for noUiSlider. |
| **Owl Carousel** | `assets/vendors/owl-carousel/js/owl.carousel.min.js` | Main carousel engine. All carousels use `.wallox-owl__carousel` with `data-owl-options` JSON attribute. Custom nav variant: `.wallox-owl__carousel--custom-nav` uses external prev/next buttons via `data-owl-nav-prev` and `data-owl-nav-next`. Counter variant: `.wallox-owl__carousel--with-counter`. Powers: hero slider, services carousel, project carousel, testimonials carousel, team carousel, blog home carousel. |
| **Slick Carousel** | `assets/vendors/slick-carousel/slick.min.js` | Secondary carousel engine for `.wallox-slick__carousel` elements with `data-slick-options` JSON. Counter variant: `.wallox-slick__custome-counter`. |
| **WOW.js** | `assets/vendors/wow/wow.js` | Scroll-triggered entry animations. Elements with `class="wow fadeInUp"` (or `fadeInLeft`, `fadeInRight`, etc.) animate in as they enter the viewport. Add `data-wow-duration` and `data-wow-delay` for timing control. Requires `animate.min.css`. |
| **ImagesLoaded** | `assets/vendors/imagesloaded/imagesloaded.min.js` | Waits for images to load before Isotope layout calculations. |
| **Isotope** | `assets/vendors/isotope/isotope.js` | Masonry/filter grid layouts. Used on gallery and portfolio pages. |
| **Countdown** | `assets/vendors/countdown/countdown.min.js` | Countdown timer (used in some shop/coming-soon contexts). |
| **jQuery CircleType** | `assets/vendors/jquery-circleType/jquery.circleType.js` | Circular text path effects. |
| **jQuery Lettering** | `assets/vendors/jquery-lettering/jquery.lettering.min.js` | Per-character letter wrapping (used by GSAP split text animations). |
| **GSAP** | `assets/vendors/gsap/gsap.js` | GreenSock Animation Platform. Used for scroll-triggered animations, section title character animations, and parallax-like motion effects. |
| **GSAP SplitText** | `assets/vendors/gsap/splittext.min.js` | Splits text into chars/words for animated entry. Targets `.sec-title__title`, `.sec-title__tagline`, `.footer-widget__title` with classes like `bw-split-in-right`, `bw-split-in-up`, `bw-split-in-left`, `bw-split-in-fade`, `bw-split-in-rotate`. |
| **GSAP ScrollTrigger** | `assets/vendors/gsap/ScrollTrigger.min.js` | Links GSAP animations to scroll position for smooth parallax and reveal effects. |
| **wallox-gsap.js** | `assets/js/wallox-gsap.js` | Custom GSAP init: text splitting, scroll-triggered reveals, parallax motion on thumb images and backgrounds. |
| **wallox.js** | `assets/js/wallox.js` | All custom plugin inits: sticky header clone, mobile nav toggler, custom cursor, WOW init, Owl Carousel init (basic + custom-nav + with-counter variants), Slick init (basic + custome-counter variants), Tiny Slider init, accordion (`.wallox-accrodion`), count-box animate on appear, progress bar (`.count-bar`) on appear, img-popup / video-popup (Magnific), contact form validation, Mailchimp form (`.mc-form`), search popup toggle, scroll-to-top show/hide + scrollbar fill, dynamic active menu highlight, tabs (`.tabs-box`), odometer (`.odometer`), circle progress (`.circle-progress`), Isotope masonry + fitRows + post filter (`.filter-layout`, `.post-filter`), price range slider (`.price-ranger #slider-range`), Jarallax stretch element (`.wallox-stretch-element-inside-column`), circular text (`.curved-circle--item`), Team-two hover tab (`.team-item` → `.author-item` switch), one-page smooth scroll, sticky header scroll-direction hide/show. |

**Custom cursor:** Body has class `custom-cursor`. Two cursor divs are placed at top of body: `.custom-cursor__cursor` and `.custom-cursor__cursor-two`. Remove the `custom-cursor` class from `<body>` to disable.

**Sticky header:** `.sticky-header` is cloned by JS and the clone gets class `sticky-header--cloned` — this is how the sticky behavior works without jump. Do not remove the clone logic from wallox.js.

**Active menu class:** wallox.js auto-adds `current` class to nav items matching the current page URL. Works from the `window.location.href` filename. No manual active class needed.

**Footer dynamic year:** `<span class="dynamic-year"></span>` is auto-populated with current year by wallox.js.

---

## Navigation Structure (Core Pages)

The header nav (see `_partials/header.html`) includes a megamenu Home dropdown, About, Services (with sub-items), Project, Pages (with sub-items), Shop (removed/non-applicable), News, Contact. When adapting for a client:

1. **Simplify the nav** — remove the megamenu Home showcase, Shop section, and excess sub-items
2. Keep: Home → About → Services → Project → Team → Blog → Contact
3. The `main-header__right__btn` "book appointment" CTA button links to `contact.html` — update copy and link

**Mobile nav:** Populated automatically from `.main-menu` content into `.mobile-nav__container` by wallox.js. Works on all screen sizes. Toggle button: `.mobile-nav__toggler`.

**Topbar:** The header includes a `.topbar-two` above the main nav with address, email, phone. This is part of the `<header>` partial. Update contact info there.

---

## Page Header / Breadcrumb Pattern

All inner pages use this hero/breadcrumb pattern:

```html
<section class="page-header">
    <div class="page-header__bg" style="background-image: url(assets/images/backgrounds/page-header-bg-1-1.jpg);"></div>
    <div class="container">
        <h2 class="page-header__title">Page Title</h2>
        <div class="wallox-breadcrumb">
            <ul class="wallox-breadcrumb__list list-unstyled">
                <li><a href="index.html"><i class="icon-home"></i> Home</a></li>
                <li><span>Current Page</span></li>
            </ul>
        </div>
    </div>
</section>
```

Change the background image via inline `style="background-image: url(...)"`. Replace with a relevant hero/project image.

---

## Section Title Pattern

All section titles use this structure with GSAP split-text animation classes:

```html
<div class="sec-title text-start">
    <div class="d-flex align-items-center justify-content-start">
        <img class="sec-title__image" src="assets/images/shapes/sec-title-s-1.png" alt="">
        <h6 class="sec-title__tagline bw-split-in-right">Section Tagline</h6>
    </div>
    <h3 class="sec-title__title bw-split-in-up">Main Section Heading</h3>
</div>
```

- `bw-split-in-right` — chars animate in from right
- `bw-split-in-up` — chars animate in from below
- `bw-split-in-left` — chars animate in from left
- `bw-split-in-fade` — chars fade in
- `bw-split-in-rotate` — chars rotate in
- Use `text-center` on `.sec-title` for centered headings

---

## Sections by Page

### index.html

| Section | Classes | Notes |
|---------|---------|-------|
| Hero Slider | `section.main-slider-one` | Owl Carousel with 3 slides. Each slide has bg image via inline style, large headline, subtitle, CTA button. `data-owl-options` drives carousel config. Has floating thumbnail images on right side. |
| Feature Boxes | `section.feature-two.feature-two--one` | 4 icon+text feature cards in a row. Bootstrap grid. WOW fadeInUp on each item. Good for "why us" quick stats on home. |
| About Section | `section.about-one` | Left: stacked images with a count-box funfact stat overlay. Right: sec-title, text, video popup button, client review mini-card. Has `.about-one__video-popup` triggering Magnific Popup iframe. |
| Services Carousel | `section.service-one` | Dark bg section with Owl Carousel of service items (`.service-one__item`). Each item: image, title, arrow button link only — no description text. Custom nav buttons outside the carousel (`data-owl-nav-prev`, `data-owl-nav-next`). Bottom bar has a "get a Free estimate" link + emergency phone number + nav arrows. Note: card links point to removed `service-d-*.html` files (broken — fix for client). |
| Why Choose Us | `section.why-choose-one` | Left: feature list items + animated progress bars (`.progress-box`). Right: stacked image composition with logo badge overlay. Good for skills/expertise section. |
| Design / Process Tabs | `div.design-one` (inside `section.project-two.project-two--home`) | Two-column layout: left has two stacked thumb images; right has sec-title + tabbed content panel (`.tabs-box`). Three tab buttons ("Quality Material", "Expert Team", "Smart Work") switch between content blocks. Uses `.tab-btn` + `data-tab` attribute + `.tab` content divs with `.active-tab`. This entire block is nested inside `project-two--home` before the Owl Carousel. |
| Projects Carousel | `section.project-two.project-two--home` | Dark bg section. Contains `div.design-one` (see above) plus an Owl Carousel of project cards (`.project-card`). Each card: full-bleed image, category label, title, arrow link. Custom nav buttons via `data-owl-nav-prev`/`data-owl-nav-next`. |
| Testimonials + Contact Form | `div.testimonials-contact.testimonials-contact--home` | Split 50/50: left is inquiry/booking form, right is testimonials Owl Carousel. Form submits via jQuery Validate. |
| Team Preview | `section.team-two` | Tab-style team section — hover on a team member switches the featured large photo. Uses `.team-item.active` state. |
| Blog Previews | `section.blog-one.blog-one--home` | 3-column blog card grid. Each `.blog-card` has animated hover box overlay effect, date label, category tag, title, excerpt. |

### about.html

| Section | Classes | Notes |
|---------|---------|-------|
| Page Header | `section.page-header` | Standard breadcrumb hero. See Page Header Pattern above. |
| About Content | `div.about-one` | Same component as index about section. Two image stack left, text right, video popup, client review card. |
| Why Choose | `div.why-choose` | Progress bars + stacked images. Variant of `why-choose-one` used on index. Has `why-choose__bg` and animated progress bars. |
| Testimonials | `section.testimonials-two` | Owl Carousel testimonials grid cards (`.testimonials-card`). Each card has avatar image, video popup icon, rating stars, quote text. |
| Team Preview | `section.team-one.team-one--home` | Team card grid (`.team-card`): photo, name, role, social links. 3-column Bootstrap grid (`col-lg-4`). 3 cards. Has "view all team" button linking to `team-details.html` (broken — fix to `team.html`). |
| FAQ Accordion | `section.faqs-two` | Two-column: left has accordion (`.faq-page__accordion.wallox-accrodion`); right has sec-title, body text, a bullet list (`.faqs-two__list`), and a small thumbnail image. Accordion uses `.accrodion` items with `.accrodion-title__text` trigger and `.accrodion-title__icon` span. |

### services.html

| Section | Classes | Notes |
|---------|---------|-------|
| Page Header | `section.page-header` | Standard breadcrumb hero. |
| Services Grid | `section.service-page` | Bootstrap grid of service cards (`.service-card`). Each card: image with hover-box overlay animation, icon, title, description, CTA link. 3-column layout. |
| Why Choose | `div.why-choose` | Progress bars + image stack — same as about.html variant. |

### project.html

| Section | Classes | Notes |
|---------|---------|-------|
| Page Header | `section.page-header` | Standard breadcrumb hero. |
| Featured Carousel | `section.project-page` → `.project-page__carousel` → `.project-carousel.wallox-owl__carousel--basic-nav` | Owl Carousel (with dots, no custom nav buttons) of large featured project slides. Each slide: full-bleed image (`.project-page__item__image`), category label, title, arrow link. 3 slides by default. |
| Project Grid | Inside `section.project-page` (below carousel) | Bootstrap 3-column grid (`col-lg-4`) of smaller project cards (`.project-card`). 6 cards by default. Same card structure as the home page project carousel. |

### project-details.html

| Section | Classes | Notes |
|---------|---------|-------|
| Page Header | `section.page-header` | Standard breadcrumb hero. |
| Project Detail | `section.project-details` | Full project detail layout. Top: large hero image. Middle: category/tag metadata sidebar + project description. Quality section: two images side by side with text. Management section: image + stats count-box items. |
| Related Projects Carousel | `section.project-page.project-page--home` → `.project-details__carousel.wallox-owl__carousel--custom-nav` | Owl Carousel of related project cards at bottom of page. Custom nav buttons (`.project-page__top__nav--left` / `--right`). Note: `data-owl-nav-prev` incorrectly points to `.service-one__carousel__nav--left` (same name as the index.html services carousel nav) — fix this when adapting. |

### team.html

| Section | Classes | Notes |
|---------|---------|-------|
| Page Header | `section.page-header` | Standard breadcrumb hero. |
| Team Grid | `section.team-one.team-one--page` | Bootstrap 3-column grid (`col-lg-4`) of team cards (`.team-card`). Template has 6 cards. Each card: photo, name, role, social icons (Facebook, Instagram, LinkedIn). Add/remove team members by duplicating cards. Note: Twitter is NOT included in this version's cards (unlike some other pages). |

### contact.html

| Section | Classes | Notes |
|---------|---------|-------|
| Page Header | `section.page-header` | Standard breadcrumb hero. |
| Contact Info Cards | `section.contact-one` → `.contact-one__list` | 3 info cards: address, phone, email. Each `.contact-one__item` has icon + content. |
| Contact Form | `.contact-one__inner` | Form with name, email, subject, message fields (no phone field). Validated by jQuery Validate (`.contact-form-validated`). Submits to `inc/sendemail.php`. Left side has decorative image. Background shape via inline `background-image`. |
| Google Map | `div.contact-map` → `div.google-map.google-map__contact` | Iframe embed area for Google Maps. Replace iframe `src` with client's embed URL. |

### blog-grid.html

| Section | Classes | Notes |
|---------|---------|-------|
| Page Header | `section.page-header` | Standard breadcrumb hero. |
| Blog Grid | `section.blog-one.blog-one--page` | Bootstrap 3-column grid of 9 blog cards (`.blog-card`). Each card: image with hover box overlay animation, date label, author/comments meta, title. Card image links to `blog-details-right.html` (broken — fix to `blog-details.html`). |
| Pagination | `.post-pagination` (inside `section.blog-one`) | Static HTML pagination (3 page links + prev/next arrows). All links are `href="#"` — purely decorative. Replace with real pagination when using a CMS. |

### blog-details.html

| Section | Classes | Notes |
|---------|---------|-------|
| Page Header | `section.page-header` | Standard breadcrumb hero. |
| Blog Content | `section.blog-one.blog-one--page` → `.blog-details` → `.blog-card-two` | **No sidebar** — centered single-column (`col-lg-8`). Main post card: hero image with date overlay, meta bar (author, comments), title, body paragraphs, 2-column inline image grid (`.blog-details__feature__thumb`), bullet list, then tags/categories meta bar (`.blog-details__meta`). Categories/tags link to `blog-list-right.html` (broken — fix on adapt). |
| Comments Section | `.comments-one` | 2 hardcoded comment cards with avatar, name, date, reply button. Reply button links to `blog-details-right.html` (broken). |
| Leave a Comment Form | `.comments-form` | Name, email, message inputs + submit. Uses `.contact-form-validated`. |

### faq.html

| Section | Classes | Notes |
|---------|---------|-------|
| Page Header | `section.page-header` | Standard breadcrumb hero. |
| FAQ Search Bar | `section.faq-page-search` | Search input with icon. Decorative only unless wired to filter JS. |
| FAQ Content | `section.faq-page` | Two-column: left has a thumbnail image (`.faq-page__thumb`) and two feature list items (`.faq-page__list`, each with check icon + title + text). Right has accordion (`.faq-page__accordion.wallox-accrodion`) with 4 Q&A items. |

### gallery.html

| Section | Classes | Notes |
|---------|---------|-------|
| Page Header | `section.page-header` | Standard breadcrumb hero. |
| Gallery Masonry | `section.gallery-one` | Bootstrap masonry grid (`.row.masonry-layout`) of gallery cards (`.gallery-one__card`). 8 cards by default, 3-column (`col-lg-4`). Each card has a full-bleed image with hover overlay showing a zoom icon. Images link to Magnific Popup lightbox via `.img-popup` — **no `data-group` attribute on gallery.html**, so each image opens as an individual lightbox. To enable grouped slideshow, add `data-group="1"` to all cards. Isotope handles masonry layout after images load. |

---

## Key HTML Patterns

### WOW Animation Attributes
```html
<div class="wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="300ms">
    <!-- content -->
</div>
```
Use `fadeInUp`, `fadeInLeft`, `fadeInRight`, `fadeInDown`. Delay in 200ms increments for staggered reveals.

### Button Pattern
```html
<!-- Primary CTA button -->
<a href="contact.html" class="wallox-btn wallox-btn--base">
    Book Appointment <i class="icon-arrow-point-to-right"></i>
</a>

<!-- Secondary/outline button -->
<a href="about.html" class="wallox-btn">
    Learn More <i class="icon-up-right-arrow1"></i>
</a>
```

### Service Card Pattern
```html
<div class="service-card wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="100ms">
    <div class="service-card__image">
        <div class="service-card__image__item">
            <img src="assets/images/services/service-1-1.jpg" alt="">
        </div>
        <!-- animated hover overlay boxes (decorative) -->
        <div class="service-card__hover__box service-card__hover__box--1"></div>
        <div class="service-card__hover__box service-card__hover__box--2"></div>
        <div class="service-card__hover__box service-card__hover__box--3"></div>
        <div class="service-card__hover__box service-card__hover__box--4"></div>
    </div>
    <div class="service-card__content">
        <div class="service-card__title__box">
            <div class="service-card__icon"><i class="icon-name"></i></div>
            <h3 class="service-card__title"><a href="services.html">Service Name</a></h3>
        </div>
        <p>Short service description here.</p>
        <a href="services.html" class="service-card__link">Read More <i class="icon-up-right-arrow1"></i></a>
    </div>
</div>
```

### Project Card Pattern
```html
<div class="project-card wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="100ms">
    <div class="project-card__thumb">
        <img src="assets/images/projects/project-1-1.jpg" alt="">
    </div>
    <div class="project-card__content">
        <div class="project-card__content__inner">
            <p class="project-card__category">Category</p>
            <h3 class="project-card__title"><a href="project-details.html">Project Title</a></h3>
            <a href="project-details.html" class="project-card__link"><i class="icon-up-right-arrow1"></i></a>
        </div>
    </div>
</div>
```

### Team Card Pattern
```html
<div class="team-card wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="100ms">
    <div class="team-card__thumb">
        <img src="assets/images/team/team-1-1.jpg" alt="">
    </div>
    <div class="team-card__content">
        <h3 class="team-card__name">John Smith</h3>
        <p class="team-card__designation">Lead Contractor</p>
        <div class="team-card__social">
            <a href="#"><i class="icon-facebook1"></i></a>
            <a href="#"><i class="icon-twitter1"></i></a>
        </div>
    </div>
</div>
```

### Blog Card Pattern
```html
<div class="blog-card wow fadeInUp blog-card--two" data-wow-duration="1500ms" data-wow-delay="100ms">
    <div class="blog-card__image">
        <img src="assets/images/blog/blog-1-1.jpg" alt="">
        <!-- 4 animated hover overlay boxes (decorative) -->
        <div class="blog-card__hover__box blog-card__hover__box--1"></div>
        <!-- ... --2 through --4 -->
    </div>
    <div class="blog-card__content">
        <div class="blog-card__date">
            <span class="blog-card__day">15</span>
            <span class="blog-card__month">April</span>
        </div>
        <ul class="blog-card__meta">
            <li><a href="#">By Admin</a></li>
            <li><a href="#">Interior Design</a></li>
        </ul>
        <h3 class="blog-card__title"><a href="blog-details.html">Blog Post Title</a></h3>
        <a href="blog-details.html" class="blog-card__link wallox-btn">Read More</a>
    </div>
</div>
```

### FAQ Accordion Pattern
```html
<div class="wallox-accrodion" data-grp-name="faq-one">
    <div class="accrodion active">
        <div class="accrodion-title">
            <h4>Question goes here?</h4>
        </div>
        <div class="accrodion-content">
            <div class="inner">
                <p>Answer goes here.</p>
            </div>
        </div>
    </div>
    <!-- Add class "active" to the first item only; all others open/close via JS -->
    <div class="accrodion">
        <div class="accrodion-title"><h4>Another question?</h4></div>
        <div class="accrodion-content"><div class="inner"><p>Answer.</p></div></div>
    </div>
</div>
```

### Count/Stats Box Pattern
```html
<div class="count-box">
    <span class="count-text" data-stop="250" data-speed="1500">0</span>
    <span>+</span>
    <p>Projects Completed</p>
</div>
```
`data-stop` = final number. `data-speed` = animation duration in ms. Triggers when element enters viewport via jQuery Appear.

### Video Popup Pattern
```html
<a href="https://www.youtube.com/watch?v=VIDEO_ID" class="video-popup">
    <i class="icon-play"></i>
</a>
```
Opens in Magnific Popup iframe modal.

### Image Lightbox (Gallery) Pattern
```html
<a href="assets/images/gallery/large-image.jpg" class="img-popup" data-group="1">
    <img src="assets/images/gallery/thumb.jpg" alt="">
</a>
```
All images with same `data-group` value are grouped in the same gallery lightbox.

### Jarallax Parallax Section
```html
<section class="section-name jarallax" data-jarallax data-speed="0.3" style="background-image: url(assets/images/backgrounds/bg.jpg);">
```
Jarallax reads the background-image and handles parallax scrolling. `data-speed` range: 0.1 (slow) to 0.9 (fast). Default: 0.5.

---

## CSS Variables (Branding Overrides)

When adapting for a client, override these CSS variables at the top of `wallox.css`:

```css
:root {
  --wallox-base: #DF9E42;          /* Primary brand color (buttons, accents, links) */
  --wallox-text-dark: #2E2A20;     /* Headings and dark text */
  --wallox-text: #7E7C76;          /* Body text color */
  --wallox-gray: #F4EDE4;          /* Light background sections */
  --wallox-border-color: #E4DACC;  /* Card borders, dividers */
  --wallox-font: "Plus Jakarta Sans", sans-serif;   /* Body font */
  --wallox-heading-font: "Plus Jakarta Sans", sans-serif; /* Heading font */
  --wallox-special-font: "Outfit", sans-serif;      /* Special/accent font */
}
```

Fonts are loaded from Google Fonts CDN in `<head>`: `Outfit` + `Plus Jakarta Sans`. Replace with client fonts or self-hosted if needed.

---

## Known Issues / Gotchas

1. **Mega menu in header** — The nav has a Home mega-menu dropdown showcasing all template variants (index-2, index-3, one-page, etc.). These files no longer exist in this import. When adapting, **completely replace the nav `<ul>` structure** in `_partials/header.html` with a simple flat nav pointing to the 11 core pages. Do NOT link to removed files.

1a. **`service-d-*.html` links are broken** — `index.html` (feature-two items) and `services.html` (service cards) link to `service-d-pvc-panels.html`, `service-d-outdoor-design.html`, `service-d-wall-sheets.html`, `service-d-room-wallpapers.html`, `service-d-interior-designing.html`, `service-d-wall-painting.html`. None of these files exist in the core 11 pages. Update all links to point to `services.html` (or individual client service pages when built).

1b. **`team-details.html` links are broken** — `index.html` (team-two "view all team"), `about.html` (team-one "view all team" + individual team card name links), and `team.html` (individual team card name links) all reference `team-details.html` which does not exist. Update to point to `team.html` for the grid, or remove the per-card link entirely.

1c. **`blog-details-right.html` links are broken** — All blog card links in `index.html` (blog-one section) and ALL blog cards in `blog-grid.html` point to `blog-details-right.html` which does not exist. Also `blog-details.html` has sidebar tags linking to `blog-list-right.html` and a "Recent Posts" section linking to `blog-details-right.html` — both missing. Update all to point to `blog-details.html`.

1d. **`blog-list-right.html` links are broken** — Inside `blog-details.html`, tag links and "personal loan / business loan / auto loan / home loan" links point to `blog-list-right.html`. Update or remove these sidebar tag links when adapting.

2. **Footer service links** — The footer widget "Our Services" links to `service-d-*.html` files that were removed. Update `_partials/footer.html` to point to `services.html` instead.

3. **Custom cursor** — The `<body class="custom-cursor">` enables a custom cursor effect via two `<div>` elements at top of body and JS in `wallox.js`. Some clients may find this distracting. Remove the `custom-cursor` class from `<body>` and the two `<div class="custom-cursor__*">` elements to disable it.

4. **Cart icon in header** — The header has a `.icon-cart` link pointing to `cart.html`. That file was removed. Change this link or remove the icon entirely from `_partials/header.html` when adapting.

5. **Search popup** — There is a `.search-popup` div below the footer placeholder and a `.search-toggler` in the header that opens it. This is purely frontend — no backend search. Either wire to a real search or remove the icon from the header.

6. **GSAP SplitText** — The split text animations (character-by-character) require GSAP's commercial SplitText plugin. The minified file is included in `assets/vendors/gsap/splittext.min.js`. This is from the original Envato license. **Do not distribute this file separately.**

7. **Isotope gallery** — `gallery.html` uses a masonry layout. If you add/remove images significantly, the masonry reflow should be triggered. The Isotope init is in `wallox.js`. Mix tall (
portrait) and wide (landscape) images for the masonry effect to work well.

8. **Blog/project pagination** — No backend pagination. All items are rendered statically. Add more items by duplicating cards. Use Isotope filter for project filtering if needed.

9. **Contact form action** — The form `action="#"` is a placeholder. The jQuery Validate handler POSTs to this URL. Set up a server-side PHP endpoint or use a service like Formspree/Netlify Forms and update the `action` attribute.

10. **Mailchimp newsletter** — The footer `.mc-form` has `data-url="MAILCHIMP_FORM_URL"`. Replace this with the actual Mailchimp embed action URL from the client's Mailchimp account.

11. **Google Maps iframe** — `contact.html` has a `div.google-map__contact` where a Google Maps embed iframe goes. Replace with the client's location embed URL from Google Maps → Share → Embed a map.

12. **Image paths** — All images are in `assets/images/`. Keep this structure intact. When swapping client images, match the original image dimensions to avoid layout breaks. Hero slider images are typically 1920×800px. Card images typically 800×600px.

---

## When to Use Which Sections

| Goal | Recommended Section | Page |
|------|---------------------|------|
| Showcase the business heroically | `main-slider-one` hero slider | index.html |
| Quick value propositions | `feature-two` icon boxes | index.html |
| About the company with video | `about-one` | index.html / about.html |
| List services in a grid | `service-page` with `.service-card` | services.html |
| Prove expertise with skills/progress | `why-choose` with progress bars | services.html / about.html |
| Show completed projects | `project-two` carousel / `project-page` grid | project.html |
| Highlight process / materials / approach (tabbed) | `design-one` tabs block | index.html (inside project-two section) |
| Individual project showcase | `project-details` full layout | project-details.html |
| Client testimonials | `testimonials-two` or `testimonials-contact` | about.html / index.html |
| Capture leads / book appointments | `testimonials-contact` with form | index.html |
| Show team members | `team-one` or `team-two` | team.html / about.html |
| Stats/accomplishments | `count-box` in any section | project-details.html / about.html |
| News/blog listing | `blog-one` card grid | blog-grid.html |
| Full blog post | `blog-details` | blog-details.html |
| FAQs | `faq-page` accordion | faq.html |
| Photo gallery / portfolio | `gallery-one` masonry + Isotope | gallery.html |
| Contact info + map | `contact-one` + `contact-map` | contact.html |

---

## Partials System Workflow

```
_partials/
  header.html   ← Edit this for nav, topbar, logo, CTA button
  footer.html   ← Edit this for footer columns, social links, newsletter

Core pages (11):  ← Edit these for page content
  index.html, about.html, services.html, project.html,
  project-details.html, team.html, contact.html,
  blog-grid.html, blog-details.html, faq.html, gallery.html

Build:
  node build.js  ← Assembles all pages with header/footer into dist/

dist/  ← NEVER edit directly. Output only.
  index.html, about.html, ... (all 11 pages assembled)
  assets/  (full copy of all assets)
```

**Mandatory build workflow rules (for any agent building a client site from this template):**
1. **Always COPY** the template to `workspace\sites\<site-id>\` — never work in the original template folder
2. Extract header → `_partials/header.html`, footer → `_partials/footer.html`, replace in each page with `<!-- HEADER -->` / `<!-- FOOTER -->` placeholders
3. Write (or reuse) `build.js` to assemble pages into `dist/`
4. **Replace ALL demo content** — leave none of it. Remove any sections or pages the client doesn't need.
5. Reuse existing CSS classes and JS patterns rather than writing new ones

**Workflow when adapting for a client:**
1. COPY this template to `workspace\sites\<site-id>\`
2. Update `_partials/header.html` — logo, nav links, contact info, CTA button text
3. Update `_partials/footer.html` — company name, address, phone, email, social links, service links, newsletter URL
4. Edit each core page — replace ALL demo content with real client content; remove unused sections
5. Run `node build.js` to regenerate `dist/`
6. Deploy contents of `dist/` to the web server

**Never edit `dist/` files directly** — they will be overwritten on the next build.

---

## Images Reference

All template images are in `assets/images/`. Key subdirectories:

| Directory | Contains |
|-----------|---------|
| `assets/images/backgrounds/` | Hero and section background images. Replace for client. |
| `assets/images/resources/` | Team photos, about images, client avatars. |
| `assets/images/projects/` | Portfolio/project images. |
| `assets/images/services/` | Service card images. |
| `assets/images/blog/` | Blog post images. |
| `assets/images/gallery/` | Gallery lightbox images. |
| `assets/images/shapes/` | Decorative SVG/PNG shape overlays (spirals, dots, etc.). Usually keep as-is. |
| `assets/images/favicons/` | Favicon files. Replace with client favicon. |
| `assets/images/logo-white.png` | White logo for header (dark bg version). |
| `assets/images/logo-dark.png` | Dark logo for topbar. |
| `assets/images/logo-footer.png` | Footer logo. |
| `assets/images/logo-light.png` | Mobile nav logo. |

Replace all four logo files with client versions.
