import { useState } from "react";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Agricultural Products", href: "#agricultural-products" },
  { label: "Engineering Products", href: "#engineering-products" },
  { label: "Handicrafts", href: "#handicrafts" },
  { label: "Yoga & Wellness", href: "#yoga-wellness" },
  { label: "Professional Consulting", href: "#professional-consulting" },
  { label: "Export & Import", href: "#export-import" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact Us", href: "#contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <nav className="nav-inner" aria-label="Primary">
        <a href="#home" className="brand" aria-label="PATIL GROUP GLOBAL — home">
          <span className="brand-mark" aria-hidden="true">PG</span>
          <span className="brand-text">
            <span className="brand-name">PATIL GROUP GLOBAL</span>
            <br />
            <span className="brand-sub">Export–Import · Services</span>
          </span>
        </a>

        <div className="nav-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
          <a href="#rfq" className="btn btn-gold btn-sm nav-cta">Request a Quotation</a>
        </div>

        <button
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span></span><span></span><span></span>
        </button>
      </nav>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
        ))}
        <a href="#rfq" className="btn btn-gold" onClick={close}>Request a Quotation</a>
      </div>
    </header>
  );
}
