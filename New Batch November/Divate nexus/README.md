# DIVATE NEXUS — Website

Premium single-page React website for **DIVATE NEXUS** ("Quality Beyond Borders"), an India-based
merchant export company specialising in sourcing and exporting Indian Jaggery Powder, with a focus
on African markets and international bulk buyers.

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Structure

- `src/components/` — one reusable component per section
  (Header, Hero, About, Product, Services, Markets, WhyChoose, Process,
  Testimonials, Contact, Footer, WhatsAppFloat, plus Logo / Reveal / Icons helpers)
- `src/data/site.js` — central contact details, WhatsApp links and nav items
- `src/index.css` — the entire custom CSS design system (no CSS frameworks)
- `public/assets/` — product photography used on the site

## Design

- Palette: Deep Brown `#493020` · Jaggery Gold `#C58A32` · Warm Cream `#FAF5E9` ·
  Forest Green `#315B43` · Charcoal `#292724`
- Headings: Fraunces (serif) · Body: Manrope, with Noto Sans Devanagari for the Marathi nav labels
- Fully responsive (desktop / tablet / mobile), scroll-reveal animations, sticky header
  with scroll-spy, and a floating WhatsApp button

## Enquiry form

There is no backend. On submit (after validation) the form opens WhatsApp
(`https://wa.me/919272172626`) with the buyer's details pre-filled — the visitor presses
send there to complete the enquiry. The form states this honestly and stores nothing.

## Assets & licences

- **Logo:** wired to the supplied Google Drive file
  (`src/data/site.js` → `LOGO_DRIVE_URL`). The Drive files are currently **not publicly
  shared** (they redirect to a Google sign-in), so the header/footer automatically show a
  branded fallback mark instead of a broken image. Once the Drive file is shared as
  "Anyone with the link", the real logo appears with no code change.
- **Photography** (Wikimedia Commons, credited in the footer): jaggery powder close-up by
  Thamizhpparithi Maari (CC BY-SA 3.0), traditional jaggery making by Ezhuttukari
  (CC BY-SA 3.0), jaggery pieces by Mangosapiens (CC BY-SA 4.0), bulk jaggery by
  Giridhar Appaji Nag Y (CC BY 2.0). Replace with the company's own product photography
  (and the supplied Drive product image, once publicly shared) whenever available.
