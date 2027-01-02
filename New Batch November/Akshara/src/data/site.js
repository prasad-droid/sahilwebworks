// ─────────────────────────────────────────────────────────────
// Central site configuration — edit contact details & social
// links here only. Empty social URLs are hidden in the footer
// until verified official profile links are supplied.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'AKSHARA NOVAA EXIM',
  shortName: 'Akshara Novaa Exim',
  tagline: 'Quality Products, Trusted Partnership, Global Reach',
  phoneDisplay: '+91 88306 13873',
  phoneHref: 'tel:+918830613873',
  email: 'sale.aksharanovaa@gmail.com',
  emailHref: 'mailto:sale.aksharanovaa@gmail.com',
  whatsappDisplay: '+91 98817 27354',
  whatsappNumber: '919881727354',
  address: '413304, Pandharpur, Maharashtra, India',
  logo: '/assets/logo.svg',
}

export function whatsappLink(message) {
  const base = `https://wa.me/${SITE.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello AKSHARA NOVAA EXIM, I am interested in your Terry Towels and Ladies Garments. Please share your product catalogue and business details.'

// Verified official profile links only — leave '' to hide an icon.
export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', url: '' },
  { id: 'facebook', label: 'Facebook', url: '' },
  { id: 'linkedin', label: 'LinkedIn', url: '' },
  { id: 'youtube', label: 'YouTube', url: '' },
]

export const NAV_ITEMS = [
  { id: 'home', en: 'Home', mr: 'होम' },
  { id: 'about', en: 'About Us', mr: 'आमच्याबद्दल' },
  { id: 'products', en: 'Products', mr: 'सेवा / उत्पादने' },
  { id: 'gallery', en: 'Gallery', mr: 'गॅलरी' },
  { id: 'services', en: 'Services', mr: 'सेवा' },
  { id: 'testimonials', en: 'Testimonials', mr: 'ग्राहक अभिप्राय' },
  { id: 'contact', en: 'Contact Us', mr: 'संपर्क करा' },
]
