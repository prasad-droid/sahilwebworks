import { ASSETS } from './assets.js';

/**
 * ---------------------------------------------------------------------------
 * PRODUCT CATALOGUE
 * ---------------------------------------------------------------------------
 * This is the single source of truth for every product shown on the website.
 * New pet products can be added by pushing another object to `products` — the
 * Featured Product section and the cart already work against this shape.
 *
 * IMPORTANT — verified information only:
 * `price` is deliberately `null` until Infynext Global Solutions confirms the
 * selling price. While it is null the website will NOT display a price, and the
 * cart will show "Price on request" instead of a fake total.
 *
 * `specs` entries are editable placeholders. Do NOT fill them in with guesses —
 * add only manufacturer-confirmed details (weight, fragrance, material, etc.).
 * ---------------------------------------------------------------------------
 */

export const products = [
  {
    id: 'kitty-fy-cat-litter',
    name: 'Kitty-fy Cat Litter',
    shortName: 'Kitty-fy',
    category: 'Cat Care',
    featured: true,
    image: ASSETS.kittyFyProduct,
    // Alt text is descriptive for screen readers and search engines.
    imageAlt: 'Kitty-fy Cat Litter pack by Infynext Global Solutions',
    gallery: [ASSETS.kittyFyProduct],
    tagline: 'Everyday cat litter for a cleaner, more comfortable space for your cat.',
    description:
      'Kitty-fy Cat Litter is our featured cat-care product, brought to you by Infynext Global Solutions. It is designed for the everyday needs of cat owners who want a simple, convenient way to shop for pet products online.',
    // Set to a number (in ₹) only once the real price is confirmed.
    price: null,
    comparePrice: null,
    currency: '₹',
    inStock: true,
    // Pack sizes stay empty until confirmed — nothing is invented here.
    packSizes: [],
    // Editable, unverified specification placeholders.
    specs: [
      { label: 'Product weight', value: null },
      { label: 'Fragrance', value: null },
      { label: 'Material / composition', value: null },
      { label: 'Available pack sizes', value: null },
      { label: 'Country of origin', value: null },
    ],
    // Plain, non-technical highlights that describe the shopping experience
    // rather than unverified product performance.
    highlights: [
      'Featured product from Infynext Global Solutions',
      'Made for everyday cat-care routines',
      'Available to order online across India',
    ],
    enquireOnWhatsApp: true,
  },
];

export const featuredProduct = products.find((p) => p.featured) || products[0];

/** Format a price, or return null when no verified price exists. */
export function formatPrice(product) {
  if (!product || product.price === null || product.price === undefined) return null;
  return `${product.currency || '₹'}${Number(product.price).toLocaleString('en-IN')}`;
}
