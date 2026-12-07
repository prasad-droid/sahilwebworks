import { useLanguage } from '../context/LanguageContext';
import { translations, business } from '../data/translations';
import { products } from '../data/products';
import { Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const { lang, pick } = useLanguage();
  const t = translations[lang];
  const year = new Date().getFullYear();

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#products', label: t.nav.products },
    { href: '#why-us', label: t.nav.whyUs },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img
            src={`${import.meta.env.BASE_URL}images/logo.svg`}
            alt={`${t.footer.brand} logo`}
            className="footer-logo"
            width="180"
            height="64"
          />
          <p className="footer-tagline">{t.footer.tagline}</p>
          <p className="footer-motto">{t.footer.taglineAlt}</p>
          <p className="footer-desc">{t.footer.description}</p>
        </div>

        <nav className="footer-col" aria-label={t.footer.quickLinks}>
          <h3>{t.footer.quickLinks}</h3>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-label={t.footer.ourProducts}>
          <h3>{t.footer.ourProducts}</h3>
          <ul>
            {products.map((p) => (
              <li key={p.id}>
                <a href="#products">{pick(p.name)}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col footer-contact">
          <h3>{t.footer.contactHeading}</h3>
          <ul>
            <li>
              <a href={`tel:${business.phoneRaw}`}>
                <Phone size={16} aria-hidden="true" /> {business.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`}>
                <Mail size={16} aria-hidden="true" /> {business.email}
              </a>
            </li>
            <li className="footer-address">
              <MapPin size={16} aria-hidden="true" /> <span>{business.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} {t.footer.rights.replace('© 2026 ', '')}</p>
          <p className="footer-bottom-tag">{t.footer.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
