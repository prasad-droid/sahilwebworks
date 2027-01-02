import { useEffect, useState } from 'react'
import { NAV_ITEMS, SITE } from '../data/site'
import Icon from './Icons'

function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Header({ enquiryCount, onOpenEnquiry }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy for active nav highlighting
  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean)
    if (!sections.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  const go = (id) => {
    setMenuOpen(false)
    scrollToId(id)
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner container">
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            go('home')
          }}
          aria-label="AKSHARA NOVAA EXIM — home"
        >
          <img src={SITE.logo} alt="" className="brand-logo" width="48" height="48" />
          <span className="brand-text">
            <strong>AKSHARA NOVAA EXIM</strong>
            <small>Quality · Trust · Global Reach</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>

        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${active === item.id ? ' is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                go(item.id)
              }}
            >
              <span>{item.en}</span>
              <small lang="mr">{item.mr}</small>
            </a>
          ))}
          <button type="button" className="btn btn-gold btn-sm header-cta" onClick={() => go('products')}>
            Explore Products
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm header-enquiry"
            onClick={() => {
              setMenuOpen(false)
              onOpenEnquiry()
            }}
            aria-label={`Open enquiry list, ${enquiryCount} item${enquiryCount === 1 ? '' : 's'}`}
          >
            <Icon name="cart" size={17} /> Enquiry List
            {enquiryCount > 0 ? <span className="count-badge">{enquiryCount}</span> : null}
          </button>
        </nav>
      </div>
    </header>
  )
}
