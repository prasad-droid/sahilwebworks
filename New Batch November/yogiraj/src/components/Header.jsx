import { useEffect, useState } from 'react'
import '../styles/Header.css'

const navLinks = [
  { href: '#about', label: 'About Us', sub: 'आमच्याबद्दल' },
  { href: '#services', label: 'Services', sub: 'सेवा / उत्पादने' },
  { href: '#activities', label: 'Activities', sub: '' },
  { href: '#contact', label: 'Contact Us', sub: 'संपर्क करा' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onResize = () => {
      if (window.innerWidth > 980) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [menuOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      const headerOffset = 90
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <a className="brand" href="#home" onClick={(e) => handleNavClick(e, '#home')} aria-label="YOGIRAJ home">
          <img src="/logo.jpg" alt="YOGIRAJ logo" className="brand-logo" />
          <div className="brand-text">
            <span className="brand-name">YOGIRAJ</span>
            <span className="brand-tagline">Language Learning for Bright Future</span>
          </div>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav id="main-nav" className={`main-nav ${menuOpen ? 'open' : ''}`}>
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="nav-link" href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                  <span className="nav-label">{link.label}</span>
                  {link.sub && <span className="nav-sub">{link.sub}</span>}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary nav-cta" href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>
            Start Learning
            <span className="nav-cta-sub">/ Enquire Now</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
