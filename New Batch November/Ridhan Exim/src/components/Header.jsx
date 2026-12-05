import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../data/products';
import { WA_NUMBER_DISPLAY } from '../data/site';
import '../styles/header.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products & Services', href: '#products' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];

const scrollToSection = (href) => {
  const el = document.querySelector(href);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  setOpen(false);
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container header-inner">
        <a
          href="#home"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#home');
          }}
          aria-label="Ridhan EXIM Pvt. Ltd. - Home"
        >
          <img
            src="/logo.svg"
            alt="Ridhan EXIM logo"
            className="logo-mark"
          />
          <span className="logo-text">
            <span className="logo-name">Ridhan</span>
            <span className="logo-tag">EXIM</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a
            className="btn btn-gold btn-sm header-cta"
            href={getWhatsAppLink('business inquiry')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} />
            Get in Touch
          </a>
          <button
            className="nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <nav
        className={`nav-mobile${open ? ' open' : ''}`}
        aria-label="Mobile navigation"
      >
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          className="btn btn-gold nav-mobile-cta"
          href={getWhatsAppLink('business inquiry')}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={16} />
          Get in Touch
        </a>
      </nav>
    </header>
  );
};

export default Header;
