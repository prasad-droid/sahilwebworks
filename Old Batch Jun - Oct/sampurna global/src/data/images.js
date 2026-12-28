/**
 * Local apparel assets for Sampurnm Global.
 * ------------------------------------------------------------------
 * All images live in src/assets and are imported via import.meta.glob so
 * Vite can optimise and fingerprint them for production. They currently
 * serve as sample imagery — replace with verified company photography once
 * the official catalogue is supplied.
 *
 * import.meta.glob is used instead of static imports because several asset
 * filenames contain spaces and apostrophes that confuse the bundler's
 * specifier resolution.
 */

const assets = import.meta.glob("../assets/*.png", { eager: true });

/**
 * Resolve an asset URL by its filename (case-insensitive).
 * Normalises curly apostrophes (’) to straight apostrophes (') so
 * lookups match regardless of which form the filename uses on disk.
 */
const normalize = (s) => s.toLowerCase().replace(/’/g, "'");

const resolve = (filename) => {
  const key = Object.keys(assets).find(
    (k) => normalize(k.split("/").pop()) === normalize(filename)
  );
  return key ? assets[key].default : null;
};

// Section imagery
export const sectionImages = {
  hero: resolve("Two Men in Colorful Casual T-Shirts.png"),
  aboutMain: resolve("Modern Menswear Catalog Showcase.png"),
  aboutSub: resolve("Studio Portrait_ Yellow Tee and Aqua Tank.png"),
  export: resolve("Gray Zip-Up Hoodie Tracksuit Model.png"),
  globalBackground: resolve("Split-Panel Blue Outfit Fashion Models.png"),
};

// Category images
export const categoryImages = {
  mens: resolve("Side-by-Side Men's T-Shirt Portraits.png"),
  womens: resolve("Smiling Girl in Green Casual Outfit.png"),
  unisex: resolve("Raglan Tee Duo in Studio White.png"),
  casual: resolve("Beige Joggers and Navy Sneakers.png"),
  printed: resolve("Black Hoodie Fashion Portrait.png"),
  custom: resolve("Cheerful Boy Adjusting Navy Cap.png"),
  bulk: resolve("Split-Panel Casualwear Catalog Models.png"),
  export: resolve("Dual Model Casualwear Studio Portrait.png"),
};

// Product images
export const productImages = {
  "sg-001": resolve("Pastel Pink Hoodie Fashion Portrait.png"),
  "sg-002": resolve("Lavender Tee and Black Jeans Portrait.png"),
  "sg-003": resolve("Split-Panel Casual Menswear Catalog.png"),
  "sg-004": resolve("Side-by-Side Beige Jogger Lookbook.png"),
  "sg-005": resolve("Split-Style Menswear Tank Top Catalog.png"),
  "sg-006": resolve("Children's Hoodie Catalog Portrait.png"),
  "sg-007": resolve("Athletic Duo with Soccer Ball.png"),
  "sg-008": resolve("Sporty Trio in a Bright Studio.png"),
};

// Gallery images
export const galleryImagesLocal = [
  { id: "g1", src: resolve("ChatGPT Image Jun 19, 2026, 06_37_51 PM.png"), alt: "Sample apparel imagery" },
  { id: "g2", src: resolve("ChatGPT Image Jun 19, 2026, 06_41_10 PM.png"), alt: "Sample apparel imagery" },
  { id: "g3", src: resolve("ChatGPT Image Jun 19, 2026, 06_43_39 PM.png"), alt: "Sample apparel imagery" },
  { id: "g4", src: resolve("ChatGPT Image Jun 19, 2026, 06_47_10 PM.png"), alt: "Sample apparel imagery" },
  { id: "g5", src: resolve("ChatGPT Image Jun 19, 2026, 06_52_07 PM.png"), alt: "Sample apparel imagery" },
  { id: "g6", src: resolve("ChatGPT Image Jun 19, 2026, 06_53_22 PM.png"), alt: "Sample apparel imagery" },
  { id: "g7", src: resolve("ChatGPT Image Jun 19, 2026, 06_55_35 PM.png"), alt: "Sample apparel imagery" },
  { id: "g8", src: resolve("Sweet Baby in White Onesie.png"), alt: "Sample apparel imagery" },
];
