import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';
import { useCart } from '../context/CartContext.jsx';
import { navLinks, business } from '../data/content.js';
import { navigateTo } from '../utils/scroll.js';
import '../styles/Navbar.css';

export default function Navbar() {
  const { totalCount, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      // Highlight the section currently under the navbar.
      const probe = window.scrollY + 140;
      let current = 'home';
      navLinks.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Locks page scroll while the mobile panel is open.
  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [menuOpen]);

  // Closes the mobile panel if the viewport grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)');
    const onChange = (e) => e.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const go = (id) => {
    setMenuOpen(false);
    navigateTo(id);
  };

  const goToShop = () => {
    setMenuOpen(false);
    navigateTo('products');
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => {
            e.preventDefault();
            go('home');
          }}
          aria-label={`${business.name} — home`}
        >
          <Logo />
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`navbar__link ${active === link.id ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                go(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__cart"
            onClick={openCart}
            aria-label={`Open cart, ${totalCount} item${totalCount === 1 ? '' : 's'}`}
          >
            <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
              <path
                d="M6.5 8h11l-.9 10.2a2 2 0 0 1-2 1.8H9.4a2 2 0 0 1-2-1.8L6.5 8Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M9.2 8V6.6a2.8 2.8 0 0 1 5.6 0V8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
            <span className="navbar__cart-count" aria-hidden="true">
              {totalCount}
            </span>
          </button>

          <button type="button" className="btn btn--primary navbar__shop" onClick={goToShop}>
            Shop Now
          </button>

          <button
            type="button"
            className={`navbar__burger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`navbar__mobile ${menuOpen ? 'is-open' : ''}`}>
        <nav aria-label="Mobile">
          {navLinks.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`navbar__mobile-link ${active === link.id ? 'is-active' : ''}`}
              style={{ '--i': i }}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                go(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="btn btn--primary btn--block navbar__mobile-shop"
            style={{ '--i': navLinks.length }}
            tabIndex={menuOpen ? 0 : -1}
            onClick={goToShop}
          >
            Shop Kitty-fy
          </button>
        </nav>
      </div>
    </header>
  );
}
