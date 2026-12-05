import { Phone, Mail, MessageCircle } from 'lucide-react'
import { BUSINESS, NAV_LINKS, PRODUCTS } from '../data/site.js'
import { scrollToSection, scrollToTop } from '../utils/scroll.js'
import { whatsappLink } from '../utils/whatsapp.js'
import '../styles/footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  const go = (id) => (e) => {
    e.preventDefault()
    scrollToSection(id)
  }

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a
            href="#home"
            className="footer__logo"
            onClick={go('home')}
            aria-label={`${BUSINESS.name} – back to top`}
          >
            <img src="/brand/logo-mark.svg" alt="" width="48" height="48" aria-hidden="true" />
            <span>
              <strong>{BUSINESS.name}</strong>
              <small>{BUSINESS.tagline}</small>
            </span>
          </a>
          <p>
            Export-focused merchant trading company sourcing agricultural commodities, rice and
            dehydrated onion powder for international markets.
          </p>
        </div>

        <nav className="footer__col" aria-label="Footer navigation">
          <h3>Quick Links</h3>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={go(link.id)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h3>Products</h3>
          <ul>
            {PRODUCTS.map((product) => (
              <li key={product.id}>
                <a href="#products" onClick={go('products')}>
                  {product.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3>Contact</h3>
          <ul className="footer__contact">
            <li>
              <Phone size={15} aria-hidden="true" />
              <a href={`tel:${BUSINESS.tel}`}>{BUSINESS.phoneDisplay}</a>
            </li>
            <li>
              <Mail size={15} aria-hidden="true" />
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </li>
            <li>
              <MessageCircle size={15} aria-hidden="true" />
              <a
                href={whatsappLink('Hello Ujjwala Enterprises, I would like to enquire.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__statement">
            UJJWALA ENTERPRISES – Sourcing Quality. Delivering Trust.
          </p>
          <p className="footer__copy">
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <button type="button" className="footer__top" onClick={scrollToTop}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
