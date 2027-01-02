import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/siteData.js';
import { goToEnquiry } from '../utils/enquiry.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = ['home', 'about', 'products', 'services', 'experience', 'contact'];
      let current = '#home';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = `#${id}`;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand" aria-label="Arbab International — home" onClick={close}>
          <span className="brand-logo-tile">
            <img src="/media/logo.png" alt="Arbab International logo" width="104" height="58" />
          </span>
          <span className="brand-text">
            <span className="brand-name">ARBAB <em>INTERNATIONAL</em></span>
            <span className="brand-tag">Your Trusted Partner in Global Trade</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={active === l.href ? 'is-active' : ''}>
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="btn btn-gold btn-nav"
          onClick={() => { close(); goToEnquiry('', ''); }}
        >
          Request an Enquiry
        </button>

        <button
          type="button"
          className={`burger ${open ? 'burger--open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              style={{ transitionDelay: open ? `${i * 45}ms` : '0ms' }}
              className={active === l.href ? 'is-active' : ''}
            >
              {l.label}
              <span aria-hidden="true">→</span>
            </a>
          ))}
          <button
            type="button"
            className="btn btn-gold btn-block"
            onClick={() => { close(); goToEnquiry('', ''); }}
          >
            Request an Enquiry
          </button>
          <p className="mobile-menu-note">EXPORT · IMPORT · GLOBAL SOURCING · INTERNATIONAL TRADE</p>
        </nav>
      </div>
    </header>
  );
}
