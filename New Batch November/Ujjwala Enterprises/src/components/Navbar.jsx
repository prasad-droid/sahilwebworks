import { useEffect, useState } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { NAV_LINKS, BUSINESS } from '../data/site.js'
import { scrollToSection } from '../utils/scroll.js'
import useActiveSection from '../hooks/useActiveSection.js'
import '../styles/navbar.css'

const SECTION_IDS = NAV_LINKS.map((link) => link.id)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-locked', open)
    return () => document.body.classList.remove('nav-locked')
  }, [open])

  const handleNav = (id) => {
    setOpen(false)
    scrollToSection(id)
  }

  const solid = scrolled || open

  return (
    <header className={`navbar${solid ? ' navbar--solid' : ''}`}>
      <div className="navbar__inner">
        <a
          href="#home"
          className="navbar__logo"
          onClick={(e) => {
            e.preventDefault()
            handleNav('home')
          }}
          aria-label={`${BUSINESS.name} – back to top`}
        >
          <img src="/brand/logo-mark.svg" alt="" width="46" height="46" aria-hidden="true" />
          <span className="navbar__wordmark">
            <strong>{BUSINESS.name}</strong>
            <small>{BUSINESS.tagline}</small>
          </span>
        </a>

        <nav
          className={`navbar__menu${open ? ' is-open' : ''}`}
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`navbar__link${active === link.id ? ' is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                handleNav(link.id)
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="btn btn--gold navbar__cta"
            onClick={() => handleNav('contact')}
          >
            Request a Quote
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </nav>

        <button
          type="button"
          className="navbar__burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}
