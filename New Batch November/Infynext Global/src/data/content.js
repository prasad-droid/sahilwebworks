/**
 * ---------------------------------------------------------------------------
 * EDITABLE WEBSITE CONTENT
 * ---------------------------------------------------------------------------
 * All business copy, contact details and unverified product information live
 * here so they can be updated in one place without touching any component.
 * Anything marked "to be updated" must only be replaced with verified details.
 * ---------------------------------------------------------------------------
 */

export const business = {
  name: 'Infynext Global Solutions',
  industry: 'Pet Products',
  phone: '+91 7218943323',
  phoneRaw: '+917218943323',
  whatsapp: '917218943323',
  email: 'infynextglobalsolutions1507@gmail.com',
  address: {
    line1: 'Soham RIveria, Shop Number-9, Suncity Road, Anandnagar',
    line2: 'Pune, Maharashtra – 411051, India',
    full: 'Soham RIveria, Shop Number-9, Suncity Road, Anandnagar, Pune, Maharashtra – 411051, India.',
  },
  mapQuery:
    'Soham RIveria, Shop Number-9, Suncity Road, Anandnagar, Pune, Maharashtra 411051, India',
  copyrightYear: new Date().getFullYear(),
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact Us' },
];

/** Build a pre-filled WhatsApp chat link. */
export function waLink(message) {
  const text = encodeURIComponent(message || '');
  return `https://wa.me/${business.whatsapp}${text ? `?text=${text}` : ''}`;
}

export function mapsLink() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapQuery)}`;
}

export function mapsEmbed() {
  return `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`;
}
