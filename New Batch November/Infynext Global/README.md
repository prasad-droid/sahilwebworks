# Infynext Global Solutions — Kitty-fy Cat Litter

A modern, fully responsive **single-page React e-commerce website** for Infynext Global
Solutions, a pet-products business serving cat owners and pet owners across India.

Built with **React 18 + Vite** and **hand-written CSS only** — no Tailwind, Bootstrap,
Material UI or any other CSS framework.

---

## Quick start

```bash
npm install
npm run dev      # local dev server → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

---

## Project structure

```text
public/
├── images/                     ← every website image lives here
│   ├── kitty-fy-product.svg    ← product shot (temporary, replaceable)
│   ├── hero-cat.jpg
│   ├── about-cat.jpg
│   ├── product-info-cat.jpg
│   ├── pets-together.jpg
│   ├── cat-stairs.jpg
│   └── og-cover.jpg            ← social share image
├── favicon.svg
├── robots.txt
└── sitemap.xml

src/
├── components/
│   ├── Navbar.jsx              sticky nav + mobile hamburger menu
│   ├── Hero.jsx                product-focused hero
│   ├── About.jsx               company introduction
│   ├── FeaturedProduct.jsx     Kitty-fy product card (main sales section)
│   ├── WhyChooseUs.jsx         4 benefit cards
│   ├── ProductInformation.jsx  editable accordion of product details
│   ├── Testimonials.jsx        reviews (empty until real reviews arrive)
│   ├── Contact.jsx             contact details, map, validated enquiry form
│   ├── Footer.jsx
│   ├── CartDrawer.jsx          slide-in shopping cart
│   ├── BackToTop.jsx
│   └── Logo.jsx                brand logo (swap for the official file)
│
├── styles/                     one stylesheet per component
│   ├── global.css              design tokens, base styles, shared utilities
│   ├── Logo.css  Navbar.css  Hero.css  About.css  FeaturedProduct.css
│   ├── WhyChooseUs.css  ProductInformation.css  Testimonials.css
│   ├── Contact.css  Footer.css  CartDrawer.css  BackToTop.css
│
├── context/CartContext.jsx     cart state (persisted in localStorage)
├── data/
│   ├── assets.js               ← image registry (swap files here)
│   ├── products.js             ← product catalogue (add products here)
│   ├── content.js              ← business contact details / nav links
│   └── sections.js             ← editable copy for every section
├── hooks/useReveal.js          scroll-triggered fade/slide animations
├── utils/scroll.js             smooth-scroll helpers
├── App.jsx  App.css  main.jsx
└── scripts/shoot.mjs           optional screenshot QA tool
```

---

## ⚠️ Client image assets (Google Drive)

The six Google Drive links supplied for this project (3 logo files + 3 business/product
photos) **require Google sign-in and could not be downloaded**, so every image currently in
`public/images/` is a **temporary stand-in**.

### Replacing the images

1. Download the official files from the client's Google Drive.
2. Drop them into `public/images/`, keeping (or renaming) the file names.
3. If you rename a file, update the matching entry in `src/data/assets.js` — **no component
   needs to change**.

| Current file | Used in | Replace with |
| --- | --- | --- |
| `kitty-fy-product.svg` | Featured Product, Hero, Cart | Official Kitty-fy product photograph (`.jpg`/`.png`/`.webp`) |
| `hero-cat.jpg` | Hero | Client lifestyle photo |
| `about-cat.jpg` | About Us | Client photo |
| `product-info-cat.jpg` | Product Information | Client photo |
| `pets-together.jpg` | Why Choose Us | Client photo |
| `cat-stairs.jpg` | Testimonials empty state | Client photo |
| `og-cover.jpg` | Social share preview | 1200 × 630 brand banner |

The **logo** is drawn inline in `src/components/Logo.jsx`. To use the official logo, replace
the contents of that component with:

```jsx
<img src="/images/official-logo.png" alt="Infynext Global Solutions" />
```

Photos are never stretched: every image uses `object-fit: cover` (or `contain` for the
product shot) inside a fixed-ratio frame, so important product detail is never cropped
unintentionally.

---

## Editing content (nothing is invented — nothing needs code changes)

| What to update | File |
| --- | --- |
| Phone, WhatsApp, email, address | `src/data/content.js` |
| **Product price** (currently `null`) | `src/data/products.js` → `price` |
| **Product specifications** (weight, fragrance, material, pack sizes…) | `src/data/products.js` → `specs[]` (each `value` is `null`) |
| Product overview / usage / details / pack sizes / care | `src/data/sections.js` → `productInformation[]` |
| About copy, benefit cards | `src/data/sections.js` |
| **Customer reviews** (currently `[]`) | `src/data/sections.js` → `testimonials` |
| Add more products later | `src/data/products.js` → push to `products` |

### Rules already enforced by the code

- **No price is displayed** while `price` is `null`; the cart shows *“Price on request”* and
  the subtotal stays honest instead of showing a made-up total.
- **No product specification** is displayed while `value` is `null` — a clearly marked
  *“To be updated”* placeholder appears instead.
- **No fake testimonials.** With `testimonials: []` the section renders a
  *“Customer reviews coming soon”* state. Adding a real review object is all it takes to
  publish it:

```js
export const testimonials = [
  { name: 'Customer name', rating: 5, photo: '', review: 'Verified review text' },
];
```

---

## E-commerce functionality

**Working on the frontend today**

- Add to cart · remove from cart · increase / decrease quantity
- Live cart badge count + cart summary
- Cart persists across refreshes (`localStorage`)
- Cart drawer with focus trap, ESC to close, scroll lock
- **Buy Now** → adds the item and opens the cart
- **Order on WhatsApp** → sends the full cart (items, quantities, subtotal) to
  `+91 7218943323` as a pre-filled message
- **Enquire on WhatsApp** from the product, product-information and contact sections
- Click-to-call phone link, email link, Google Maps link + embedded map
- Contact form with full validation and clear success/error feedback

**Integration-ready (intentionally not faked)**

| Feature | State | To activate |
| --- | --- | --- |
| Checkout / payment | Button present, clearly labelled as not yet connected | Wire `Proceed to Checkout` in `src/components/CartDrawer.jsx` to Razorpay/Stripe/Cashfree or a commerce backend |
| Form submission | Handing the enquiry to WhatsApp/email; the UI states this plainly | Point the submit handler in `src/components/Contact.jsx` at Formspree/Netlify Forms/your API, then replace the notice with a real success message |
| Product structured data | **Not emitted** | Add `Product` JSON-LD to `index.html` only once price and specifications are verified |

---

## SEO

- **Title:** `Infynext Global Solutions | Kitty-fy Cat Litter & Pet Products`
- **Meta description:** `Explore Kitty-fy Cat Litter by Infynext Global Solutions. Shop pet products online and connect with us for enquiries and orders across India.`
- Open Graph + Twitter card metadata, `og-cover.jpg` share image
- Semantic HTML (`header` / `main` / `section` / `footer`), single `h1`, ordered headings
- Descriptive `alt` text on every image
- `Organization` JSON-LD with the verified name, phone, email and address
- `robots.txt`, `sitemap.xml`, canonical link, `lang="en"`, skip link, visible focus states

> **Before launch:** replace `https://infynextglobalsolutions.example/` in `index.html`,
> `public/robots.txt` and `public/sitemap.xml` with the real domain.

---

## Design system

Defined in `src/styles/global.css`:

- **Palette:** soft cream `#fbf7ef`, white, warm beige `#eadcc6`, muted green `#5f9070`,
  subtle charcoal `#26221e`, soft amber accent `#e7a13b`
- **Type:** *Outfit* (headings) + *DM Sans* (body) via Google Fonts, large and readable
- Rounded product cards, soft layered shadows, consistent 8-point spacing
- **Motion:** smooth scrolling, IntersectionObserver fade-in/slide-up reveals, card and
  button hover transitions, animated cart drawer, animated mobile menu — all disabled under
  `prefers-reduced-motion`
- Breakpoints: `960px`, `940px`, `860px`, `640px`, `560px`, `480px` (mobile-first)

---

## Visual QA (optional)

A headless-Chrome screenshot tool is included for regression checks:

```bash
npm run dev                # in one terminal
node scripts/shoot.mjs     # in another → writes shots/*.png
```

Requires Google Chrome at the default Windows path (edit `CHROME` in
`scripts/shoot.mjs` otherwise).

---

## Licence note

Temporary photographs are sourced from Unsplash for layout purposes only and must be
replaced with the client's own imagery before the site goes live.
