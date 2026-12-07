/**
 * Central business + product data for ARMA EXIM.
 * Product details are intentionally kept editable so the business owner
 * can add verified specifications, grades, packing or availability later.
 * Do not invent specifications here.
 */

export const WHATSAPP_NUMBER = '917020692104';

export const company = {
  name: 'ARMA EXIM',
  tagline: 'Global Trade Better Tomorrow',
  phoneDisplay: '+91 7020692104',
  phoneLink: '+917020692104',
  email: 'ambekarreshmma51@gmail.com',
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  address: 'A 402, Dhanashree Ashiyana, Nyati Estate Road, Next to DPS School, Mohammadwadi, Pune.',
};

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello ARMA EXIM, I am interested in your products and would like to know more about your product range and business inquiry process.';

export const products = [
  {
    id: 'rice',
    name: 'Rice',
    image: '/images/rice.jpg',
    alt: 'Close-up of long-grain white rice, agricultural commodity for export',
    summary: 'Rice products for buyers seeking agricultural commodities.',
    description:
      'ARMA EXIM offers rice products for international buyers looking for agricultural commodities. Share your requirement and we will share the available product details.',
    details: [],
  },
  {
    id: 'spices',
    name: 'Spices',
    image: '/images/spices.jpg',
    alt: 'Assortment of colourful Indian spices including chillies, turmeric and whole spices',
    summary: 'A diverse selection of Indian spices for international markets.',
    description:
      'Explore a vibrant range of Indian spices sourced for international buyers. Tell us the spice varieties and quantities you need and we will take the discussion forward.',
    details: [],
  },
  {
    id: 'fabrics',
    name: 'Fabrics',
    image: '/images/fabrics.jpg',
    alt: 'Rolls of fabric in multiple colours stacked in a textile market',
    summary: 'Textile and fabric products for diverse market requirements.',
    description:
      'ARMA EXIM connects textile and fabric buyers with suitable supply options. Share your fabric requirements to receive the relevant details.',
    details: [],
  },
  {
    id: 'surgical',
    name: 'Disposable Surgical Items',
    image: '/images/surgical.jpg',
    alt: 'Disposable surgical gloves, part of the disposable surgical items range',
    summary: 'Disposable surgical items for healthcare and institutional buyers.',
    description:
      'We offer disposable surgical items for healthcare and institutional requirements. Product-wise details are shared on inquiry based on your requirement.',
    details: [],
  },
  {
    id: 'packaging',
    name: 'Paper Bags & Boxes',
    image: '/images/packaging.jpg',
    alt: 'Eco-friendly cardboard paper boxes used for product packaging',
    summary: 'Paper packaging products including bags and boxes.',
    description:
      'ARMA EXIM offers paper packaging products, including paper bags and boxes, for buyers with everyday packaging requirements. Share your specification to know more.',
    details: [],
  },
  {
    id: 'cookies',
    name: 'Cookies',
    image: '/images/cookies.jpg',
    alt: 'Chocolate chip cookies served on a white plate',
    summary: 'Cookies and bakery products for retail and distribution.',
    description:
      'Our cookies and bakery products are suited for buyers and distributors looking for food product ranges. Get in touch to discuss your requirement.',
    details: [],
  },
];

/** Options for the inquiry form dropdown. */
export const productOptions = [...products.map((p) => p.name), 'Other'];

/** Builds a pre-filled WhatsApp chat link. */
export function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Builds a pre-filled email link. */
export function buildEmailLink(subject, body) {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
