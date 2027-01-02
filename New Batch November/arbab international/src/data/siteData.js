/**
 * ARBAB INTERNATIONAL — central site data.
 * Edit products, markets and VERIFIED contact details here; the UI updates everywhere.
 *
 * NOTE: No email / phone / address was supplied with the brief, so none is invented.
 * Add verified details below and they will appear in the Contact section & footer.
 * To receive enquiries by email, set ENQUIRY_ENDPOINT to a form service URL
 * (e.g. Formspree / Web3Forms) — see README.md.
 */
export const CONTACT = {
  email: '', // TODO: add verified business email, e.g. 'info@arbabinternational.com'
  phone: '', // TODO: add verified phone / WhatsApp number
  whatsapp: '', // TODO: add verified WhatsApp number (intl. format, digits only)
  address: '', // TODO: add verified business address if to be published
  // Leave '' to keep the current local-capture demo behaviour (honest, no fake delivery claim).
  endpoint: '',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Products', href: '#products' },
  { label: 'Our Services', href: '#services' },
  { label: 'Our Experience', href: '#experience' },
  { label: 'Contact Us', href: '#contact' },
];

export const CATEGORIES = [
  'Agricultural Commodities & Food Products',
  'Fashion & Jewellery',
  'Home Décor & Lifestyle Products',
  'International Sourcing & Trading',
  'Other Enquiries',
];

/** Verified Unsplash stock (subject-checked). Supplied company photos live in /media. */
const U = (id, w = 1100) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const IMAGES = {
  heroPort: U('1494412574643-ff11b0a5c1c3', 1400),
  warehouse: U('1553413077-190dd305871c', 1200),
  containerShip: U('1578575437130-527eed3abbec', 1200),
  spiceMarket: U('1596040033229-a9821ebd058d', 1200),
  spiceSpoons: U('1532336414038-cf19250c5757', 1000),
  turmericPowder: U('1615485500834-bc10199bc727', 800),
  coconut: U('1580984969071-a8da5656c2fb', 800),
  pearlNecklace: U('1515562141207-7a88fb7ce338', 900),
  goldBangle: U('1611591437281-460bfbe1220a', 900),
  saree: U('1610030469983-98e550d6193c', 900),
  garmentsRail: U('1558769132-cb1aea458c5e', 900),
  toteBag: U('1544816155-12df9643f363', 900),
};

export const VERTICALS = [
  {
    no: '01',
    title: 'Agricultural Commodities & Food Products',
    heading: 'Quality Agricultural Products from India',
    short: 'Black pepper, turmeric, dry ginger, cashew, coconut, moringa and other selected commodities.',
    image: IMAGES.spiceSpoons,
    alt: 'Assorted Indian spices and food ingredients in spoons',
    href: '#agriculture',
    category: CATEGORIES[0],
  },
  {
    no: '02',
    title: 'Fashion & Jewellery',
    heading: 'Indian Fashion & Jewellery',
    short: 'Fashion and traditional jewellery, ethnic wear, sarees, ready-to-wear garments and cotton tote bags.',
    image: IMAGES.saree,
    alt: 'Woman wearing an elegant Indian saree with gold border',
    href: '#fashion',
    category: CATEGORIES[1],
  },
  {
    no: '03',
    title: 'Home Décor & Lifestyle',
    heading: 'Indian Home Décor & Lifestyle Collection',
    short: 'Decorative metal candle holders, lotus diyas, metalware and festive gifting products.',
    image: '/media/decor-pedestal-candle-holders.jpg',
    alt: 'gold pedestal candle holders supplied company photo',
    href: '#decor',
    category: CATEGORIES[2],
  },
  {
    no: '04',
    title: 'International Sourcing & Trading',
    heading: 'Global Sourcing & Trading Solutions',
    short: 'Indian supplier sourcing, buyer–supplier coordination, custom procurement and wholesale trading.',
    image: IMAGES.containerShip,
    alt: 'Container ship loaded with cargo at an international port',
    href: '#services',
    category: CATEGORIES[3],
  },
];

export const AGRI_PRODUCTS = [
  { name: 'Black Pepper', detail: 'Whole, crushed and powder', icon: 'pepper' },
  { name: 'Turmeric', detail: 'Fingers and powder', icon: 'turmeric', image: IMAGES.turmericPowder, alt: 'Bowl of turmeric powder' },
  { name: 'Dry Ginger & Ginger Products', detail: 'Selected ginger products', icon: 'ginger' },
  { name: 'Cashew Nuts', detail: 'Selected grades on enquiry', icon: 'cashew' },
  { name: 'Coconut & Coconut-Based Products', detail: 'Coconut products', icon: 'coconut', image: IMAGES.coconut, alt: 'Fresh coconut halves showing white flesh' },
  { name: 'Moringa Powder', detail: 'Moringa leaf powder', icon: 'leaf' },
  { name: 'Other Selected Commodities', detail: 'Selected Indian agricultural produce', icon: 'globe' },
];

