import { useState, useEffect, useRef } from "react";
import { Menu, X, Home, Mail, Phone, ArrowRight } from "lucide-react";
import "../styles/navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleSectionChange = () => {
      const sections = ["home", "about", "products", "services", "markets", "contact"];
      let current = "home";

      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom > 150) {
            current = sectionId;
          }
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("scroll", handleSectionChange);
    window.addEventListener("load", handleSectionChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", handleSectionChange);
      window.removeEventListener("load", handleSectionChange);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 70;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  const logoUrl = "https://drive.google.com/uc?export=view&id=1sbAoj9IugOpAFm31OP7ZMmRhPwPXcSk4";

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "products", label: "Products" },
    { id: "services", label: "Services" },
    { id: "markets", label: "Global Markets" },
    { id: "contact", label: "Contact Us" },
  ];

  return (
    <>
      <nav
        className={`navbar ${scrolled ? "scrolled" : "transparent"}`}
        ref={navRef}
      >
        <div className="navbar-container">
          <div className="navbar-logo" onClick={() => scrollToSection("home")} style={{ cursor: "pointer" }}>
            <img src={logoUrl} alt="Symbio Exportss Logo" onError={(e) => { e.target.style.display = 'none'; }} />
            <div>
              <div className="navbar-brand">Symbio Exportss</div>
              <div className="navbar-tagline">24×7 Worldwide Trade</div>
            </div>
          </div>

          <div className="navbar-links">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={activeSection === link.id ? "active" : ""}
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
              </a>
            ))}
            <button className="navbar-cta" onClick={() => scrollToSection("contact")}>
              Send Inquiry <ArrowRight size={16} />
            </button>
          </div>

          <button className="navbar-hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <>
          <div className="mobile-menu-overlay active" onClick={() => setMobileOpen(false)} />
          <div className="mobile-menu active">
            <div className="mobile-menu-header">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <img src={logoUrl} alt="Logo" style={{ height: 32 }} onError={(e) => { e.target.style.display = 'none'; }} />
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#173D2C" }}>Symbio Exportss</div>
                  <div style={{ fontSize: 10, color: "#4D8155", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>24×7 Worldwide Trade</div>
                </div>
              </div>
              <button onClick={() => setMobileOpen(false)} className="close-btn" style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                <X size={24} strokeWidth={2.5} />
              </button>
            </div>
            <div className="mobile-menu-links">
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`} onClick={() => setMobileOpen(false)}>
                  {link.label}
                </a>
              ))}
            </div>
            <button className="mobile-menu-cta" onClick={() => { setMobileOpen(false); scrollToSection("contact"); }}>
              Send Inquiry
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;

