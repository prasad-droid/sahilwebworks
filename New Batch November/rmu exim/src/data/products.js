/**
 * PRODUCT CATALOGUE DATA
 * ----------------------
 * Update this file when RMU EXIM LLP shares confirmed product details.
 * - Add real product names, categories, descriptions, specifications, usage, packaging.
 * - Add brochure file paths (place PDFs in /public/brochures/ and set brochure.url).
 * - Do NOT invent prices, certifications, ratings, stock, or MOQ unless confirmed by the company.
 */

export const products = [
  {
    id: 'product-1',
    name: 'Product Name (To be updated)',
    category: 'Category to be confirmed',
    image: '/images/product-1.jpg',
    imageAlt: 'RMU EXIM LLP product photograph – details to be confirmed',
    shortDescription:
      'Product details will be added once the official RMU EXIM LLP product information is provided.',
    description:
      'Full product description will be shared by RMU EXIM LLP. This listing is a placeholder to support the product catalogue structure.',
    specifications: [],
    usage: '',
    packaging: '',
    brochure: null,
  },
  {
    id: 'product-2',
    name: 'Product Name (To be updated)',
    category: 'Category to be confirmed',
    image: '/images/product-2.jpg',
    imageAlt: 'RMU EXIM LLP product photograph – details to be confirmed',
    shortDescription:
      'Product details will be added once the official RMU EXIM LLP product information is provided.',
    description:
      'Full product description will be shared by RMU EXIM LLP. This listing is a placeholder to support the product catalogue structure.',
    specifications: [],
    usage: '',
    packaging: '',
    brochure: null,
  },
  {
    id: 'product-3',
    name: 'Product Name (To be updated)',
    category: 'Category to be confirmed',
    image: '/images/product-3.jpg',
    imageAlt: 'RMU EXIM LLP product photograph – details to be confirmed',
    shortDescription:
      'Product details will be added once the official RMU EXIM LLP product information is provided.',
    description:
      'Full product description will be shared by RMU EXIM LLP. This listing is a placeholder to support the product catalogue structure.',
    specifications: [],
    usage: '',
    packaging: '',
    brochure: null,
  },
  {
    id: 'product-4',
    name: 'Product Name (To be updated)',
    category: 'Category to be confirmed',
    image: '/images/product-4.jpg',
    imageAlt: 'RMU EXIM LLP product photograph – details to be confirmed',
    shortDescription:
      'Product details will be added once the official RMU EXIM LLP product information is provided.',
    description:
      'Full product description will be shared by RMU EXIM LLP. This listing is a placeholder to support the product catalogue structure.',
    specifications: [],
    usage: '',
    packaging: '',
    brochure: null,
  },
];

export const getCategories = (items) => {
  const unique = Array.from(new Set(items.map((p) => p.category).filter(Boolean)));
  return ['All Products', ...unique];
};
