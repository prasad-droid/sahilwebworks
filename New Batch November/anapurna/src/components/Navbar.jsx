import { useEffect, useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { business } from '../data/translations.js';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { useScrolled } from '../hooks/useReveal.js';
import './Navbar.css';

const LINKS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'products', key: 'products' },
  { id: 'why-us', key: 'whyUs' },
  { id: 'contact', key: 'contact' },
];

export default function Navbar() {
  const { t, lang } = useLanguage();
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the language changes or the user scrolls.
  useEffect(() => setOpen(false), [lang]);
  useEffect(() => {
    if (scrolled) setOpen(false);
  }, [scrolled]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  const go = (id) => (event) => {
    event.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={`navbar${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="navbar__inner container">
        <a className="navbar__brand" href="#home" onClick={go('home')}>
          <img
            className="navbar__logo"
            src="/images/logo.svg"
            alt="अन्नपूर्णा होममेड प्रिमिक्स लोगो"
            width="44"
            height="44"
            loading="eager"
            decoding="async"
          />
          <span className="navbar__brand-text">
            <span className="navbar__brand-name" lang="mr">
              {business.nameMr}
            </span>
            <span className="navbar__brand-sub">Annapurna Homemade Premix</span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="मुख्य नेव्हिगेशन">
          {LINKS.map((link) => (
            <a key={link.id} className="navbar__link" href={`#${link.id}`} onClick={go(link.id)}>
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <LanguageSwitcher />
          <a
            className="btn btn--primary navbar__order"
            href="#contact"
            onClick={go('contact')}
          >
            <ShoppingBag size={17} aria-hidden="true" />
            {t.nav.orderNow}
          </a>
          <button
            type="button"
            className={`navbar__burger${open ? ' is-active' : ''}`}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="navbar__burger-bar" />
            <span className="navbar__burger-bar" />
            <span className="navbar__burger-bar" />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div id="mobile-menu" className="navbar__mobile" hidden={!open}>
        <nav aria-label="मोबाईल नेव्हिगेशन">
          {LINKS.map((link, i) => (
            <a
              key={link.id}
              className="navbar__mobile-link"
              href={`#${link.id}`}
              onClick={go(link.id)}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {t.nav[link.key]}
            </a>
          ))}
          <a className="btn btn--primary navbar__mobile-order" href="#contact" onClick={go('contact')}>
            <ShoppingBag size={17} aria-hidden="true" />
            {t.nav.orderNow}
          </a>
        </nav>
      </div>
      <button
        type="button"
        className="navbar__backdrop"
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => setOpen(false)}
        hidden={!open}
      />
    </header>
  );
}
