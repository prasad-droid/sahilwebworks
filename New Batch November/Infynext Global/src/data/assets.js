/**
 * Central asset registry.
 *
 * Every image used on the website is declared here so the business owner can
 * swap in the official Infynext / Kitty-fy photography without touching any
 * component code — just replace the file inside `public/images/` (or update the
 * file name below).
 *
 * NOTE: The Google Drive assets supplied by the client were not publicly
 * accessible, so the files currently in `public/images/` are temporary
 * stand-ins. See README.md > "Replacing the images".
 */
const base = import.meta.env.BASE_URL;

const img = (fileName) => `${base}images/${fileName}`;

export const ASSETS = {
  /** Temporary product shot — replace with the official Kitty-fy photograph. */
  kittyFyProduct: img('kitty-fy-product.svg'),
  /** Hero section cat photograph. */
  heroCat: img('hero-cat.jpg'),
  /** About Us section photograph. */
  aboutCat: img('about-cat.jpg'),
  /** Product information section photograph. */
  productInfoCat: img('product-info-cat.jpg'),
  /** Why choose us / pet-focused accent photograph. */
  petsTogether: img('pets-together.jpg'),
  /** Testimonials empty-state photograph. */
  catStairs: img('cat-stairs.jpg'),
  /** Social sharing cover image. */
  ogCover: img('og-cover.jpg'),
};
