/**
 * Central business configuration.
 * Update these values here — they flow to the whole site.
 */

export const BUSINESS = {
  name: 'Soham Global Traders',
  tagline: 'From India To The World - Quality You Can Carry',
  phoneDisplay: '+91 9869743079',
  phoneRaw: '+919869743079',
  email: 'sohamglobal16@gmail.com',
  whatsappNumber: '919869743079',
  addressLines: [
    'C-303, Gokul Galaxy CHS LTD,',
    'Thakur Complex, Kandivali East,',
    'Mumbai (400101).',
  ],
  addressSingle:
    'C-303, Gokul Galaxy CHS LTD, Thakur Complex, Kandivali East, Mumbai (400101).',
  mapUrl: 'https://share.google/QMJ10s0nG8gjCG3fT',
  copyright: '© 2026 Soham Global Traders. All Rights Reserved.',
};

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Soham Global Traders, I am interested in your cotton handbags and shopping bags. Please share your product catalogue and details about customization and bulk orders.';

export const waLink = (message = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const productInquiryMessage = (productName) =>
  `Hello Soham Global Traders, I am interested in your "${productName}". Please share product details, customization options and bulk order information.`;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Customization', href: '#customization' },
  { label: 'Our Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];
