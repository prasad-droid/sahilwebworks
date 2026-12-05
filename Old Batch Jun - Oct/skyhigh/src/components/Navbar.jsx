import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.jpeg';
import LanguageDropdown from './LanguageDropdown';
import { useLanguage } from '../context/LanguageContext';
import '../styles/navbar.css';

const navItems = [
  { key: 'home', href: '#home' },
  { key: 'about', href: '#about' },
  { key: 'company', href: '#company' },
  { key: 'products', href: '#products' },
  { key: 'process', href: '#process' },
  { key: 'testimonials', href: '#testimonials' },
  { key: 'contact', href: '#contact' },
];

const Navbar = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = navItems.map(({ key, href }) => ({ name: t(`nav.${key}`), href }));

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={(e) => handleNavClick(e, '#home')}>
          <img
            src={logo}
            alt="SkyHigh RP Global EXIM Enterprises Logo"
            className="navbar-logo-img"
          />
          <div className="navbar-logo-text">
            <span>SkyHigh RP Global</span>
            <span className="navbar-logo-subtitle">EXIM Enterprises</span>
          </div>
        </a>

        <div className="navbar-menu">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="navbar-link"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <LanguageDropdown />
          <a
            href="#inquiry"
            className="navbar-cta"
            onClick={(e) => handleNavClick(e, '#inquiry')}
          >
            {t('nav.requestQuote')}
          </a>
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={t('nav.toggleMenu')}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div className={`navbar-mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="navbar-mobile-link"
            onClick={(e) => handleNavClick(e, link.href)}
          >
            {link.name}
          </a>
        ))}
        <div className="navbar-mobile-language">
          <span className="navbar-mobile-language-label">{t('nav.language')}:</span>
          <LanguageDropdown />
        </div>
        <a
          href="#inquiry"
          className="navbar-mobile-cta"
          onClick={(e) => handleNavClick(e, '#inquiry')}
        >
          {t('nav.requestQuote')}
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
