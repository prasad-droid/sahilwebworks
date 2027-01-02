import { CONTACT, NAV_LINKS } from '../data/siteData.js';
import Icon from './Icons.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

const CATEGORY_LINKS = [
  { label: 'Agricultural Commodities', href: '#agriculture' },
  { label: 'Fashion & Jewellery', href: '#fashion' },
  { label: 'Home Décor & Lifestyle', href: '#decor' },
  { label: 'International Sourcing', href: '#services' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="brand-logo-tile brand-logo-tile--lg">
            <img src="/media/logo.png" alt="Arbab International logo" width="170" height="95" loading="lazy" />
          </span>
          <p className="footer-tagline">Your Trusted Partner in Global Trade</p>
          <p className="footer-keywords">EXPORT&nbsp; | &nbsp;IMPORT&nbsp; | &nbsp;GLOBAL SOURCING&nbsp; | &nbsp;INTERNATIONAL TRADE</p>
          <p className="footer-note">
            An emerging Export–Import enterprise backed by ~30 years of logistics, inventory
            management and warehousing experience. Focus markets: UAE · GCC · Selected African ·
            Emerging markets.
          </p>
          {CONTACT.email || CONTACT.phone ? (
            <div className="footer-contact">
              {CONTACT.email ? <a href={`mailto:${CONTACT.email}`}><Icon name="mail" size={16} /> {CONTACT.email}</a> : null}
              {CONTACT.phone ? <a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`}><Icon name="phone" size={16} /> {CONTACT.phone}</a> : null}
            </div>
          ) : null}
        </div>

        <nav aria-label="Footer quick links">
          <h3>Quick Links</h3>
          <ul>
            {NAV_LINKS.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>

        <nav aria-label="Product categories">
          <h3>Product Categories</h3>
          <ul>
            {CATEGORY_LINKS.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>

        <div className="footer-cta">
          <h3>Start a Trade Enquiry</h3>
          <p>Importers, wholesalers, distributors and sourcing partners are welcome to share their requirements.</p>
          <button type="button" className="btn btn-gold" onClick={() => goToEnquiry('', '')}>
            Request an Enquiry
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} ARBAB INTERNATIONAL. All rights reserved.</p>
          <p className="footer-credit">Company photography supplied · Additional stock photography via Unsplash</p>
        </div>
      </div>
    </footer>
  );
}
