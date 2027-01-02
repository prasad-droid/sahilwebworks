import { useEffect, useState } from 'react';
import './Header.css';

const NAV_ITEMS = [
  { label: 'Home', sub: 'होम', href: '#home' },
  { label: 'About Us', sub: 'आमच्याबद्दल', href: '#about' },
  { label: 'Services / Products', sub: 'सेवा / उत्पादने', href: '#products' },
  { label: 'Contact Us', sub: 'संपर्क करा', href: '#contact' },
  { label: 'Testimonials', sub: 'ग्राहक अभिप्राय', href: '#testimonials' },
  { label: 'Product Brochures', sub: null, href: '#brochures' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth > 1080) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 88;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#home" onClick={(e) => handleNavClick(e, '#home')} aria-label="RMU EXIM LLP home">
          <img src="/images/logo.jpg" alt="RMU EXIM LLP logo" className="brand-logo" />
          <div className="brand-text">
            <span className="brand-name">RMU EXIM LLP</span>
            <span className="brand-tagline">Exporter of Indian Authentic &amp; Quality Products</span>
          </div>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" className={`main-nav ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a className="nav-link" href={item.href} onClick={(e) => handleNavClick(e, item.href)}>
                  <span className="nav-en">{item.label}</span>
                  {item.sub && <span className="nav-local">{item.sub}</span>}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary btn-sm nav-cta" href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>
            Enquire Now
          </a>
        </nav>
      </div>
    </header>
  );
}
