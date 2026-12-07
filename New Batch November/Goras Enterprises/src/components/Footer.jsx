import { business } from '../data/content.js';
import { navigateTo } from '../utils/scroll.js';
import { Phone, Mail, MapPin } from 'lucide-react';
import '../styles/Footer.css';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">GORAS ENTERPRISES</span>
          <p className="footer__tagline">{business.tagline}</p>
          <p className="footer__desc">
            Your dependable Indian sourcing and merchant export partner for textiles and home
            textile products.
          </p>
        </div>

        <nav className="footer__links" aria-label="Footer">
          <h3>Quick Links</h3>
          <ul>
            {QUICK_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__contact">
          <h3>Contact</h3>
          <ul>
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${business.phoneRaw}`}>{business.phone}</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>{business.address.full}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            © {year} {business.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
