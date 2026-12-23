import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/site.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-active' : ''}`}>
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="SRINIVAS TRADECORE home">
          <span className="brand__mark" aria-hidden="true">
            <img src="/images/logo.jpeg" alt="" className="brand__logo" width="40" height="40" />
          </span>
          <span className="brand__name">
            <strong>SRINIVAS</strong>
            <small>TRADECORE</small>
          </span>
        </a>

        <ul id="primary-navigation" className={`nav-links${menuOpen ? ' is-open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
          <li className="nav-links__mobile-cta">
            <a className="btn btn--gold" href="#contact" onClick={closeMenu}>
              Request a Quote <ArrowUpRight size={16} />
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <a className="btn btn--gold btn--small navbar-cta" href="#contact">
            Request a Quote <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
