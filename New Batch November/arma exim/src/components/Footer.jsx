import { Phone, Mail, MessageCircle, MapPin, ArrowUp } from 'lucide-react';
import Logo from './Logo.jsx';
import { company, products, DEFAULT_WHATSAPP_MESSAGE } from '../data/products.js';
import '../styles/footer.css';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#products', label: 'Products' },
  { href: '#approach', label: 'Our Approach' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact Us' },
];

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo variant="light" />
          <p className="footer__description">
            ARMA EXIM is an import-export business connecting products with international markets
            across agricultural, textile, packaging, healthcare supply, and food categories.
          </p>
          <a
            className="btn btn--whatsapp btn--sm"
            href={`${company.whatsapp}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp Inquiry
          </a>
        </div>

        <nav className="footer__col" aria-label="Quick links">
          <h3>Quick Links</h3>
          <ul>
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Product categories">
          <h3>Products</h3>
          <ul>
            {products.map((product) => (
              <li key={product.id}>
                <a href="#products">{product.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col footer__contact">
          <h3>Contact</h3>
          <ul>
            <li>
              <a href={`tel:${company.phoneLink}`}>
                <Phone size={16} aria-hidden="true" /> {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`}>
                <Mail size={16} aria-hidden="true" /> {company.email}
              </a>
            </li>
            <li>
              <a
                href={`${company.whatsapp}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
              </a>
            </li>
            <li className="footer__address">
              <span>
                <MapPin size={16} aria-hidden="true" />
              </span>
              <span>{company.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {year} ARMA EXIM. All Rights Reserved.</p>
          <p className="footer__credits">
            Photography via{' '}
            <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener noreferrer">
              Wikimedia Commons
            </a>{' '}
            contributors (CC BY / CC BY-SA / Public Domain).
          </p>
          <a href="#home" className="footer__top" aria-label="Back to top">
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
