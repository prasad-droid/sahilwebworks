// ==========================================================================
// PRODUCT CATALOGUE
// --------------------------------------------------------------------------
// Product groups / names come from the client brief (Homepage.docx and
// Products.docx). Photos supplied in "Site Changes/Images/Import Products"
// are loaded automatically from src/assets/products/<slug>/.
//
// Products with no supplied photo render a branded placeholder until the
// client delivers images — see <ProductGallery />.
// ==========================================================================

const IMAGES = import.meta.glob("../assets/products/**/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  import: "default",
});

export function imagesFor(slug) {
  const prefix = `../assets/products/${slug}/`;
  return Object.keys(IMAGES)
    .filter((key) => key.startsWith(prefix))
    .sort()
    .map((key) => IMAGES[key]);
}

// --------------------------------------------------------------------------
// Groups
// --------------------------------------------------------------------------

export const INDIAN_GROUPS = [
  {
    id: "fresh-fruits",
    title: "Fresh Fruits",
    items: ["bananas", "pomegranates", "mangoes", "grapes"],
  },
  {
    id: "fresh-vegetables",
    title: "Fresh Vegetables",
    items: ["onions", "ginger", "green-chilli", "tomatoes", "okra"],
  },
  {
    id: "indian-spices",
    title: "Indian Spices",
    items: [
      "green-cardamom",
      "cloves",
      "cinnamon",
      "turmeric",
      "black-pepper",
      "red-chilli",
      "cumin-seeds",
      "fennel-seeds",
    ],
  },
  {
    id: "other-products",
    title: "Other Products",
    items: ["sweet-corn", "maize", "semi-husked-coconut", "raisins"],
  },
];

export const IMPORTED_GROUP = {
  id: "imported-dry-fruits",
  title: "Dry Fruits",
  items: [
    "cashew-in-shell",
    "cashew-kernels",
    "almonds-in-shell",
    "almonds-kernels",
    "pistachios-in-shell",
    "pistachios-kernels",
    "walnuts-in-shell",
    "walnuts-kernels",
    "dried-figs",
    "dates-soft",
    "dry-dates",
    "saffron",
  ],
};

// Display names exactly as written in the client brief.
const NAMES = {
  bananas: "Bananas",
  pomegranates: "Pomegranates",
  mangoes: "Mangoes",
  grapes: "Grapes",
  onions: "Onions",
  ginger: "Ginger",
  "green-chilli": "Green Chilli",
  tomatoes: "Tomatoes",
  okra: "Okra",
  "green-cardamom": "Green Cardamom",
  cloves: "Cloves",
  cinnamon: "Cinnamon",
  turmeric: "Turmeric",
  "black-pepper": "Black Pepper",
  "red-chilli": "Red Chilli",
  "cumin-seeds": "Cumin Seeds",
  "fennel-seeds": "Fennel Seeds",
  "sweet-corn": "Sweet Corn",
  maize: "Maize",
  "semi-husked-coconut": "Coconut (Semi Husked)",
  raisins: "Raisins",
  "cashew-in-shell": "Cashew (In Shell)",
  "cashew-kernels": "Cashew (Kernels - Whole)",
  "almonds-in-shell": "Almonds (In Shell)",
  "almonds-kernels": "Almonds (Kernels)",
  "pistachios-in-shell": "Pistachios (In Shell)",
  "pistachios-kernels": "Pistachios (Kernels)",
  "walnuts-in-shell": "Walnuts (In Shell)",
  "walnuts-kernels": "Walnuts (Kernels)",
  "dried-figs": "Dried Figs",
  "dates-soft": "Dates (Soft / Wet)",
  "dry-dates": "Dry Dates (Kharik / Chuara)",
  saffron: "Saffron",
};

// --------------------------------------------------------------------------
// Specifications shown on the Products page cards.
// Add an entry per product as its specification sheet is confirmed.
// --------------------------------------------------------------------------

const SPECS = {
  bananas: [
    { label: "Variety", value: "G9 Cavendish" },
    { label: "Grade", value: "Super Premium" },
    { label: "Maturity", value: "70-80% Mature Green" },
    { label: "Colour", value: "Green/Dark Green" },
    { label: "Fruit Length", value: "18-25 cm" },
    { label: "Hands", value: "4, 5, 6, 7" },
    { label: "Box", value: "5 Ply Box-3 Ply Lid, All around 5 Ply" },
    { label: "Box Dimensions", value: "500 x 300 x 200 mm" },
    { label: "Sachets", value: "Ethylene Absorbent Small Packets" },
    { label: "Brand", value: "Brand Sticker" },
    { label: "Rubber Band", value: "To seal liner bags" },
    { label: "Air Remove", value: "Vacuum/Manual" },
  ],
};

// Products without a confirmed spec sheet still show the same table shape,
// using catalogue-level information instead of empty rows.
export function specsFor(product) {
  const specs = product?.specs;
  if (specs?.length) return specs;

  return [
    { label: "Origin", value: product?.origin || "India" },
    { label: "Category", value: product?.groupTitle || "Agro Commodities" },
    {
      label: "Packaging",
      value:
        product?.packaging ||
        "Customized export packaging as per buyer requirement",
    },
    {
      label: "Quality",
      value: "Farm inspection, grading, cleaning & hygienic packing",
    },
    { label: "MOQ / Lead Time", value: "Available on request" },
  ];
}

function build(slug, origin, groupTitle, groupId) {
  return {
    slug,
    name: NAMES[slug],
    origin,
    groupTitle,
    groupId,
    images: imagesFor(slug),
    specs: SPECS[slug] || [],
  };
}

const indian = INDIAN_GROUPS.flatMap((group) =>
  group.items.map((slug) => build(slug, "Indian Origin", group.title, group.id))
);

const imported = IMPORTED_GROUP.items.map((slug) =>
  build(slug, "Imported & Processed in India", IMPORTED_GROUP.title, IMPORTED_GROUP.id)
);

export const INDIAN_PRODUCTS = indian;
export const IMPORTED_PRODUCTS = imported;

export const PRODUCTS = [...indian, ...imported];

export const PRODUCT_BY_SLUG = Object.fromEntries(
  PRODUCTS.map((p) => [p.slug, p])
);

export function findProduct(slug) {
  return PRODUCT_BY_SLUG[slug];
}
