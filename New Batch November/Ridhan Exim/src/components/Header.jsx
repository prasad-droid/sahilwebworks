import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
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

const scrollToSection = (href, setOpen) => {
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
            scrollToSection('#home', setOpen);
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

        <nav className="nav-desktop">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href, setOpen);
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
            href="#contact"
            className="btn btn-outline-light btn-lg"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#contact', setOpen);
            }}
          >
            Get in Touch
          </a>
          <button className="nav-toggle" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <nav className={`nav-mobile${open ? ' open' : ''}`}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href, setOpen);
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-mobile-cta">
          <a href={getWhatsAppLink('General Business Enquiry')} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
            <MessageCircle size={20} /> WhatsApp Us
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
