# SAHYADRIRAJ GLOBAL — Premium Single-Page Website

A React + Vite single-page website built with separate reusable components and custom CSS only (no CSS framework).

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Structure

- `src/components/` — one component per website section, plus `ProductCard` and `BackToTop`
- `src/styles/` — custom stylesheets for each area of the site
- `src/data/content.js` — editable site copy, product categories, services, FAQs and market data
- `src/assets/images/` — optimized copies of the photographs supplied with the project

## Enquiry form

The form validates all required fields and then opens the visitor's own email app or WhatsApp with the enquiry details prefilled. No data is sent to or stored by a server. To connect a backend or email service later, update `handleEmailSubmit` and `handleWhatsApp` in `src/components/Contact.jsx`.
