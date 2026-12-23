import { Link2 } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import "../styles/footer.css";

const Footer = () => {
  const logoUrl = "/images/logo.svg";

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Services", href: "#services" },
    { label: "Global Markets", href: "#markets" },
    { label: "Contact Us", href: "#contact" },
  ];

  const productLinks = [
    "Dehydrated Onion Flakes",
    "Dehydrated Onion Powder",
    "Dehydrated Garlic Flakes",
    "Dehydrated Garlic Powder",
  ];

  // Configurable social media — only entries with a real URL are rendered.
  // Add more as official profiles become available.
  const socialLinks = [
    { icon: "whatsapp", url: "https://wa.me/919076397946", label: "WhatsApp" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logoUrl} alt="Symbio Exportss Logo" onError={(e) => { e.target.style.display = 'none'; }} />
              <div className="footer-brand-name">SYMBIO EXPORTSS</div>
            </div>
            <div className="footer-tagline">24×7 Worldwide Trade</div>
            <div className="footer-description">
              Your export partner for dehydrated onion and garlic products,
              connecting Indian products with international business
              opportunities.
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <div className="footer-links">
              {quickLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-section">
            <h4>Products</h4>
            <div className="footer-links">
              {productLinks.map((product) => (
                <a key={product} href="#products">
                  {product}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">📞</span>
              <span>Phone: +91 9076397946</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">✉️</span>
              <span>Email: symbioexportss@gmail.com</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">📍</span>
              <span>Location: Sangmeshwer, Konkan, India.</span>
            </div>
            <div className="footer-social">
              {socialLinks
                .filter((social) => social.url)
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.label}
                    aria-label={social.label}
                  >
                    {social.icon === "whatsapp" ? (
                      <WhatsAppIcon size={18} />
                    ) : (
                      <Link2 size={18} strokeWidth={2} />
                    )}
                  </a>
                ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Symbio Exportss. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

