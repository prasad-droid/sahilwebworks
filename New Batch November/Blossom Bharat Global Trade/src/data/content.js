/* Central content for Blossom Bharat Global Trade.
   Only verified business facts are used here:
   - Brand, tagline, contact details supplied by the business.
   - IEC ALWPJ3964D (DGFT Pune, issued 06/12/2025), GSTIN 27ALWPJ3964D1ZO (since 27/11/2025),
     Udyam UDYAM-MH-26-1016330 (Micro enterprise, 21/11/2025) — from certificates on file.
   No prices, grades, packaging sizes, MOQs, certifications, destinations or testimonials
   are claimed unless supplied & verified by the business. */

export const COMPANY = {
  name: 'Blossom Bharat Global Trade',
  shortName: 'BBGT',
  tagline: "Connecting Nation's Cultivate Growth",
  phoneDisplay: '+91 9146392954',
  phoneHref: 'tel:+919146392954',
  whatsappDisplay: '+91 8329042037',
  whatsappNumber: '918329042037',
  email: 'Blossombharatglobaltrade@gmail.com',
  emailHref: 'mailto:Blossombharatglobaltrade@gmail.com',
  address: 'Rajashri Colony 1, Wadgaonsheri, Pune, Maharashtra, 411014, India',
};

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello Blossom Bharat Global Trade, I am interested in your products. I would like to know more about your spices, dehydrated products and traditional Indian items. Please share the details.';

