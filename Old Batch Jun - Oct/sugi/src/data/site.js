// ==========================================================================
// SITE-WIDE CONSTANTS
// --------------------------------------------------------------------------
// Contact details are centralised here. Replace the values in this single
// file once the client supplies the confirmed address, phone and website.
// ==========================================================================

export const COMPANY = "SUGI INTERNATIONAL PVT. LTD.";
export const COMPANY_LONG = "Sugi International Pvt. Ltd.";

export const TAGLINE = "Let\u2019s Grow Together";

export const EMAIL = "info@sugiinternational.com";
export const PHONE_DISPLAY = "+91 7498703011";
export const PHONE_TEL = "+917498703011";
export const WHATSAPP_TEL = "917498703011";

export const ADDRESS =
  "B-13 Suvarna Park, Bavdhan Khurd, Pune, Maharashtra- 411021, India.";
export const ADDRESS_PENDING = false;

export const BUSINESS_HOURS = [
  { days: "Monday - Saturday", time: "9:00 AM \u2013 6:00 PM (IST)" },
  { days: "Sunday", time: "Closed" },
];

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sugi-international-pvt-ltd-4558b8452/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596957213436" },
  { label: "Instagram", href: "https://www.instagram.com/sugi.international/" },
  { label: "X", href: "https://x.com/sugi_exim" },
  { label: "YouTube", href: "https://www.youtube.com/@sugi_international" },
];

export function waLink(msg) {
  return `https://wa.me/${WHATSAPP_TEL}?text=${encodeURIComponent(
    msg || `Hello ${COMPANY}, I would like to discuss an agro commodity requirement.`
  )}`;
}

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Certifications", to: "/certifications" },
  { label: "Articles", to: "/articles" },
  { label: "Contact Us", to: "/contact" },
];
