/**
 * ---------------------------------------------------------------------------
 * EDITABLE WEBSITE CONTENT
 * ---------------------------------------------------------------------------
 * Business copy, contact details and reusable helpers live here so the
 * business owner can update everything in one place without touching components.
 * ---------------------------------------------------------------------------
 */

export const business = {
  name: 'Goras Enterprises',
  industry: 'Merchant Export House',
  tagline: 'Exporting Quality. Building Trust.',
  phone: '+91 9225305524',
  phoneRaw: '+919225305524',
  whatsapp: '919225305524',
  email: 'goras.enterprises7@gmail.com',
  address: {
    line1: 'F-5, Megh Malhar Apt, Daund',
    line2: 'Pune, Maharashtra 413801, India',
    full: 'F-5, Megh Malhar Apt, Daund, Pune, Maharashtra 413801, India.',
  },
  mapQuery:
    'F-5, Megh Malhar Apt, Daund, Pune, Maharashtra 413801, India',
  copyrightYear: 2026,
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

/** Build a pre-filled WhatsApp chat link. */
export function waLink(message) {
  const text = encodeURIComponent(message || '');
  return `https://wa.me/${business.whatsapp}${text ? `?text=${text}` : ''}`;
}

export function mapsLink() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    business.mapQuery
  )}`;
}

export function mapsEmbed() {
  return `https://www.google.com/maps?q=${encodeURIComponent(
    business.mapQuery
  )}&output=embed`;
}
