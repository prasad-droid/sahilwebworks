import {
  EMAIL_DISPLAY,
  EMAIL_MAILTO,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
} from './Contact.jsx';
import { WhatsAppIcon } from './icons.jsx';
import './Footer.css';

const QUICK_LINKS = [
  { label: 'Home', hi: 'होम', href: '#home' },
  { label: 'About Us', hi: 'आमच्याबद्दल', href: '#about' },
  { label: 'Services / Products', hi: 'सेवा / उत्पादने', href: '#products' },
  { label: 'Contact Us', hi: 'संपर्क करा', href: '#contact' },
];

const PRODUCT_LINKS = [
  { label: 'Tote Bags', href: '#products' },
  { label: 'Agarbatti (Incense Sticks)', href: '#products' },
  { label: 'Domestic Wholesale & Retail', href: '#markets' },
  { label: 'International Export', href: '#markets' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Brand ------------------------------------------------ */}
        <div className="footer__brand">
          <a className="footer__logo" href="#home" aria-label="SHANEXO — back to top">
            <img
              src="assets/logo-gst.jpg"
              alt="SHANEXO logo"
              width="1045"
              height="420"
              loading="lazy"
            />
          </a>
          <p className="footer__desc">
            SHANEXO is a product-focused business engaged in the export of tote
            bags and agarbatti, along with domestic wholesale and retail sales.
          </p>
          <a
            className="footer__wa"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} />
            Chat on WhatsApp
          </a>
        </div>

        {/* Quick links ------------------------------------------ */}
        <nav className="footer__col" aria-label="Footer quick links">
          <h2 className="footer__heading">Quick Links</h2>
          <ul>
            {QUICK_LINKS.map((link) => (
              <li key={link.href + link.label}>
                <a href={link.href}>
                  {link.label}
                  <span className="footer__hi">{link.hi}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Products --------------------------------------------- */}
        <nav className="footer__col" aria-label="Product categories">
          <h2 className="footer__heading">Products</h2>
          <ul>
            {PRODUCT_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact ---------------------------------------------- */}
        <div className="footer__col">
          <h2 className="footer__heading">Contact</h2>
          <ul className="footer__contact">
            <li>
              <span className="footer__label">Phone</span>
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            </li>
            <li>
              <span className="footer__label">WhatsApp</span>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <span className="footer__label">Email</span>
              <a href={EMAIL_MAILTO}>{EMAIL_DISPLAY}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <p>© {year} SHANEXO. All Rights Reserved.</p>
          <p className="footer__bar-note">
            Tote Bags Exporter · Agarbatti Exporter · Tote Bags &amp; Agarbatti
            Supplier
          </p>
        </div>
      </div>
    </footer>
  );
}
