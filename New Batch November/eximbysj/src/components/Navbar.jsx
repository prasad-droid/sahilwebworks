/* ========================================
   Navbar Component
   ======================================== */

import { useState, useEffect } from 'react';
import { Menu, X, Mail, Phone, ArrowRight } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Our Process', href: '#process' },
    { name: 'Supplier Registration', href: '#supplier' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    document.body.style.overflow = isMobileMenuOpen ? 'auto' : 'hidden';
  };

  return (
    <nav className={`navbar ${isScrolled ? 'solid' : 'transparent'}`}>
      <div className="navbar-container">
        <div className="logo">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="EXIMBYSJ Logo"
          >
            <rect width="48" height="48" rx="12" fill="#183F35" />
            <path
              d="M12 16L24 8L36 16M12 24L24 32L36 24M12 32L24 40L36 32"
              stroke="#C7A15A"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="logo-text">
            EXIMBYSJ<span>Trade</span>
          </div>
        </div>

        <div className="nav-links">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={link.name === 'Home' ? 'active' : ''}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a href="#supplier" className="nav-become-supplier">
            <ArrowRight size={16} /> Become a Supplier
          </a>
          <a href="#contact" className="btn btn-primary nav-cta">
            Request a Quote
          </a>
        </div>

        <button
          className="mobile-menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div
        className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="mobile-menu-header">
          <div className="logo">
            <svg
              width="40"
              height="40"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="48" height="48" rx="12" fill="#183F35" />
              <path
                d="M12 16L24 8L36 16M12 24L24 32L36 24M12 32L24 40L36 32"
                stroke="#C7A15A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="logo-text">EXIMBYSJ</div>
          </div>
          <button className="mobile-menu-close" onClick={toggleMobileMenu} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        <div className="mobile-nav-links">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={toggleMobileMenu}>
              {link.name}
            </a>
          ))}
        </div>

        <div className="mobile-nav-actions">
          <a href="#supplier" className="nav-become-supplier" onClick={toggleMobileMenu}>
            <ArrowRight size={16} /> Become a Supplier
          </a>
          <a href="#contact" className="btn btn-primary nav-cta" onClick={toggleMobileMenu}>
            Request a Quote
          </a>
          <WhatsAppButton label="Chat on WhatsApp" variant="outline" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;