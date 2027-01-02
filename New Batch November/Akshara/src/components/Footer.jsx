import { SITE, SOCIAL_LINKS, whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from '../data/site'
import { CATEGORIES } from '../data/products'
import Icon from './Icons'

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'gallery', label: 'Product Gallery' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact Us' },
]

export default function Footer() {
  const go = (id) => (e) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const socials = SOCIAL_LINKS.filter((s) => s.url)

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#home" className="brand brand--footer" onClick={go('home')} aria-label="AKSHARA NOVAA EXIM — back to top">
            <img src={SITE.logo} alt="" className="brand-logo" width="52" height="52" loading="lazy" />
            <span className="brand-text">
              <strong>AKSHARA NOVAA EXIM</strong>
              <small>{SITE.tagline}</small>
            </span>
          </a>
          <p>
            AKSHARA NOVAA EXIM is an export-oriented business specialising in Terry Towels and Ladies
            Garments, connecting Indian manufacturers with domestic and international buyers.
          </p>

          {socials.length > 0 ? (
            <div className="footer-socials" aria-label="Social media">
              {socials.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={`AKSHARA NOVAA EXIM on ${s.label}`}>
                  <Icon name={s.id} size={19} />
                </a>
              ))}
            </div>
          ) : (
            <p className="footer-socials-note">
              {/* Social profile icons appear here once official profile links are verified. */}
              Official social media profiles coming soon.
            </p>
          )}
        </div>

        <nav className="footer-col" aria-label="Quick links">
          <h4>Quick Links</h4>
          <ul>
            {QUICK_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={go(l.id)}>
                  <Icon name="arrow" size={13} /> {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h4>Our Products</h4>
          <ul>
            {Object.values(CATEGORIES).map((c) => (
              <li key={c.id}>
                <a href="#products" onClick={go('products')}>
                  <Icon name="arrow" size={13} /> {c.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#gallery" onClick={go('gallery')}>
                <Icon name="arrow" size={13} /> Product Collection
                </a>
            </li>
            <li>
              <a href="#services" onClick={go('services')}>
                <Icon name="arrow" size={13} /> Business &amp; Export Services
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>
              <Icon name="pin" size={16} /> {SITE.address}
            </li>
            <li>
              <a href={SITE.phoneHref}>
                <Icon name="phone" size={16} /> {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" size={16} /> WhatsApp: {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={SITE.emailHref}>
                <Icon name="mail" size={16} /> {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 AKSHARA NOVAA EXIM. All Rights Reserved.</p>
          <p className="footer-tagline">Quality Products · Trusted Partnership · Global Reach</p>
        </div>
      </div>
    </footer>
  )
}
