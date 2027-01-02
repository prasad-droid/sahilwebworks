# ARBAB INTERNATIONAL — Website

Premium single-page React website for **ARBAB INTERNATIONAL** (Export · Import · Global Sourcing ·
International Trade). Built with React + Vite and **custom CSS only** — no Tailwind, Bootstrap or
UI frameworks.

Tagline: *Your Trusted Partner in Global Trade*

## Run it

```bash
npm install
npm run dev      # development server
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  main.jsx
  App.jsx
  index.css                  Global custom CSS design system
  data/siteData.js           ALL editable content: products, markets, values, contact config
  utils/enquiry.js           Cross-page "Enquire" helper (preselects the form + scrolls to it)
  components/
    Navbar.jsx  Hero.jsx  AboutUs.jsx  BusinessVerticals.jsx
    AgriculturalProducts.jsx  FashionJewellery.jsx  HomeDecor.jsx  GlobalSourcing.jsx
    Experience.jsx  MissionVision.jsx  CoreValues.jsx  MarketApproach.jsx
    WhyChooseUs.jsx  Commitment.jsx  BuyerEnquiry.jsx  ContactUs.jsx  Footer.jsx
    ProductCard.jsx  SectionHeading.jsx  Reveal.jsx  Icons.jsx   (reusables)
public/media/                Supplied company media (logo, décor photos, product film)
```

Products, values, services and markets are data-driven in `src/data/siteData.js` — add a product
there and it appears as a card automatically.

## Media notes (important)

- **Logo** (`public/media/logo.png`): the supplied ARBAB INTERNATIONAL logo, shown in a dark-green
  tile in the header/footer to preserve its original design and proportions.
- **Home décor photos**: the five supplied `divas*.jpg` photos are used in the Home Décor section
  and as the Commitment background (each used once):
  - `decor-pedestal-candle-holders.jpg` — Hero of the Décor gallery
  - `decor-festive-lotus-diya.jpg`, `decor-cutwork-lotus-diyas.jpg`, `decor-lotus-diyas-console.jpg` — Décor gallery
  - `decor-lotus-tealights-dark.jpg` — Commitment section background
- **Product film** (`public/media/decor-film.mp4`): the supplied `video.mp4` contained a third
  party's baked-in brand banners ("Sanchita's Creation") and phone numbers in its top/bottom
  bars. Showing it as-is would misbrand ARBAB INTERNATIONAL and publish someone else's numbers,
  so the clean centre footage was cropped, muted and web-sized (19.5 MB → ~0.9 MB). The original
  file in the project root is untouched — replace `decor-film.mp4` if you have a clean master.
- **Other categories** (port, warehouse, container ship, spices, turmeric, coconut, jewellery,
  saree, garments, tote bag): verified Unsplash stock, subject-checked for correct labelling.
  An almond photo was rejected rather than mislabelled as cashew; pepper/ginger/cashew/moringa
  cards use elegant icon tiles instead of guessed photos.

## Before go-live — please complete

1. **Verified contact details.** No email/phone/address was supplied, so none is invented.
   Add them in `src/data/siteData.js` → `CONTACT` (`email`, `phone`, `address`). They appear
   automatically in the Contact panel and footer.
2. **Live enquiry delivery.** The form validates input and, until an endpoint is connected,
   saves the enquiry on the visitor's device and says so honestly (with copy/download options)
   — it does **not** claim delivery. To receive enquiries by email:
   - Create a free form endpoint (e.g. [Formspree](https://formspree.io) or Web3Forms), or
   - Point `CONTACT.endpoint` in `src/data/siteData.js` to your backend/form service URL.
   Submissions are `POST`ed as JSON (`{...formFields, ref}`) and the UI switches to a
   "sent successfully" message automatically.
3. **Deployment.** `npm run build` outputs `dist/` — deploy that folder to any static host
   (Vercel, Netlify, hosting panel). No server code required unless you add your own endpoint.

## Content principles applied

- The ~30 years are always described as **logistics, inventory management and warehousing**
  experience; Export–Import is presented as the company's new/emerging chapter.
- Market map shows **market focus** (UAE, GCC, selected African markets), explicitly not
  existing clients or established export destinations.
- No invented certifications, clients, shipments, pricing, MOQ or product specifications.

## SEO

Title/meta description, Open Graph tags, a single H1, semantic H2/H3 hierarchy, descriptive
image alt text and lazy-loaded below-fold imagery are implemented in `index.html` and components.
