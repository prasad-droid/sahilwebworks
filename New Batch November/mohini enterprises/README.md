# Mohini Enterprises — Website

**Quality You Can Trust**

A premium, fully responsive single-page React website for **Mohini Enterprises**, a natural
food products brand specializing in **Desi Cow Ghee** and **Organic Honey**.

## Tech Stack

- **React 19** (functional components + hooks)
- **Vite 8** (dev server & production build)
- **100% hand-written CSS** — no Tailwind, Bootstrap, MUI, or any CSS framework/library
- Google Fonts: *Playfair Display* (headings) + *Poppins* (body)
- Semantic HTML5, Intersection Observer scroll reveals, `prefers-reduced-motion` support

## Getting Started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build (outputs to dist/)
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx       # Sticky nav, transparent→solid, mobile hamburger
│   ├── Hero.jsx         # Split hero with entrance animations
│   ├── BrandHighlights.jsx
│   ├── About.jsx        # Editorial two-column about section
│   ├── MissionVision.jsx
│   ├── OurValues.jsx
│   ├── Products.jsx
│   ├── ProductCard.jsx  # Card with WhatsApp enquiry CTA
│   ├── WhyChooseUs.jsx
│   ├── Testimonials.jsx # Placeholder — real reviews pending
│   ├── Contact.jsx
│   ├── EnquiryForm.jsx  # Validated form + WhatsApp fallback
│   ├── Footer.jsx
│   ├── WhatsAppButton.jsx  # Floating WhatsApp button
│   ├── BackToTop.jsx
│   └── Reveal.jsx       # Intersection Observer reveal wrapper
├── data/
│   └── products.js      # Product catalogue (add new products here)
├── assets/
│   ├── images/          # Optimized local product imagery
│   └── logo/
├── styles/              # Custom CSS (global + per-section)
│   ├── global.css
│   ├── header.css
│   ├── hero.css
│   ├── highlights.css
│   ├── about.css
│   ├── mission-vision.css
│   ├── our-values.css
│   ├── products.css
│   ├── features.css
│   ├── testimonials.css
│   ├── contact.css
│   └── footer.css
├── App.jsx
└── main.jsx
```

## Key Features

- Sticky header: transparent over the hero, solid with blur on scroll
- Smooth scrolling navigation with section IDs (`#home`, `#about`, `#products`,
  `#why-choose-us`, `#testimonials`, `#contact`)
- Responsive mobile hamburger menu with animated open/close
- Hero entrance animations + scroll-triggered reveal animations (Intersection Observer)
- Product card hover effects with image zoom
- Per-product WhatsApp enquiry buttons (`wa.me/919307047921`) with pre-filled messages
- Enquiry form with required/email/phone validation and a WhatsApp fallback submission
- Floating WhatsApp button + back-to-top button
- `prefers-reduced-motion` respected throughout
- SEO: meta title/description, Open Graph, Twitter card, JSON-LD Organization data,
  semantic HTML and proper heading hierarchy

## Adding a New Product

Add an entry to `src/data/products.js`:

```js
{
  id: 'unique-id',
  name: 'Product Name',
  tagline: 'Short Tagline',
  description: 'Short description…',
  image: productImage,          // import from ../assets/images/
  imageAlt: 'Descriptive alt text',
  highlights: ['Point one', 'Point two'],
  whatsappMessage: (productName) =>
    `Hello Mohini Enterprises, I am interested in your ${productName}. Please share the product details, pricing, and availability.`,
}
```

The card, grid layout, and WhatsApp enquiry link update automatically.

## Contact Channels

| Channel  | Value                        |
| -------- | ---------------------------- |
| Phone    | `tel:+918999738779`          |
| WhatsApp | `https://wa.me/919307047921` |
| Email    | `mailto:ingalevijay6419@gmail.com` |

## Image Credits

The official business photographs were not publicly accessible (Google Drive login
required), so freely-licensed imagery from Wikimedia Commons is used as a stand-in. All
images are CC BY-SA and credited in the footer:

- [Desi ghee.JPG](https://commons.wikimedia.org/wiki/File:Desi_ghee.JPG) — Hartej.hundal (CC BY-SA 4.0)
- [Desi ghee1.JPG](https://commons.wikimedia.org/wiki/File:Desi_ghee1.JPG) — Hartej.hundal (CC BY-SA 4.0)
- [Organic Honey.jpg](https://commons.wikimedia.org/wiki/File:Organic_Honey.jpg) — Gaurav Dhwaj Khadka (CC BY-SA 4.0)
- [Organic Honey (2).JPG](https://commons.wikimedia.org/wiki/File:Organic_Honey_(2).JPG) — Skrissh2013 (CC BY-SA 3.0)

Replace these with the business's own photographs in `src/assets/images/` when available.
Images are optimized with `optimize-images.mjs` (sharp: max 1600px wide, quality 80).

## Testimonials

No genuine customer testimonials were provided, so the section renders a neutral
placeholder instead of fabricated reviews. Drop real testimonials into
`src/data/testimonials.js` (or update `Testimonials.jsx`) when they become available.
