# Ujjwala Enterprises — Website

Premium single-page B2B website for **Ujjwala Enterprises**, an India-based export-oriented
merchant trading company dealing in agricultural commodities, rice and dehydrated onion
powder.

**Tagline:** Sourcing Quality. Delivering Trust.

## Tech stack

- React 19 (functional components + hooks)
- Vite 6
- Lucide React icons
- 100% hand-written CSS (no CSS frameworks)
- Google Fonts: Playfair Display (headings) + DM Sans (body)

## Getting started

```bash
npm install
npm run dev      # local development
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project structure

```
public/
  brand/            logo mark, favicon, OG cover
  images/           optimised WebP photography (+ CREDITS.md)
src/
  components/       Navbar, Hero, About, Products, ProductCard, WhyChooseUs,
                    ExportQuality, GlobalBuyers, BusinessApproach, CTASection,
                    Contact, Footer, BackToTop
  data/site.js      business details, nav links, product data
  hooks/            useScrollReveal, useActiveSection
  styles/           one CSS file per component + global.css (design tokens)
  utils/            smooth scrolling, WhatsApp link helpers
  App.jsx, main.jsx
```

## Features

- Sticky navbar — transparent over the hero, solid forest green on scroll, animated
  underline links, responsive hamburger menu
- Single-page smooth scrolling with navbar-height offset
- Scroll-reveal animations (Intersection Observer) with `prefers-reduced-motion` support
- Product "Enquire Now" buttons scroll to the contact form and preselect the product
- WhatsApp deep links, click-to-call and click-to-email
- Contact form validation with honest submission feedback
- Back-to-top button, active-section highlight, responsive layouts (desktop → mobile)

## ⚠️ Important integration notes

### 1. Contact form backend — NOT connected

The enquiry form is **not yet connected to a backend or email service**. On submit it validates
the fields and then opens the visitor's own email application with the enquiry pre-filled
(`mailto:` to `upardeshi448@gmail.com`), and the UI clearly states this.

Before claiming that enquiries are sent from the site, connect a real backend, e.g.:

- Formspree / EmailJS / Getform (no server required), or
- A custom API route (e.g. in `src/components/Contact.jsx` → `handleSubmit`)

…then replace the `mailto:` hand-off and the status message accordingly.

### 2. Client logo and photographs — placeholders in use

No client logo or product photographs were supplied with this project brief, so:

- The logo (`public/brand/logo-mark.svg`, favicon, navbar/footer mark) is a custom placeholder
  emblem — **replace it with the client's actual logo file**.
- Photography is licensed Pexels stock (see `public/images/CREDITS.md`). Replace with the
  client's actual product/business photos when supplied, and keep image ratios (4:3 product
  cards, 5:4 about image).

### 3. Content honesty

No certifications, laboratory approvals, export licences, office address, export destinations,
product specifications, MOQs, prices or testimonials are displayed — none were verified by the
client. Add them only after confirmation.

## Contact details used

- Phone / WhatsApp: +91 8767640056 (`tel:+918767640056`, `wa.me/918767640056`)
- Email: upardeshi448@gmail.com

## SEO

- Title: *Ujjwala Enterprises | Agricultural Commodities, Rice & Onion Powder Exporter*
- Meta description, Open Graph + Twitter cards, JSON-LD `Organization` schema
- One primary `H1` (hero), logical `H2`/`H3` hierarchy, descriptive `alt` text, semantic HTML5
- Add a `<link rel="canonical">` once the final domain is confirmed (`index.html`)
