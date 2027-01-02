import Logo from "./Logo.jsx";
import { IconPin, IconPhone, IconMail, IconWhatsApp } from "./Icons.jsx";
import { EMAIL, LOCATION, PHONE_DISPLAY, PHONE_TEL, WA_LINK } from "../data/site.js";

const QUICK_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "products", label: "Products" },
  { id: "services", label: "Export Services" },
  { id: "contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo dark />
          <p className="footer-tagline">Quality Beyond Borders</p>
          <p className="footer-desc">
            An India-based merchant export company specialising in sourcing and exporting Indian
            Jaggery Powder to international markets.
          </p>
          <a className="footer-wa" href={WA_LINK} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp size={17} /> Chat on WhatsApp
          </a>
        </div>

        <nav className="footer-col" aria-label="Quick links">
          <h3>Quick Links</h3>
          <ul>
            {QUICK_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h3>Get in Touch</h3>
          <ul className="footer-contact">
            <li>
              <a href={PHONE_TEL}>
                <IconPhone size={17} /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>
                <IconMail size={17} /> {EMAIL}
              </a>
            </li>
            <li>
              <span>
                <IconPin size={17} /> {LOCATION}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 DIVATE NEXUS. All Rights Reserved.</p>
          <p className="footer-credits">
            Photography: Thamizhpparithi Maari (CC BY-SA 3.0), Ezhuttukari (CC BY-SA 3.0),
            Mangosapiens (CC BY-SA 4.0), Giridhar Appaji Nag Y (CC BY 2.0) — via Wikimedia Commons.
          </p>
        </div>
      </div>
    </footer>
  );
}
