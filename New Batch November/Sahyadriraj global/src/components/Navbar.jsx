import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../data/content.js'
import { scrollToSection } from '../utils/scroll.js'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((link) => document.getElementById(link.id)).filter(Boolean)
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -60% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleNav = (event, id) => {
    event.preventDefault()
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <div className="nav-container">
        <a className="brand" href="#home" onClick={(event) => handleNav(event, 'home')} aria-label="SAHYADRIRAJ GLOBAL — go to home">
          <span className="brand-mark" aria-hidden="true">SG</span>
          <span className="brand-name">
            <strong>SAHYADRIRAJ</strong>
            <span>GLOBAL</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => handleNav(event, link.id)}
                  className={activeSection === link.id ? 'active' : ''}
                  aria-current={activeSection === link.id ? 'page' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="nav-cta" href="#contact" onClick={(event) => handleNav(event, 'contact')}>
          Send an Enquiry <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(event) => handleNav(event, link.id)}
                tabIndex={menuOpen ? 0 : -1}
                className={activeSection === link.id ? 'active' : ''}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a className="mobile-nav-cta" href="#contact" onClick={(event) => handleNav(event, 'contact')} tabIndex={menuOpen ? 0 : -1}>
              Send an Enquiry <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
