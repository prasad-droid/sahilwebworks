import { useEffect, useState } from 'react';
import { ArrowRight, CloseIcon, MenuIcon } from './icons.jsx';
import './Header.css';

const NAV_LINKS = [
  { id: 'home', label: 'Home', hi: 'होम' },
  { id: 'about', label: 'About Us', hi: 'आमच्याबद्दल' },
  { id: 'products', label: 'Services / Products', hi: 'सेवा / उत्पादने' },
  { id: 'contact', label: 'Contact Us', hi: 'संपर्क करा' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  // Sticky header scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    );
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on Escape
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header__inner">
        <a className="header__logo" href="#home" aria-label="SHANEXO — back to top">
          <img
            src="assets/logo-mark.jpg"
            alt="SHANEXO logo — tote bags and agarbatti exporter"
            width="1045"
            height="355"
          />
        </a>

        <nav
          className={`header__nav${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          <ul className="header__links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`header__link${active === link.id ? ' is-active' : ''}`}
                  onClick={closeMenu}
                >
                  <span>{link.label}</span>
                  <span className="header__link-hi">{link.hi}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--gold header__cta" href="#contact" onClick={closeMenu}>
            Enquire Now
            <ArrowRight size={17} />
          </a>
        </nav>

        <button
          className={`header__burger${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>
    </header>
  );
}
