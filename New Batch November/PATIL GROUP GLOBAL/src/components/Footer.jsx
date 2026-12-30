const DIVISION_LINKS = [
  { label: "Agricultural Products", href: "#agricultural-products" },
  { label: "Engineering Products", href: "#engineering-products" },
  { label: "Handicrafts", href: "#handicrafts" },
  { label: "Yoga & Wellness", href: "#yoga-wellness" },
  { label: "Professional Consulting", href: "#professional-consulting" },
  { label: "Export & Import", href: "#export-import" }
];

const COMPANY_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Mission & Vision", href: "#mission-vision" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Privacy Policy", href: "#privacy-policy" },
  { label: "Request a Quotation", href: "#rfq" }
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#home" className="brand" aria-label="PATIL GROUP GLOBAL — home">
              <span className="brand-mark" aria-hidden="true">PG</span>
              <span className="brand-text">
                <span className="brand-name">PATIL GROUP GLOBAL</span>
                <br />
                <span className="brand-sub">Export–Import · Services</span>
              </span>
            </a>
            <p style={{ marginTop: 18 }}>
              Connecting India to the World — an India-based diversified company for
              export–import and professional services, built on quality and trust.
            </p>
          </div>

          <nav aria-label="Business divisions">
            <h3>Business Divisions</h3>
            <ul>
              {DIVISION_LINKS.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3>Company</h3>
            <ul>
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <h3>Contact Us</h3>
            <ul className="footer-contact">
              <li>
                <span className="fc-icon" aria-hidden="true">✉️</span>
                <a href="mailto:rajupatilofficial17@gmail.com">rajupatilofficial17@gmail.com</a>
              </li>
              <li>
                <span className="fc-icon" aria-hidden="true">📞</span>
                <a href="tel:+919370525079">+91 9370525079</a>
              </li>
              <li>
                <span className="fc-icon" aria-hidden="true">💬</span>
                <a href="https://wa.me/919370525079" target="_blank" rel="noreferrer">
                  WhatsApp: +91 9370525079
                </a>
              </li>
              <li>
                <span className="fc-icon" aria-hidden="true">📍</span>
                <span>India — enquiries welcome worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} PATIL GROUP GLOBAL. All rights reserved.</span>
          <span>
            <a href="#privacy-policy">Privacy Policy</a> ·{" "}
            <a href="#faq">FAQ</a> ·{" "}
            <a href="#contact">Contact Us</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
