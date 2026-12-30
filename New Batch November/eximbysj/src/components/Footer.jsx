/* ========================================
   Footer Component
   ======================================== */

import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const productCategories = [
    'Coconut-Based Charcoal (COCVANTA)',
    'Cotton Yarn',
    'Jaggery Powder',
    'Wheat Straw Shaving Rods',
  ];

  const serviceLinks = [
    'International Export & Import',
    'Indian Product Sourcing',
    'Supplier Identification',
    'Bulk Product Supply',
    'Export Documentation',
    'Packaging & Logistics',
  ];

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg
                width="40"
                height="40"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="48" height="48" rx="12" fill="#183F35" />
                <path
                  d="M12 16L24 8L36 16M12 24L24 32L36 24M12 32L24 40L36 32"
                  stroke="#C7A15A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="footer-logo-text">
                EXIMBYSJ<span>Trade</span>
              </div>
            </div>
            <p className="footer-tagline">
              EXIMBYSJ is an India-based export-import business connecting Indian products with
              international markets. Reliable sourcing, competitive pricing, and transparent
              business practices for global buyers.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook"><ExternalLink size={20} /></a>
              <a href="#" aria-label="Instagram"><ExternalLink size={20} /></a>
              <a href="#" aria-label="LinkedIn"><ExternalLink size={20} /></a>
              <a href="#" aria-label="YouTube"><ExternalLink size={20} /></a>
            </div>
          </div>

          <div className="footer-links-section">
            <div className="footer-col">
              <h3 className="footer-heading">Quick Navigation</h3>
              <div className="footer-links">
                {quickLinks.map((link) => (
                  <a key={link.name} href={link.href}>{link.name}</a>
                ))}
              </div>
            </div>
            <div className="footer-col">
              <h3 className="footer-heading">Product Categories</h3>
              <div className="footer-links">
                {productCategories.map((cat) => (
                  <a key={cat} href="#products">{cat}</a>
                ))}
              </div>
            </div>
            <div className="footer-col">
              <h3 className="footer-heading">Our Services</h3>
              <div className="footer-links">
                {serviceLinks.map((svc) => (
                  <a key={svc} href="#services">{svc}</a>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-contact">
            <h3 className="footer-heading">Contact Information</h3>
            <div className="footer-contact-item">
              <Phone size={20} />
              <span>{'+91 7821059742'}</span>
            </div>
            <div className="footer-contact-item">
              <Mail size={20} />
              <span>
                <a href="mailto:eximbysj@gmail.com" style={{ color: 'var(--color-gold-accent)' }}>eximbysj@gmail.com</a>
                <br />
                <a href="mailto:info@eximbysj.com" style={{ color: 'var(--color-gold-accent)' }}>info@eximbysj.com</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                  <path d="M22 12c0-4.9-3.9-8.8-8.8-8.8Q4.7 3.2 0 8.2c0 1.8.8 3.6 2.1 4.8l-1.2 4c-.2.6-.4 1.2-.4 1.9l4 1.2c.7.1 1.3.2 1.9.4L8.2 22c1.1.5 2.3.8 3.6.8 4.9 0 8.8-3.9 8.8-8.8z" />
                  <line x1="16" y1="12" x2="16" y2="12" />
                  <line x1="16" y1="12" x2="18" y2="14" />
                </svg>
                <a href="https://wa.me/917821059742?text=Hello%20EXIMBYSJ%2C%20I%20am%20interested%20in%20your%20products." target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-gold-accent)' }}>
                  WhatsApp: +91 7821059742
                </a>
              </span>
            </div>
            <div className="footer-contact-item">
              <MapPin size={20} />
              <span>Ground Floor, EXIMBYSJ, C/o S.V. Jibhakate, Mohini Nagar, Behind Arti Theatre, Wardha – 442001, Maharashtra, India.</span>
            </div>
            <div className="footer-whatsapp">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <path d="M22 12c0-4.9-3.9-8.8-8.8-8.8Q4.7 3.2 0 8.2c0 1.8.8 3.6 2.1 4.8l-1.2 4c-.2.6-.4 1.2-.4 1.9l4 1.2c.7.1 1.3.2 1.9.4L8.2 22c1.1.5 2.3.8 3.6.8 4.9 0 8.8-3.9 8.8-8.8z" />
                <line x1="16" y1="12" x2="16" y2="12" />
                <line x1="16" y1="12" x2="18" y2="14" />
              </svg>
              <span>Chat on WhatsApp</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 EXIMBYSJ. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <a href="#supplier">Become a Supplier</a>
            <a href="#resources">Government Resources</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;