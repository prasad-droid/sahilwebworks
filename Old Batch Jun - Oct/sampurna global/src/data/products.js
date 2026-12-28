/**
 * Product & category data for Sampurnm Global.
 * ------------------------------------------------------------------
 * Everything below is SAMPLE / PLACEHOLDER content for the initial build.
 * Product images now use the verified company assets in src/assets. They
 * serve as sample imagery and will be replaced with official catalogue
 * photography once it is supplied.
 *
 * TO ADD A PRODUCT: append a new object to the `products` array.
 * Unconfirmed attributes should be left as `null` so the UI hides them
 * instead of displaying invented values.
 */

import {
  categoryImages,
  productImages,
  galleryImagesLocal,
} from "./images.js";

export const productCategories = [
  {
    id: "mens",
    name: "Men's T-Shirts",
    description:
      "Contemporary men's tees across everyday, casual and premium styles. Exact styles, fabrics and fits to be confirmed.",
    image: categoryImages.mens,
  },
  {
    id: "womens",
    name: "Women's T-Shirts",
    description:
      "On-trend women's tees designed for comfort and modern styling. Availability to be confirmed with the company.",
    image: categoryImages.womens,
  },
  {
    id: "unisex",
    name: "Unisex T-Shirts",
    description:
      "Versatile unisex silhouettes suited to retail and promotional use. Details pending verification.",
    image: categoryImages.unisex,
  },
  {
    id: "casual",
    name: "Casual T-Shirts",
    description:
      "Relaxed everyday tees built for comfort and repeat wear. Confirm prints, colours and sizing with us.",
    image: categoryImages.casual,
  },
  {
    id: "printed",
    name: "Printed T-Shirts",
    description:
      "Graphic and printed tees for fashion and promotional programmes. Printing methods to be confirmed.",
    image: categoryImages.printed,
  },
  {
    id: "custom",
    name: "Custom T-Shirts",
    description:
      "Made-to-requirement tees for brands, teams and events, subject to confirmed capabilities.",
    image: categoryImages.custom,
  },
  {
    id: "bulk",
    name: "Bulk T-Shirt Supply",
    description:
      "Wholesale quantities for retailers and distributors. Discuss volumes, packing and timelines with us.",
    image: categoryImages.bulk,
  },
  {
    id: "export",
    name: "Export Orders",
    description:
      "T-shirt sourcing for international buyers. Share your destination market and requirements for a response.",
    image: categoryImages.export,
  },
];

export const products = [
  {
    id: "sg-001",
    name: "Classic Crew Neck Tee",
    category: "Men's T-Shirts",
    image: productImages["sg-001"],
    colors: null,
    fabric: null,
    sizeRange: null,
    style: "Crew neck",
    customization: null,
    moq: null,
    isPlaceholder: true,
  },
  {
    id: "sg-002",
    name: "Premium Cotton Tee",
    category: "Unisex T-Shirts",
    image: productImages["sg-002"],
    colors: null,
    fabric: null,
    sizeRange: null,
    style: null,
    customization: null,
    moq: null,
    isPlaceholder: true,
  },
  {
    id: "sg-003",
    name: "Graphic Print Tee",
    category: "Printed T-Shirts",
    image: productImages["sg-003"],
    colors: null,
    fabric: null,
    sizeRange: null,
    style: null,
    customization: null,
    moq: null,
    isPlaceholder: true,
  },
  {
    id: "sg-004",
    name: "Relaxed Fit Tee",
    category: "Casual T-Shirts",
    image: productImages["sg-004"],
    colors: null,
    fabric: null,
    sizeRange: null,
    style: "Relaxed fit",
    customization: null,
    moq: null,
    isPlaceholder: true,
  },
  {
    id: "sg-005",
    name: "Folded Jersey Collection",
    category: "Bulk T-Shirt Supply",
    image: productImages["sg-005"],
    colors: null,
    fabric: null,
    sizeRange: null,
    style: null,
    customization: null,
    moq: null,
    isPlaceholder: true,
  },
  {
    id: "sg-006",
    name: "Studio Sample Tee",
    category: "Custom T-Shirts",
    image: productImages["sg-006"],
    colors: null,
    fabric: null,
    sizeRange: null,
    style: null,
    customization: "To be confirmed",
    moq: null,
    isPlaceholder: true,
  },
  {
    id: "sg-007",
    name: "Everyday Basic Tee",
    category: "Men's T-Shirts",
    image: productImages["sg-007"],
    colors: null,
    fabric: null,
    sizeRange: null,
    style: null,
    customization: null,
    moq: null,
    isPlaceholder: true,
  },
  {
    id: "sg-008",
    name: "Contemporary Fit Tee",
    category: "Women's T-Shirts",
    image: productImages["sg-008"],
    colors: null,
    fabric: null,
    sizeRange: null,
    style: null,
    customization: null,
    moq: null,
    isPlaceholder: true,
  },
];

export const galleryImages = galleryImagesLocal;

export default products;