export function whatsappLink(message = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const IMAGES = {
  hero: img('photo-1532336414038-cf19250c5757', 1920),
  about: img('photo-1488459716781-31db52582fe9', 1200),
  turmeric: img('photo-1615485500834-bc10199bc727', 1000),
  chilli: img('photo-1526346698789-22fd84314424', 1000),
  wholeSpices: img('photo-1596040033229-a9821ebd058d', 1000),
  groundSpices: img('photo-1506368249639-73a05d6f6488', 1000),
  onionFlakes: img('photo-1618512496248-a07fe83aa8cb', 1200),
  garlicFlakes: img('photo-1542838132-92c53300491e', 1200),
  sunDried: img('photo-1518843875459-f738682238a6', 1000),
  milledGrains: img('photo-1610725664285-7c57e6eeac3f', 1000),
  traditional: img('photo-1563379091339-03b21ab4a4f8', 1000),
};

/* NOTE: photography is representative stock imagery until the business's own
   product photographs (Google Drive links supplied were not publicly accessible)
   are shared with public access. No product specifications are implied by photos. */

export const PRODUCT_CATEGORIES = [
  {
    id: 'spices',
    eyebrow: 'Category 01',
    title: 'Indian Spices',
    intro:
      'A core range of Indian spices for retailers, food manufacturers, distributors and bulk buyers. Share your requirement and we will confirm availability and specifications for your market.',
    products: [
      {
        name: 'Turmeric',
        description:
          'A signature Indian spice, traded to meet buyer specifications for domestic and international requirements.',
        image: IMAGES.turmeric,
        alt: 'Bowl of golden turmeric powder',
      },
      {
        name: 'Red Chilli',
        description:
          'Indian red chillies sourced for food processing, retail and wholesale distribution requirements.',
        image: IMAGES.chilli,
        alt: 'Fresh red chillies',
      },
      {
        name: 'Whole Indian Spices',
        description:
          'Whole spice requirements including ginger, cinnamon, bay leaves, cumin and other everyday Indian spices — confirmed against your specification.',
        image: IMAGES.wholeSpices,
        alt: 'Assorted whole Indian spices with ginger, garlic and cinnamon arranged on a table',
      },
      {
        name: 'Ground Spice Powders & Blends',
        description:
          'Ground spices and blends for ready-to-cook, seasoning and food manufacturing applications, subject to agreed specifications.',
        image: IMAGES.groundSpices,
        alt: 'Spoons of ground Indian spices including chilli and turmeric powders',
      },
    ],
  },
  {
    id: 'dehydrated',
    eyebrow: 'Category 02 — Featured Range',
    title: 'Dehydrated Products',
    intro:
      'Our featured dehydrated range, led by dehydrated onion flakes and dehydrated garlic flakes for food processing, ready-to-cook and bulk trade requirements.',
    featured: true,
    products: [
      {
        name: 'Dehydrated Onion Flakes',
        description:
          'Dehydrated onion flakes for food manufacturers, ready-to-cook producers, seasoning applications and bulk buyers. Specifications, sizes and packing are confirmed against your enquiry.',
        image: IMAGES.onionFlakes,
        alt: 'Red onions — the source produce for dehydrated onion flakes',
        featured: true,
      },
      {
        name: 'Dehydrated Garlic Flakes',
        description:
          'Dehydrated garlic flakes for food processing, ready-to-cook meals and seasoning mixes. Share your required specification and quantity for a confirmed offer.',
        image: IMAGES.garlicFlakes,
        alt: 'Fresh produce including garlic bulbs at a market',
        featured: true,
      },
    ],
    note: 'Other dehydrated products are sourced against confirmed requirements. Tell us the product and specification you need — we will respond with availability.',
  },
  {
    id: 'traditional',
    eyebrow: 'Category 03',
    title: 'Traditional Indian Items',
    intro:
      'Traditional Indian products sourced for domestic and international buyers. The lines below reflect registered business activities on our Udyam certificate; exact items are confirmed against each enquiry.',
    products: [
      {
        name: 'Sun-Dried & Preserved Produce',
        description:
          'Sun-dried fruit and vegetable products, within our registered processing and preserving activities, supplied against confirmed buyer requirements.',
        image: IMAGES.sunDried,
        alt: 'Colourful fresh vegetables representing produce for drying and preserving',
      },
      {
        name: 'Milled Grains & Flours',
        description:
          'Grain mill products and flours within our registered activities, traded for retail, wholesale and bulk requirements.',
        image: IMAGES.milledGrains,
        alt: 'Sack of milled flour with a sieve',
      },
      {
        name: 'Traditional Indian Food Products',
        description:
          'Traditional Indian food items sourced to your requirement for retailers, distributors and international buyers. Share the item you are looking for and we will coordinate sourcing.',
        image: IMAGES.traditional,
        alt: 'Traditional Indian rice dish served in brass bowls',
      },
    ],
  },
];

export const INDUSTRIES = [
  {
    icon: 'retail',
    title: 'Retailers & Supermarkets',
    text: 'Indian spices and dehydrated products for retail shelves, food aisles and distribution ranges in supermarkets and malls.',
  },
  {
    icon: 'factory',
    title: 'Food Processing Industries',
    text: 'Spices and dehydrated ingredients for food manufacturing and processing applications, depending on agreed product specifications.',
  },
  {
    icon: 'ready',
    title: 'Ready-to-Cook Industries',
    text: 'Dehydrated onion, garlic and suitable spice products relevant to ready-to-cook meals, seasoning mixes and convenience foods.',
  },
  {
    icon: 'pharma',
    title: 'Pharmaceutical Companies',
    text: 'Natural ingredients and spice-derived products may be relevant to pharmaceutical procurement, strictly subject to applicable specifications, regulatory requirements and intended use.',
  },
  {
    icon: 'wholesale',
    title: 'Wholesale Traders & Distributors',
    text: 'Bulk sourcing opportunities for wholesale traders, importers and distributors serving domestic and international markets.',
  },
  {
    icon: 'bulk',
    title: 'Bulk Buyers & Trading Companies',
    text: 'Merchant-export coordination for bulk purchasers and trading companies looking for dependable Indian supply partners.',
  },
];

export const SERVICES = [
  {
    icon: 'spice',
    title: 'Spice Trading',
    text: 'Trading of Indian spices for domestic and international buyer requirements.',
  },
  {
    icon: 'dehydrated',
    title: 'Dehydrated Product Trading',
    text: 'Supply coordination for dehydrated onion flakes, garlic flakes and other dehydrated products on confirmed specification.',
  },
  {
    icon: 'traditional',
    title: 'Traditional Indian Product Sourcing',
    text: 'Sourcing of traditional Indian items matched to retailer, distributor and bulk-buyer requirements.',
  },
  {
    icon: 'export',
    title: 'Merchant Export Services',
    text: 'Merchant export business model connecting Indian products with buyers across international markets.',
  },
  {
    icon: 'bulk',
    title: 'Bulk Product Supply',
    text: 'Coordinated supply for wholesale, bulk and institutional purchase requirements.',
  },
  {
    icon: 'coordination',
    title: 'Domestic & International Buyer Coordination',
    text: 'Buyer-oriented communication and coordination from enquiry through to confirmed order requirements.',
  },
];

export const QUALITY_POINTS = [
  {
    icon: 'requirement',
    title: 'Requirements First',
    text: 'Understanding buyer product requirements before confirming supply.',
  },
  {
    icon: 'consistency',
    title: 'Specification Consistency',
    text: 'Prioritising product specifications and consistency across orders.',
  },
  {
    icon: 'sourcing',
    title: 'Quality-Conscious Sourcing',
    text: 'A quality-focused approach to sourcing Indian products.',
  },
  {
    icon: 'standards',
    title: 'Applicable Standards',
    text: 'Working towards applicable national and international standards for each market.',
  },
  {
    icon: 'handling',
    title: 'Handling & Packaging',
    text: 'Ensuring appropriate product handling and packaging for buyer requirements.',
  },
  {
    icon: 'trust',
    title: 'Transparent Relationships',
    text: 'Building transparent and dependable business relationships.',
  },
];

/* Verified credentials only — from certificates on file (public/certificates/). */
export const CREDENTIALS = [
  {
    title: 'Import Export Code (IEC)',
    issuer: 'Directorate General of Foreign Trade (DGFT), Pune',
    detail: 'IEC ALWPJ3964D · Issued 06/12/2025',
    note: 'Government of India, Ministry of Commerce and Industry',
    file: '/certificates/BBGT-IEC-Certificate.pdf',
  },
  {
    title: 'GST Registration',
    issuer: 'Goods and Services Tax — Government of India',
    detail: 'GSTIN 27ALWPJ3964D1ZO · Regular registration since 27/11/2025',
    note: 'Trade name: Blossom Bharat Global Trade · Proprietorship',
    file: '/certificates/BBGT-GST-Registration.pdf',
  },
  {
    title: 'Udyam Registration (MSME)',
    issuer: 'Ministry of MSME — Government of India',
    detail: 'UDYAM-MH-26-1016330 · Micro enterprise · Registered 21/11/2025',
    note: 'Registered activities include wholesale & retail trading, sun-drying of fruit & vegetables, flour milling and grinding & processing of spices',
    file: '/certificates/BBGT-Udyam-Registration-Certificate.pdf',
  },
];

export const WHY_US = [
  {
    icon: 'portfolio',
    title: 'Diverse Indian Portfolio',
    text: 'Spices, dehydrated products and traditional Indian items under one merchant-export partner.',
  },
  {
    icon: 'spice',
    title: 'Spice & Dehydrated Focus',
    text: 'A focused range led by Indian spices, dehydrated onion flakes and dehydrated garlic flakes.',
  },
  {
    icon: 'traditional',
    title: 'Traditional Sourcing',
    text: 'Traditional Indian product sourcing matched to retailer and distributor requirements.',
  },
  {
    icon: 'quality',
    title: 'Quality-Conscious Approach',
    text: 'Specification-led sourcing and a quality-focused approach to every trade.',
  },
  {
    icon: 'globe',
    title: 'Domestic & International Markets',
    text: 'Serving buyers in India and connecting Indian products with global markets.',
  },
  {
    icon: 'communication',
    title: 'Buyer-Oriented Communication',
    text: 'Clear, responsive communication from enquiry to confirmed requirement.',
  },
  {
    icon: 'trust',
    title: 'Dependable Relationships',
    text: 'A commitment to dependable, long-term business relationships.',
  },
  {
    icon: 'export',
    title: 'Merchant Export Model',
    text: 'A professional merchant-export business model built on transparent coordination.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Industry Applications', href: '#industries' },
  { label: 'Certifications & Credentials', href: '#credentials' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];
