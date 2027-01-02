import React from 'react';
import Icon from './Icons';
import { COMPANY, NAV_LINKS, whatsappLink } from '../data/content';

const PRODUCT_LINKS = [
  { label: 'Indian Spices', href: '#products' },
  { label: 'Dehydrated Onion Flakes', href: '#products' },
  { label: 'Dehydrated Garlic Flakes', href: '#products' },
  { label: 'Traditional Indian Items', href: '#products' },
];

const INDUSTRY_LINKS = [
  { label: 'Retailers & Supermarkets', href: '#industries' },
  { label: 'Food Processing', href: '#industries' },
  { label: 'Ready-to-Cook Industries', href: '#industries' },
  { label: 'Pharmaceutical Companies', href: '#industries' },
  { label: 'Wholesale & Bulk Buyers', href: '#industries' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo-row">
            <span className="brand-logo-wrap brand-logo-wrap--footer">
              <img src="/logo.jpg" alt="Blossom Bharat Global Trade logo" className="brand-logo" />
            </span>
            <span className="footer-brand-text">
              <strong>{COMPANY.name}</strong>
              <span>{COMPANY.tagline}</span>
            </span>
          </div>
          <p>
            India-based merchant exporter of Indian spices, dehydrated food products and traditional
            Indian items — connecting nation&rsquo;s cultivate growth to global markets.
          </p>
          <a
            className="footer-whatsapp"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} /> Chat on WhatsApp
          </a>
        </div>

        <nav aria-label="Footer">
          <h3>Quick Navigation</h3>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href + link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3>Product Categories</h3>
          <ul>
            {PRODUCT_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <h3 className="footer-subhead">Industry Applications</h3>
          <ul>
            {INDUSTRY_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Certifications &amp; Credentials</h3>
          <ul>
            <li>
              <a href="#credentials">Import Export Code (IEC)</a>
            </li>
            <li>
              <a href="#credentials">GST Registration</a>
            </li>
            <li>
              <a href="#credentials">Udyam Registration (MSME)</a>
            </li>
            <li>
              <a href="#credentials">View All Credentials</a>
            </li>
          </ul>

          <h3 className="footer-subhead">Contact</h3>
          <ul className="footer-contact">
            <li>
              <a href={COMPANY.phoneHref}>Phone: {COMPANY.phoneDisplay}</a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp: {COMPANY.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={COMPANY.emailHref}>Email: {COMPANY.email}</a>
            </li>
            <li>{COMPANY.address}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p className="footer-tagline">{COMPANY.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
