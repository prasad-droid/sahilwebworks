import React, { useEffect, useState } from 'react';
import { COMPANY, NAV_LINKS } from '../data/content';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#home" className="brand" aria-label="Blossom Bharat Global Trade — Home" onClick={close}>
          <span className="brand-logo-wrap">
            <img src="/logo.jpg" alt="Blossom Bharat Global Trade logo" className="brand-logo" />
          </span>
          <span className="brand-text">
            <span className="brand-name">Blossom Bharat</span>
            <span className="brand-sub">Global Trade</span>
          </span>
        </a>

        <nav className={`main-nav${open ? ' is-open' : ''}`} aria-label="Primary">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn-terracotta btn-nav" onClick={close}>
            Send Enquiry
          </a>
          <div className="nav-contact-mini">
            <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>
            <a href={COMPANY.emailHref}>{COMPANY.email}</a>
          </div>
        </nav>

        <button
          type="button"
          className={`hamburger${open ? ' is-open' : ''}`}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