export const FASHION_PRODUCTS = [
  {
    name: 'Fashion Jewellery',
    detail: 'Imitation and fashion jewellery',
    image: IMAGES.goldBangle,
    alt: 'Elegant gold fashion bangle bracelet',
  },
  {
    name: 'Traditional & Contemporary Jewellery',
    detail: 'Traditional and contemporary designs',
    image: IMAGES.pearlNecklace,
    alt: 'Pearl necklace presented in a gift box',
  },
  {
    name: 'Women’s Ethnic Wear & Sarees',
    detail: 'Ethnic wear and sarees',
    image: IMAGES.saree,
    alt: 'Woman wearing a traditional Indian saree',
  },
  {
    name: 'Ready-to-Wear Garments',
    detail: 'Ready-to-wear garment selections',
    image: IMAGES.garmentsRail,
    alt: 'Rail of ready-to-wear garments in neutral tones',
  },
  {
    name: 'Cotton Tote Bags',
    detail: 'Cotton tote bags',
    image: IMAGES.toteBag,
    alt: 'Plain cotton tote bag',
  },
];

export const DECOR_PRODUCTS = [
  {
    name: 'Pedestal Candle Holders',
    detail: 'Decorative metal candle holders',
    image: '/media/decor-pedestal-candle-holders.jpg',
    alt: 'Trio of tall gold pedestal lotus candle holders with lit candles and rose petals',
  },
  {
    name: 'Festive Lotus Diya Setting',
    detail: 'Traditional diya holders for festive décor',
    image: '/media/decor-festive-lotus-diya.jpg',
    alt: 'Gold lotus diya candle holders on a festive table runner with marigolds and rose petals',
  },
  {
    name: 'Cutwork Lotus Diyas',
    detail: 'Decorative metalware in lotus forms',
    image: '/media/decor-cutwork-lotus-diyas.jpg',
    alt: 'Set of cutwork gold lotus tealight diya holders on a dark table',
  },
  {
    name: 'Lotus Diyas for Interiors',
    detail: 'Selected home décor accessories',
    image: '/media/decor-lotus-diyas-console.jpg',
    alt: 'Gold cutwork lotus diya candle holders arranged on a wooden console',
  },
];

export const DECOR_LIST = [
  'Decorative Metal Candle Holders',
  'Traditional Diya & Lotus Diya Holders',
  'Decorative Metalware',
  'Festive & Seasonal Gifting Products',
  'Selected Home Décor Accessories',
];

export const SOURCING_SERVICES = [
  { title: 'Indian Supplier & Manufacturer Sourcing', text: 'Identifying suitable Indian suppliers and manufacturers for buyer requirements.' },
  { title: 'International Buyer–Supplier Coordination', text: 'Coordinating communication between international buyers and Indian suppliers.' },
  { title: 'Customised Product Procurement', text: 'Product procurement aligned to specific buyer requirements and markets.' },
  { title: 'Bulk & Wholesale Trading', text: 'Bulk and wholesale trade coordination across our product categories.' },
  { title: 'Export–Import Business Coordination', text: 'Professional coordination support for export–import business requirements.' },
];

export const EXPERIENCE_PILLARS = [
  {
    icon: 'truck',
    title: 'Logistics Management',
    points: [
      'Transportation and logistics coordination',
      'Material movement and shipment planning',
      'Supply chain operations',
    ],
  },
  {
    icon: 'inventory',
    title: 'Inventory Management',
    points: [
      'Inventory planning and stock control',
      'Stock monitoring and material management',
      'Inventory coordination and accuracy',
    ],
  },
  {
    icon: 'warehouse',
    title: 'Warehousing Management',
    points: [
      'Warehouse operations and administration',
      'Storage planning and space utilisation',
      'Material handling and dispatch coordination',
    ],
  },
];

export const CORE_VALUES = [
  { icon: 'shield', title: 'Integrity', text: 'Maintaining honesty, transparency and ethical business practices in every transaction.' },
  { icon: 'gem', title: 'Quality', text: 'Prioritising product standards, reliable sourcing and consistency.' },
  { icon: 'trust', title: 'Trust', text: 'Building long-term relationships through responsible commitments and dependable service.' },
  { icon: 'customer', title: 'Customer Commitment', text: 'Understanding buyer requirements and delivering value-driven solutions.' },
  { icon: 'gear', title: 'Operational Excellence', text: 'Applying our 30 years of logistics, inventory and warehousing experience to support efficient supply chain operations.' },
  { icon: 'growth', title: 'Continuous Growth', text: 'Exploring new markets, products and partnerships to create sustainable business opportunities.' },
];

export const WHY_US = [
  { icon: 'truck', title: '30 Years of Operational Experience', text: 'Approximately three decades in logistics, inventory management and warehousing.' },
  { icon: 'globe', title: 'Diversified Product Portfolio', text: 'Agriculture, fashion & jewellery, home décor and general sourcing across multiple industries.' },
  { icon: 'shield', title: 'Responsible Sourcing', text: 'Quality-focused product selection and responsible trade coordination.' },
  { icon: 'inventory', title: 'Supply-Chain Understanding', text: 'Practical understanding of inventory, storage, handling and dispatch operations.' },
  { icon: 'customer', title: 'Customer-Oriented Approach', text: 'Buyer requirements understood first, with value-driven trade solutions.' },
  { icon: 'check', title: 'Transparent Practices', text: 'Professional, transparent and ethical business practices in every engagement.' },
  { icon: 'trust', title: 'Long-Term Partnerships', text: 'A focused approach to lasting international business relationships.' },
];

export const MARKETS = [
  { title: 'United Arab Emirates (UAE)', text: 'Our initial priority market for buyer and distributor relationships.' },
  { title: 'GCC Countries', text: 'Focused engagement across Gulf Cooperation Council markets.' },
  { title: 'Selected African Markets', text: 'Developing relationships in promising African trading markets.' },
  { title: 'Other Emerging Markets', text: 'Exploring additional international destinations over time.' },
];
