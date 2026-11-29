# SRINIVAS TRADECORE — Premium Agricultural Export Website

A production-ready, single-page React website for SRINIVAS TRADECORE, an India-based merchant export company.

The site is built with functional React components, custom CSS only, Lucide React icons, responsive layouts, smooth scrolling, scroll-reveal animations, an FAQ accordion, a validated product enquiry form, WhatsApp/email integrations and a back-to-top control.

## Quick start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

Production build:

```bash
npm run build
npm run preview
```

The optimised build is written to `dist/`.

## Project structure

```text
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Products.jsx
    ProductCard.jsx
    WhyChooseUs.jsx
    Services.jsx
    VisionAmbition.jsx
    GlobalBuyers.jsx
    QualityCommitment.jsx
    TradeProcess.jsx
    Testimonials.jsx
    FAQ.jsx
    Contact.jsx
    Footer.jsx
    BackToTop.jsx
  data/site.js
  hooks/useScrollReveal.js
  styles/
    global.css          Design tokens, typography, buttons, reveal states
    navbar.css
    hero.css
    about.css
    products.css
    whyChooseUs.css
    services.css
    visionAmbition.css
    globalBuyers.css
    qualityCommitment.css
    tradeProcess.css
    testimonials.css
    faq.css
    contact.css
    footer.css
    backToTop.css
  App.jsx
  main.jsx
public/
  images/               Locally hosted, optimised WebP stock photography
  favicon.svg
index.html              SEO title, meta description and Open Graph tags
```

## Content and functionality notes

- **Enquiry form:** The form validates all required fields and, on valid submission, opens the visitor's email application with the enquiry pre-filled. It deliberately does **not** claim a message was sent, because no backend or email service is connected. Replace the `mailto:` logic in `src/components/Contact.jsx` when a real endpoint is available.
- **Product buttons:** Every product/category enquiry button pre-fills the **Product Interested In** field in the contact form.
- **WhatsApp:** Buttons use `https://wa.me/919225338685` and include a short pre-filled message.
- **Google Maps:** No exact business location link was supplied. The contact section therefore uses a Google Maps **search** link for the company name. Replace `MAPS_SEARCH_URL` in `src/data/site.js` with the confirmed Google Maps link when available.
- **Testimonials:** A clean placeholder is shown because no verified customer reviews were supplied. No names or reviews were invented.
- **Product information:** Only confirmed product names and business information from the brief are displayed. No certifications, specifications, prices, packaging claims or export achievements were added.
- **Accessibility:** Semantic HTML, descriptive alt text, keyboard-focus styles, ARIA states on the FAQ/menu, and `prefers-reduced-motion` support.

## Photography

All photographs are free-to-use stock images from Unsplash, downloaded and converted to optimised WebP files in `public/images/`. See `IMAGE_CREDITS.md` for the source of each image. Replace the files with company-owned product photography when available while keeping the same filenames.

## Brand tokens

| Token | Value |
| --- | --- |
| Primary Forest Green | `#183F32` |
| Deep Green | `#102C24` |
| Accent Gold | `#C5A15A` |
| Warm Cream | `#F8F6EF` |
| Soft Grey | `#F1F3F0` |
| Text Dark | `#252C28` |
| Headings | Cormorant Garamond (serif) |
| Body / UI | DM Sans (sans-serif) |
