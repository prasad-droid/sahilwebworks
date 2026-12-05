import { Phone, Mail, MapPin } from 'lucide-react';
import logo from '../assets/logo.jpeg';
import { useLanguage } from '../context/LanguageContext';
import '../styles/footer.css';

const currentYear = new Date().getFullYear();

const quickLinkKeys = [
  { key: 'nav.home', href: '#home' },
  { key: 'nav.about', href: '#about' },
  { key: 'footer.ourVisionMission', href: '#company' },
  { key: 'nav.products', href: '#products' },
  { key: 'nav.process', href: '#process' },
  { key: 'nav.testimonials', href: '#testimonials' },
  { key: 'nav.contact', href: '#contact' },
];

const Footer = () => {
  const { t } = useLanguage();
  const products = t('products.items');

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src={logo}
                alt="SkyHigh RP Global EXIM Enterprises Logo"
                className="footer-logo-img"
              />
              <div className="footer-logo-text">
                <span className="footer-logo-name">SkyHigh RP Global</span>
                <span className="footer-logo-subtitle">EXIM Enterprises</span>
              </div>
            </div>
            <p className="footer-tagline">{t('footer.tagline')}</p>
            <p className="footer-description">
              {t('footer.description')}
            </p>
          </div>

          <div className="footer-section">
            <h3>{t('footer.quickLinks')}</h3>
            <ul className="footer-links">
              {quickLinkKeys.map(({ key, href }) => (
                <li key={key}>
                  <a href={href} onClick={(e) => handleNavClick(e, href)}>
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h3>{t('footer.products')}</h3>
            <ul className="footer-links">
              {products.map((product) => (
                <li key={product.name}>
                  <a href="#products" onClick={(e) => handleNavClick(e, '#products')}>
                    {product.name}
                  </a>
                </li>
              ))}
              <li>
                <a href="#inquiry" onClick={(e) => handleNavClick(e, '#inquiry')}>
                  {t('footer.requestQuote')}
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>{t('footer.contactInfo')}</h3>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <Phone size={16} />
                <a href="tel:+918177974851">+91 8177974851</a>
              </div>
              <div className="footer-contact-item">
                <Mail size={16} />
                <a href="mailto:salesexim@skyhighrp.com">salesexim@skyhighrp.com</a>
              </div>
              <div className="footer-contact-item">
                <MapPin size={16} />
                <span style={{ whiteSpace: 'pre-line' }}>{t('contact.officeAddress')}</span>
              </div>
            </div>
            <div style={{ marginTop: '1rem', borderRadius: '8px', overflow: 'hidden' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.123!2d73.858!3d18.605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDM2JzE4LjAiTiA3M8KwNTEnMjguOCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="150"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t('footer.locationTitle')}
              ></iframe>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t('footer.copyright', { year: currentYear })} <a href="https://www.sahilwebworks.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>{t('footer.designedBy')}</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
