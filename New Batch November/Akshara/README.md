# AKSHARA NOVAA EXIM — Website

Premium single-page React website for **AKSHARA NOVAA EXIM** (Terry Towels & Ladies Garments exporter, Pandharpur, Maharashtra).
Built with React + Vite and **custom CSS only** — no Bootstrap/Tailwind or other CSS frameworks.

## Run it

```bash
npm install
npm run dev      # development server
npm run build    # production build (dist/)
npm run preview  # preview the production build
```

## Project structure

```
index.html                  SEO meta, title, JSON-LD, fonts
public/assets/              All images (see below)
src/
  App.jsx                   Page assembly + enquiry-list state
  styles.css                All custom CSS (brand palette, responsive)
  data/
    site.js                 Phone/email/WhatsApp, nav, social links  ← edit contacts here
    products.js             Product catalogue + gallery data        ← edit products here
  components/
    Header.jsx  Hero.jsx  About.jsx  Products.jsx  Gallery.jsx
    Services.jsx  WhyChoose.jsx  TargetCustomers.jsx  GlobalMarket.jsx
    Testimonials.jsx  Contact.jsx  Footer.jsx
    EnquiryDrawer.jsx  FloatingButtons.jsx  Reveal.jsx  Icons.jsx
```

## Images used

**Supplied by the company (in this folder, copied to `public/assets/`):**

| File in folder | Used as | Asset |
|---|---|---|
| `product 1.jpg` | Hero main + product card + gallery | `terry-white-hanging.jpg` |
| `Product 2.jpg` | Product card + category + gallery | `terry-striped-folded.jpg` |
| `product 3.jpg` | About + product card + gallery | `terry-white-folded.jpg` |

**Ladies Garments visuals:** no garment photographs were in the folder (all three supplied
photos are Terry Towels), so professional stock catalogue imagery was downloaded locally into
`public/assets/` (`garments-*.jpg`, `towels-bathroom.jpg`). Replace these files with actual
product photographs whenever available — just keep the same file names, or update the paths
in `src/data/products.js`.

**Logo:** the supplied Google Drive logo link currently requires Google sign-in (the files are
not publicly shared), so it could not be downloaded. A clean brand SVG ships at
`public/assets/logo.svg`. To use the official logo, either make the Drive file public
("Anyone with the link can view") and re-download it, or drop the original file into
`public/assets/logo.png` and change `logo` in `src/data/site.js` to `/assets/logo.png`.

## Editing guide

- **Contact details / WhatsApp / socials:** `src/data/site.js`
  Social URLs are intentionally blank (icons stay hidden) until verified official profile
  links are supplied — add the URLs there and the footer icons appear automatically.
- **Products:** `src/data/products.js` — add/edit objects in `PRODUCTS`; the grid, filters,
  detail modal, gallery and enquiry list update automatically. Do not add invented specs,
  prices or certifications; `specs: []` shows "shared on enquiry".
- **Testimonials:** `src/components/Testimonials.jsx` — currently an honest "coming soon"
  state. Add verified feedback (quote, name, company, location) to the `TESTIMONIALS`
  array and cards render automatically.
- **Enquiry flow:** "Add to Enquiry" builds a list (saved in the browser) that can be sent
  as one WhatsApp message or included in the contact form. No checkout/payment exists.
  The contact form validates inputs, then opens WhatsApp (or email) with the enquiry
  pre-filled — **nothing is stored on the website**; a working backend/email integration
  would be needed for silent server-side delivery.

## Features

- Sticky header with scroll-spy, bilingual EN/MR nav, mobile hamburger menu
- Hero split layout with supplied towel photography + garment imagery
- Filterable product catalogue, product detail modal, quantity-for-enquiry
- Gallery with category filter + keyboard-accessible lightbox (arrows/Esc)
- Services, Why Choose Us, target buyers, animated dotted world map (India highlighted)
- Enquiry form with validation → WhatsApp/email delivery
- Floating WhatsApp button (all pages) + enquiry-list drawer & sticky bar
- Scroll-reveal animations (respects `prefers-reduced-motion`), SEO meta + JSON-LD
