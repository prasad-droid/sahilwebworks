import { useEffect, useState } from 'react';
import '../styles/header.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Products', href: '#products' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header${scrolled || open ? ' site-header--solid' : ''}`}>
      <div className="container header__inner">
        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
          aria-label="Mohini Enterprises - Home"
        >
          <svg
            className="logo__mark"
            viewBox="0 0 64 64"
            aria-hidden="true"
          >
            <circle cx="32" cy="32" r="30" fill="none" stroke="#D6A746" strokeWidth="3" />
            <path d="M32 10 C41 18 44 30 32 54 C20 30 23 18 32 10 Z" fill="#254D35" />
            <path d="M32 16 V46" stroke="#FAF6EB" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
          <span className="logo__text">
            Mohini
            <small>Enterprises</small>
          </span>
        </a>

        <nav
          id="primary-navigation"
          className={`main-nav${open ? ' main-nav--open' : ''}`}
          aria-label="Primary"
        >
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="btn btn--primary btn--sm nav-cta"
            onClick={closeMenu}
          >
            Enquire Now
          </a>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
