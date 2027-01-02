import { useEffect, useState } from 'react';
import logo from '../assets/logo.jpg';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth > 980) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const navHeight = document.querySelector('.navbar')?.offsetHeight || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="nav-inner container">
        <a className="nav-brand" href="#home" onClick={(e) => handleNavClick(e, '#home')} aria-label="PARUL TRADERS home">
          <img src={logo} alt="PARUL TRADERS logo" className="nav-logo" />
          <div className="nav-brand-text">
            <span className="nav-brand-name">PARUL TRADERS</span>
            <span className="nav-brand-tagline">Quality and Trust</span>
          </div>
        </a>

        <button
          className={`nav-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="nav-menu" className={`nav-menu ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="nav-link" href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="btn btn-primary nav-cta"
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Enquire Now
          </a>
        </nav>
      </div>
      {menuOpen && <button className="nav-backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
    </header>
  );
}

export default Navbar;
