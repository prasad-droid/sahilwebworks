/**
 * Product catalogue data.
 * Add / edit products here — components read from this file only.
 *
 * `specs` is intentionally empty: verified product specifications
 * (fabric, GSM, dimensions, weight, price, stock) can be added later
 * and will automatically appear in the product details modal.
 */

export const PRODUCT_CATEGORIES = [
  {
    id: 'handbags',
    label: 'Cotton Handbags',
    intro:
      'Everyday carry, tote silhouettes and lifestyle handbags made from quality cotton for retail and private-label buyers.',
  },
  {
    id: 'shopping-bags',
    label: 'Cotton Shopping Bags',
    intro:
      'Reusable shopping bags for retail chains, promotions and bulk B2B programs — with print and branding options.',
  },
];

export const PRODUCTS = [
  /* ---------------- Cotton Handbags ---------------- */
  {
    id: 'everyday-cotton-handbags',
    category: 'handbags',
    name: 'Everyday Cotton Handbags',
    tagline: 'Practical, comfortable bags for daily use.',
    description:
      'A versatile range of cotton handbags designed for regular use. Clean silhouettes and dependable finishing make them suitable for retail shelves, gifting programs and everyday lifestyle assortments.',
    image: '/images/products/everyday-cotton-handbags.jpg',
    alt: 'Natural cotton handbag with long handles photographed in a bright everyday setting',
    customization: ['Custom sizes', 'Custom colours', 'Handle options', 'Logo & brand printing'],
    specs: [],
  },
  {
    id: 'tote-style-handbags',
    category: 'handbags',
    name: 'Tote-Style Handbags',
    tagline: 'Open-top totes with roomy, structured forms.',
    description:
      'Classic tote-style handbags with an open, easy-carry shape. A popular choice for retail buyers and brands looking for a simple canvas for prints and branding.',
    image: '/images/products/tote-style-handbags.jpg',
    alt: 'Sand coloured tote-style cotton handbag shown against a clean studio background',
    customization: ['Custom sizes', 'Custom colours', 'Printed panels', 'Handle & finishing options'],
    specs: [],
  },
  {
    id: 'reusable-cotton-bags',
    category: 'handbags',
    name: 'Reusable Cotton Bags',
    tagline: 'Durable cotton bags made to be used again and again.',
    description:
      'Reusable cotton bags built for repeat use across shopping, work and travel. A practical alternative for buyers developing everyday carry and reusable bag programs.',
    image: '/images/products/reusable-cotton-bags.jpg',
    alt: 'White reusable cotton bag with sturdy handles on a clean background',
    customization: ['Custom sizes', 'Custom colours', 'Reinforced handles', 'Brand printing'],
    specs: [],
  },
  {
    id: 'fashion-lifestyle-bags',
    category: 'handbags',
    name: 'Fashion & Lifestyle Bags',
    tagline: 'Contemporary shapes for modern retail collections.',
    description:
      'Fashion-forward cotton bags with contemporary proportions and finishes, created for lifestyle brands, boutiques and seasonal retail collections.',
    image: '/images/products/fashion-lifestyle-bags.jpg',
    alt: 'Fashion styled cotton lifestyle handbag worn over the shoulder',
    customization: ['Custom colours', 'Custom designs', 'Handle variations', 'Packaging options'],
    specs: [],
  },
  {
    id: 'customized-cotton-handbags',
    category: 'handbags',
    name: 'Customized Cotton Handbags',
    tagline: 'Your size, colour, design and branding — developed to brief.',
    description:
      'Handbags developed around buyer requirements, from sizing and colour to artwork, branding and finishing. Ideal for private-label and campaign-driven orders.',
    image: '/images/products/customized-cotton-handbags.jpg',
    alt: 'Custom printed cotton handbag featuring a detailed graphic design',
    customization: [
      'Custom sizes & colours',
      'Buyer artwork & design',
      'Logo & brand printing',
      'Handle and finishing options',
      'Packaging requirements',
    ],
    specs: [],
  },

  /* ---------------- Cotton Shopping Bags ---------------- */
  {
    id: 'reusable-shopping-bags',
    category: 'shopping-bags',
    name: 'Reusable Shopping Bags',
    tagline: 'Reliable everyday shoppers for retail and home.',
    description:
      'Reusable cotton shopping bags suited to everyday grocery and retail use — a steady-volume product for distributors and retail programs.',
    image: '/images/products/reusable-shopping-bags.jpg',
    alt: 'Retailer packing products into a white reusable cotton shopping bag',
    customization: ['Custom sizes', 'Custom colours', 'Reinforced handles', 'Printed branding'],
    specs: [],
  },
  {
    id: 'retail-shopping-bags',
    category: 'shopping-bags',
    name: 'Retail Shopping Bags',
    tagline: 'Store-ready bags that present your brand well.',
    description:
      'Cotton shopping bags prepared for retail environments, with consistent finishing and proportions that suit in-store presentation and chain-wide rollouts.',
    image: '/images/products/retail-shopping-bags.jpg',
    alt: 'Customer holding white cotton retail shopping bags inside a bright store',
    customization: ['Custom sizes', 'Store branding', 'Colour matching', 'Bulk order specifications'],
    specs: [],
  },
  {
    id: 'promotional-shopping-bags',
    category: 'shopping-bags',
    name: 'Promotional Shopping Bags',
    tagline: 'Branded bags for campaigns, events and merchandise.',
    description:
      'Cotton bags produced for promotional use — campaigns, events, kits and merchandise programs where branding and repeat visibility matter.',
    image: '/images/products/promotional-shopping-bags.jpg',
    alt: 'Printed promotional cotton tote bag with campaign artwork and accessories',
    customization: ['Logo & brand printing', 'Campaign artwork', 'Custom colours', 'Packaging requirements'],
    specs: [],
  },
  {
    id: 'printed-cotton-bags',
    category: 'shopping-bags',
    name: 'Printed Cotton Bags',
    tagline: 'Vivid prints on natural cotton surfaces.',
    description:
      'Printed cotton bags that carry colours, patterns and artwork clearly — a strong fit for fashion retail, gift ranges and branded merchandise.',
    image: '/images/products/printed-cotton-bags.jpg',
    alt: 'Collection of colourfully printed cotton bags displayed together',
    customization: ['Custom designs', 'Multi-colour printing', 'Logo placement', 'Custom sizes'],
    specs: [],
  },
  {
    id: 'customized-shopping-bags',
    category: 'shopping-bags',
    name: 'Customized Shopping Bags',
    tagline: 'Shopping bags developed to your market requirements.',
    description:
      'Shopping bags tailored to your market — dimensions, colours, artwork, handles and packaging coordinated to match your brand and order program.',
    image: '/images/products/customized-shopping-bags.jpg',
    alt: 'Custom printed cotton shopping bag styled in a lifestyle setting',
    customization: [
      'Custom sizes & colours',
      'Buyer artwork & branding',
      'Handle and finishing options',
      'Packaging requirements',
      'Bulk order specifications',
    ],
    specs: [],
  },
  {
    id: 'eco-conscious-reusable-bags',
    category: 'shopping-bags',
    name: 'Eco-Conscious Reusable Bags',
    tagline: 'Reusable options for buyers reducing single-use packaging.',
    description:
      'Reusable cotton bag options for buyers exploring alternatives to single-use packaging across shopping, retail and promotional use.',
    image: '/images/products/eco-conscious-reusable-bags.jpg',
    alt: 'Close up of a natural reusable cotton bag showing fabric texture and stitching',
    customization: ['Custom sizes', 'Custom colours', 'Brand printing', 'Bulk order specifications'],
    specs: [],
  },
];

export default PRODUCTS;
