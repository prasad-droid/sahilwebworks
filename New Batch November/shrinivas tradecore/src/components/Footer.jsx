import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import {
  COMPANY,
  FOOTER_LINKS,
  PRODUCT_CATEGORIES,
  WHATSAPP_LINK,
} from '../data/site.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <a className="footer__logo" href="#home" aria-label="SRINIVAS TRADECORE home">
            <span className="footer__logo-mark" aria-hidden="true">
              <img src="/images/logo.jpeg" alt="" className="footer__logo-img" width="42" height="42" />
            </span>
            <strong>SRINIVAS TRADECORE</strong>
          </a>
          <p className="footer__tagline">Global Reach, Local Trust.</p>
          <p className="footer__description">
            An India-based merchant export company connecting agricultural excellence with global business
            opportunities through quality-focused sourcing, competitive pricing and reliable partnerships.
          </p>
          <div className="footer__contact-actions">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} /> WhatsApp
            </a>
            <a href={`mailto:${COMPANY.email}`}>
              <Mail size={16} /> Email
            </a>
          </div>
        </div>

        <nav className="footer__column" aria-label="Footer navigation">
          <h3>Quick Navigation</h3>
          <ul>
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__column">
          <h3>Product Categories</h3>
          <ul>
            {PRODUCT_CATEGORIES.map((category) => (
              <li key={category.id}>
                <a href="#products">{category.title}</a>
              </li>
            ))}
            <li>
              <a href="#products">Grains &amp; Agro Commodities</a>
            </li>
            <li>
              <a href="#faq">View all enquiries</a>
            </li>
          </ul>
        </div>

        <div className="footer__column">
          <h3>Get in Touch</h3>
          <address>
            <span>Based in India</span>
            <a href={`tel:${COMPANY.phoneDigits}`}>{COMPANY.phoneDisplay}</a>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </address>
          <a className="footer__quote" href="#contact">
            Request a Quote <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} SRINIVAS TRADECORE. All rights reserved.</p>
        <p className="footer__statement">SRINIVAS TRADECORE – Global Reach, Local Trust.</p>
      </div>
    </footer>
  );
}
