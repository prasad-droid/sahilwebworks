export const COMPANY = {
  name: 'SRINIVAS TRADECORE',
  tagline: 'Global Reach, Local Trust.',
  phoneDisplay: '+91 9225338685',
  phoneDigits: '919225338685',
  email: 'srinivastradecore@gmail.com',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact Us', href: '#contact' },
];

export const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Our Vision', href: '#vision' },
  { label: 'Quality', href: '#quality' },
  { label: 'Trade Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact Us', href: '#contact' },
];

export const PRODUCT_CATEGORIES = [
  {
    id: 'dehydrated-vegetables',
    title: 'Dehydrated Vegetables',
    image: '/images/cat-vegetables.webp',
    alt: 'An assortment of dried vegetables and spices in metal bowls',
    description: 'Flakes and powders sourced for food businesses that value consistency and dependable supply.',
    products: [
      'Dehydrated Onion Flakes',
      'Dehydrated Onion Powder',
      'Dehydrated Garlic Powder',
      'Ginger Powder',
      'Other Vegetable Powders and Flakes',
    ],
  },
  {
    id: 'dehydrated-fruits',
    title: 'Dehydrated Fruits',
    image: '/images/cat-fruits.webp',
    alt: 'Bowls of dried fruits and nuts ready for ingredient sourcing',
    description: 'Fruit powders and dried fruit ingredients for manufacturers, wholesalers and food processors.',
    products: [
      'Mango Powder',
      'Strawberry Powder',
      'Orange Powder',
      'Other Fruit Powders and Flakes',
    ],
  },
  {
    id: 'pulses-lentils',
    title: 'Pulses & Lentils',
    image: '/images/cat-pulses.webp',
    alt: 'Bowls of dried pulses and lentils at an Indian market',
    description: 'Indian pulses, lentils and grains sourced to match buyer requirements and market needs.',
    products: [
      'Green Gram (Moong)',
      'Black Gram (Urad)',
      'Chickpeas (Chana)',
      'Red Lentils (Masoor)',
      'Other Indian Pulses and Lentils',
    ],
  },
];

export const PRODUCT_GALLERY = [
  { name: 'Dehydrated Onion Flakes', image: '/images/prod-onion-flakes.webp', alt: 'Close-up of dried vegetable flakes' },
  { name: 'Dehydrated Onion Powder', image: '/images/prod-onion-powder.webp', alt: 'Brown spice powder in a white bowl' },
  { name: 'Dehydrated Garlic Powder', image: '/images/prod-garlic-powder.webp', alt: 'Fine white spice powder on a natural textile' },
  { name: 'Ginger Powder', image: '/images/prod-ginger-powder.webp', alt: 'Golden ground spice powder with root' },
  { name: 'Vegetable Powders & Flakes', image: '/images/prod-veg-mixed.webp', alt: 'Assorted spice powders in metal spoons' },
  { name: 'Mango Powder', image: '/images/prod-mango-powder.webp', alt: 'Freshly sliced mangoes' },
  { name: 'Strawberry Powder', image: '/images/prod-strawberry-powder.webp', alt: 'Sliced strawberries and berries' },
  { name: 'Orange Powder', image: '/images/prod-orange-powder.webp', alt: 'Sliced oranges on a white plate' },
  { name: 'Dried Fruit Ingredients', image: '/images/prod-fruit-mixed.webp', alt: 'Dried berries and fruit in a glass bowl' },
  { name: 'Green Gram (Moong)', image: '/images/prod-moong.webp', alt: 'Green mung beans close-up' },
  { name: 'Black Gram (Urad)', image: '/images/prod-urad.webp', alt: 'Dark dried beans in a bowl' },
  { name: 'Chickpeas (Chana)', image: '/images/prod-chana.webp', alt: 'Close-up of dried chickpeas' },
  { name: 'Red Lentils (Masoor)', image: '/images/prod-masoor.webp', alt: 'Assorted lentils in wooden bowls' },
  { name: 'Other Pulses & Lentils', image: '/images/prod-pulses-mixed.webp', alt: 'Assorted coloured legumes and beans' },
];

export const PRODUCT_OPTIONS = [
  'Dehydrated Vegetables',
  'Dehydrated Fruits',
  'Pulses & Lentils',
  'Dehydrated Onion Flakes',
  'Dehydrated Onion Powder',
  'Dehydrated Garlic Powder',
  'Ginger Powder',
  'Other Vegetable Powders and Flakes',
  'Vegetable Powders & Flakes',
  'Mango Powder',
  'Strawberry Powder',
  'Orange Powder',
  'Other Fruit Powders and Flakes',
  'Dried Fruit Ingredients',
  'Green Gram (Moong)',
  'Black Gram (Urad)',
  'Chickpeas (Chana)',
  'Red Lentils (Masoor)',
  'Other Indian Pulses and Lentils',
  'Other Pulses & Lentils',
  'Grains & Agro Commodities',
  'Customized Sourcing',
];

export const WHATSAPP_LINK = `https://wa.me/${COMPANY.phoneDigits}`;

export const MAPS_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${COMPANY.name} India`,
)}`;

export function storeEnquiryProduct(product) {
  try {
    window.sessionStorage.setItem('enquiryProduct', product);
  } catch {
    /* Storage may be unavailable in private browsing; the event still works. */
  }

  window.dispatchEvent(new CustomEvent('enquiry-product', { detail: product }));
}
