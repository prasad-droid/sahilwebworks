import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react'
import { navLinks, products } from '../data/content.js'
import { scrollToSection } from '../utils/scroll.js'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="brand-mark" aria-hidden="true">SG</span>
              <span className="brand-name">
                <strong>SAHYADRIRAJ</strong>
                <span>GLOBAL</span>
              </span>
            </div>
            <p className="footer-tagline">Inspired by Swarajya, Driven by Global Excellence.</p>
            <p className="footer-intro">
              An Indian import-export and trading company connecting regional products, local producers and
              global opportunities through quality-focused sourcing.
            </p>
            <a
              className="footer-whatsapp"
              href="https://wa.me/918055533796"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="footer-column">
            <h2>Quick Navigation</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} onClick={(event) => { event.preventDefault(); scrollToSection(link.id) }}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h2>Product Categories</h2>
            <ul>
              {products.map((product) => (
                <li key={product.id}>
                  <a href="#products" onClick={(event) => { event.preventDefault(); scrollToSection('products') }}>
                    {product.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-contact">
            <h2>Contact Us</h2>
            <p>SAHYADRIRAJ GLOBAL</p>
            <a href="tel:+918055533796"><Phone size={15} aria-hidden="true" /> +91 8055533796</a>
            <a href="mailto:sahyadrirajglobal06@gmail.com"><Mail size={15} aria-hidden="true" /> sahyadrirajglobal06@gmail.com</a>
            <p className="footer-from">From the Roots of India to the Opportunities of the World.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>SAHYADRIRAJ GLOBAL – Inspired by Swarajya, Driven by Global Excellence.</p>
          <p className="footer-statement">One Vision. One Identity. Global Excellence.</p>
          <p>© {new Date().getFullYear()} SAHYADRIRAJ GLOBAL. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
