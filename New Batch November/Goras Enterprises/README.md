# Goras Enterprises – Premium International Export Website

A modern, fully responsive **single-page React website** for **Goras Enterprises**, an Indian
merchant export company specializing in textiles, home textiles, and eco-friendly packaging and
tableware sourcing.

Tagline: **Exporting Quality. Building Trust.**

Built with **React 18 + Vite** and **hand-written CSS only** — no Tailwind, Bootstrap, Material UI or
any other CSS framework.

---

## Quick start

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run smoke    # headless QA: sections, alt text, console errors (needs local Chrome)
```

---

## Project structure

```text
public/
  favicon.svg
  robots.txt
  sitemap.xml
  images/                     every website image lives here
    hero.jpg                   hero background — industrial weaving / cotton grey fabric
    about.jpg                  about section — textile manufacturing facility
    cotton-grey-fabric.jpg     product card — cotton grey fabric
    terry-towels.jpg           product card — terry towels
    bed-sheets.jpg             product card — bed sheets
    bed-covers.jpg             product card — bed covers & duvets
    quality-control.jpg        quality assurance section
    eco-packaging.jpg          services section — export packaging band
    og-cover.jpg               social share image

src/
  components/                  one component per section
    Navbar.jsx                 sticky nav, mobile menu, active section, Send Inquiry
    Hero.jsx                   hero with intro headline and CTAs
    About.jsx                  about, vision & mission
    ProductShowcase.jsx       product cards + details modal + WhatsApp inquiry
    Services.jsx               five export solution services
    WhyChooseUs.jsx           six buyer-focused highlights
    Industries.jsx            industries we serve
    QualityAssurance.jsx      six-step quality process
    Certifications.jsx        compliance standards + certificate upload structure
    Testimonials.jsx          testimonial carousel / placeholder state
    Contact.jsx                contact details, validated inquiry form, map
    Footer.jsx                 dark footer with quick links and contact
    WhatsAppButton.jsx        floating WhatsApp CTA
  data/
    assets.js                  central image registry
    content.js                 business details, nav links, WhatsApp / Maps helpers
    products.js                product catalogue + specifications
    sections.js                editable copy for every section
  hooks/
    useReveal.js               scroll-triggered fade-in / slide-up
  utils/
    scroll.js                  smooth-scroll helpers
  styles/
    global.css                 design tokens, base styles, shared utilities
    Navbar.css / Hero.css / About.css / Products.css / Services.css / WhyChooseUs.css /
    Industries.css / QualityAssurance.css / Certifications.css / Testimonials.css /
    Contact.css / Footer.css / WhatsAppButton.css
  App.jsx / App.css / main.jsx / styles/global.css
```

---

## Editing content (no code changes needed for most copy)

| What to update | File |
| --- | --- |
| Phone, WhatsApp, email, address | `src/data/content.js` |
| Products, specifications, enquiry behaviour | `src/data/products.js` |
| Section copy, services, why-choose-us, industries, quality, certifications | `src/data/sections.js` |
| Images | `public/images/` + `src/data/assets.js` |

> No statistics, customer reviews, or certifications are invented. Testimonials render an
> elegant placeholder until genuine reviews are added, and compliance standards are shown as
> buyer requirements / sourcing compliance standards only.

---

## SEO

- **Title:** `Goras Enterprises | Indian Textile & Home Textile Exporter`
- **Meta description:** `Goras Enterprises is an India-based merchant exporter specializing in cotton grey fabrics, terry towels, bed sheets, and bed covers with reliable global sourcing and export coordination.`
- Open Graph + Twitter card metadata, canonical link, favicon, robots, sitemap, semantic HTML,
  single `h1`, ordered headings, descriptive alt text, `Organization` JSON-LD.

> Before launch: replace `https://gorasenterprises.example/` in `index.html`, `public/robots.txt`
> and `public/sitemap.xml` with the real domain.

---

## Design system

Defined in `src/styles/global.css`:

- **Palette:** deep navy `#142B3B`, forest green `#315C4B`, warm ivory `#F7F5EF`, soft beige
  `#E8E0D2`, charcoal `#292D30`, white.
- **Type:** *Playfair Display* (headings) + *Inter* (body) via Google Fonts.
- **Motion:** smooth scrolling, IntersectionObserver fade-in / slide-up reveals, hover transitions,
  mobile menu transitions, WhatsApp pulse — all disabled under `prefers-reduced-motion`.
- **Breakpoints:** `1024px`, `900px`, `820px`, `700px`, `560px` (responsive desktop / tablet / mobile).
