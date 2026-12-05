import { COMPANY } from '../data/site';
import { Mail, Phone, MapPin } from 'lucide-react';
import '../styles/footer.css';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products & Services', href: '#products' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer section section-dark">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-name">Ridhan</span>
            <span className="logo-tag">EXIM</span>
          </div>
          <p className="footer-tagline">{COMPANY.tagline}</p>
          <div className="footer-social">
            {/* Social icons only added when URLs are supplied by the client */}
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <ul>
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-contact">
          <div className="footer-contact-item">
            <Mail size={20} />
            <span>{COMPANY.email}</span>
          </div>
          <div className="footer-contact-item">
            <Phone size={20} />
            <span>{COMPANY.phone}</span>
          </div>
          <div className="footer-contact-item">
            <MapPin size={20} />
            <span>Nashik, Maharashtra, India.</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="copyright">
            © {currentYear} {COMPANY.name}. All rights reserved.
          </p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <span>•</span>
            <a href="#terms">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


