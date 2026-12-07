# ARMA EXIM — Single-Page Website

Premium, responsive single-page website for **ARMA EXIM** (Import & Export — *Global Trade Better Tomorrow*), built with **React.js** and **pure custom CSS** (no CSS frameworks).

## Quick start

```bash
npm install
npm run dev      # local development server
npm run build    # production build → dist/
npm run preview  # serve the production build
npm run lint     # oxlint
```

## Tech stack

- React 19 (functional components + hooks)
- Vite 8
- Lucide React icons
- Pure custom CSS (per-section stylesheets in `src/styles/`)
- Google Fonts: **Playfair Display** (headings) + **Inter** (body)

## Structure

```text
src/
├── components/          # One independent component per page section
│   ├── Navbar.jsx       # Sticky nav: transparent → solid, scroll-spy, mobile menu
│   ├── HeroSection.jsx  # Full-width hero with entrance animations
│   ├── AboutSection.jsx
│   ├── ProductSection.jsx / ProductCard.jsx / ProductModal.jsx
│   ├── WhyChooseUs.jsx
│   ├── TradeProcess.jsx # 5-step timeline (horizontal → vertical on mobile)
│   ├── VisionSection.jsx
│   ├── Testimonials.jsx # Invitation only — no fabricated reviews
│   ├── ContactSection.jsx / InquiryForm.jsx
│   ├── Footer.jsx
│   ├── WhatsAppButton.jsx  # Floating pulse button
│   └── Logo.jsx         # Reusable wordmark (navbar + footer)
├── data/products.js     # Product catalogue + business contact data
├── hooks/useReveal.js   # Intersection Observer scroll reveals
└── styles/              # global.css + one stylesheet per section
```

## Behaviour notes

- **Inquiry flow** — no backend/email service is configured, so a valid form
  submission opens WhatsApp (`wa.me/917020692104`) with the details pre-filled
  and shows an honest status message (never a fake success). An email
  (`mailto:`) fallback link is always available.
- **Product inquiries** — every product card opens a detail modal; the modal's
  WhatsApp button includes the product name, and "Send Inquiry" scrolls to the
  contact form with the product dropdown pre-selected.
- **Testimonials** — no genuine reviews were supplied, so the section shows an
  invitation to connect. Swap in a real carousel when reviews exist.
- **Animations** — scroll reveals, staggered cards, hover zooms, sticky navbar
  transition, modal/menu transitions; all disabled under
  `prefers-reduced-motion: reduce`.
- **SEO** — single H1, semantic sections, Open Graph + Twitter meta,
  JSON-LD `Organization`, descriptive alt text, lazy-loaded images.

## Replacing placeholder assets

The supplied Google Drive files (logo + business image) require sign-in and
could not be fetched automatically. Verified stock photography from
Wikimedia Commons (CC BY / CC BY-SA / Public Domain — credited in the footer)
is used as a placeholder. To swap in the real assets:

| Asset | Replace file | Notes |
| --- | --- | --- |
| Company logo | `public/images/logo.png` | Then follow the comment in `src/components/Logo.jsx` |
| Business image | `public/images/about.jpg` | Used in the About section |
| Product photos | `public/images/{rice,spices,fabrics,surgical,packaging,cookies}.jpg` | Keep a consistent 3:2 crop |

Product specifications stay editable in `src/data/products.js`
(`details: []` array) so verified information can be added later.

## Verification scripts

```bash
npm run preview &                     # serve dist/ on :4173 first
node scripts/e2e-check.mjs            # 16 interaction tests (modal, form, nav, mobile menu)
node scripts/responsive-check.mjs     # horizontal-overflow check at 9 widths
node scripts/screenshots.mjs          # captures screenshots/ for review
```
