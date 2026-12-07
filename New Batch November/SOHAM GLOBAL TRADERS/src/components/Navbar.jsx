import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { NAV_LINKS, waLink } from '../data/site';
import Logo from './Logo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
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

  const closeMenu = () => setOpen(false);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Logo />
        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="navbar__link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="navbar__actions">
          <a className="btn btn--primary btn--sm navbar__cta" href={waLink()}>
            <MessageCircle aria-hidden="true" />
            <span>Enquire</span>
          </a>
          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        className={`navbar__mobile${open ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        {NAV_LINKS.map((link) => (
          <a key={link.href} className="navbar__mobile-link" href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a className="btn btn--primary navbar__mobile-cta" href={waLink()} onClick={closeMenu}>
          <MessageCircle aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>
      </nav>
    </header>
  );
}
