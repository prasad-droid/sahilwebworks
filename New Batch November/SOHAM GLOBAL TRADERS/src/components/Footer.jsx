import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS, NAV_LINKS, waLink } from '../data/site';
import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p className="footer__blurb">
            An India-based exporter of natural cotton handbags and reusable shopping bags — quality
            you can carry, designs made for your brand.
          </p>
          <p className="footer__contact-line">
            <Phone aria-hidden="true" /> {BUSINESS.phoneDisplay}
          </p>
          <p className="footer__contact-line">
            <Mail aria-hidden="true" /> {BUSINESS.email}
          </p>
        </div>

        <nav className="footer__col" aria-label="Footer navigation">
          <h3 className="footer__heading">Quick Links</h3>
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className="footer__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h3 className="footer__heading">Get In Touch</h3>
          <address className="footer__address">
            {BUSINESS.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <a
            className="btn btn--ghost-light btn--sm footer__whatsapp"
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>{`© ${year} ${BUSINESS.name}. All Rights Reserved.`}</p>
          <p>Cotton Handbags &amp; Shopping Bags Exporter</p>
        </div>
      </div>
    </footer>
  );
}
