import Logo from './Logo.jsx';
import { business, navLinks, waLink, mapsLink } from '../data/content.js';
import { featuredProduct } from '../data/products.js';
import { navigateTo } from '../utils/scroll.js';
import '../styles/Footer.css';

export default function Footer() {
  const year = business.copyrightYear;
  const go = (id) => navigateTo(id);

  return (
    <footer className="footer">
      <div className="footer__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path
            d="M0 40c180 30 360 30 540 12s360-40 540-24 180 42 360 42V0H0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="container footer__inner">
        <div className="footer__brand">
          <button
            type="button"
            className="footer__logo"
            onClick={() => go('home')}
            aria-label={`${business.name} — back to top`}
          >
            <Logo variant="light" />
          </button>

          <p>
            Infynext Global Solutions brings useful pet products to cat owners and pet owners
            across India, with Kitty-fy Cat Litter as our featured product.
          </p>

          <div className="footer__social">
            <a
              className="footer__wa"
              href={waLink(`Hello ${business.name}, I would like to know more about your pet products.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.9.53 3.68 1.45 5.2L2 22.2l5.3-1.6a9.8 9.8 0 0 0 4.74 1.22c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm5.7 13.9c-.24.68-1.4 1.32-1.93 1.36-.5.05-.96.23-3.24-.68-2.72-1.07-4.44-3.84-4.58-4.02-.13-.18-1.1-1.46-1.1-2.78 0-1.32.7-1.97.94-2.24.25-.27.54-.34.72-.34l.52.01c.17 0 .4-.06.62.47.24.57.8 1.98.87 2.12.07.14.11.3.02.48-.09.18-.13.3-.27.46l-.4.47c-.13.13-.27.28-.12.54.15.27.66 1.08 1.41 1.75.97.86 1.78 1.13 2.04 1.26.26.14.41.11.56-.07.15-.18.64-.75.81-1 .17-.27.35-.22.58-.13.24.09 1.5.71 1.76.84.26.13.43.2.5.31.06.11.06.64-.18 1.32Z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <nav className="footer__col" aria-label="Footer navigation">
          <h2 className="footer__title">Quick Links</h2>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="footer__title">Product</h2>
          <ul>
            <li>
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  go('products');
                }}
              >
                {featuredProduct.name}
              </a>
            </li>
            <li>
              <a
                href="#product-info"
                onClick={(e) => {
                  e.preventDefault();
                  go('product-info');
                }}
              >
                Product Information
              </a>
            </li>
            <li>
              <a
                href="#why-us"
                onClick={(e) => {
                  e.preventDefault();
                  go('why-us');
                }}
              >
                Why Choose Us
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  go('contact');
                }}
              >
                Request a Price
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__col footer__contact">
          <h2 className="footer__title">Contact</h2>
          <ul>
            <li>
              <a href={`tel:${business.phoneRaw}`}>{business.phone}</a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="footer__email">
                {business.email}
              </a>
            </li>
            <li>
              <a href={mapsLink()} target="_blank" rel="noopener noreferrer">
                {business.address.line1},<br />
                {business.address.line2}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p className="footer__tag">Pet products · Kitty-fy Cat Litter · Ordering across India</p>
        </div>
      </div>
    </footer>
  );
}
