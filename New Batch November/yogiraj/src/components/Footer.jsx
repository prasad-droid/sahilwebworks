import '../styles/Footer.css'

export default function Footer() {
  const handleNav = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 90
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-top">
            <img src="/logo.jpg" alt="YOGIRAJ logo" className="footer-logo" />
            <div>
              <p className="footer-name">YOGIRAJ</p>
              <p className="footer-tagline">Language Learning for Bright Future</p>
            </div>
          </div>
          <p className="footer-message">Learn. Explore. Create. Grow.</p>
          <p className="footer-about">
            Helping children learn Hindi and Marathi through engaging, child-friendly language
            learning experiences that build confidence and connection.
          </p>
          <div className="footer-socials">
            <a className="footer-social" href="https://wa.me/919049118505" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            </a>
            <a className="footer-social" href="mailto:yogitarajput853@gmail.com" aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </a>
            <a className="footer-social" href="tel:+919049118505" aria-label="Phone">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#about" onClick={(e) => handleNav(e, '#about')}>About Us</a></li>
            <li><a href="#services" onClick={(e) => handleNav(e, '#services')}>Hindi Learning</a></li>
            <li><a href="#services" onClick={(e) => handleNav(e, '#services')}>Marathi Learning</a></li>
            <li><a href="#activities" onClick={(e) => handleNav(e, '#activities')}>Kids Activities</a></li>
            <li><a href="#contact" onClick={(e) => handleNav(e, '#contact')}>Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Contact</h4>
          <ul className="footer-contact">
            <li>
              <span className="footer-contact-label">Phone</span>
              <a href="tel:+919049118505">+91 9049118505</a>
            </li>
            <li>
              <span className="footer-contact-label">WhatsApp</span>
              <a href="https://wa.me/919049118505" target="_blank" rel="noopener noreferrer">+91 9049118505</a>
            </li>
            <li>
              <span className="footer-contact-label">Email</span>
              <a href="mailto:yogitarajput853@gmail.com">yogitarajput853@gmail.com</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Address</h4>
          <p className="footer-address">
            703 B1, Disha Silver Woods Society, Near Harsool T Point, Chhatrapati Sambhajinagar, Maharashtra – 431001.
          </p>
          <div className="footer-note">
            <span className="footer-note-dot" aria-hidden="true"></span>
            <p>Welcoming enquiries from families, including NRI parents.</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 YOGIRAJ. All Rights Reserved.</p>
          <p className="footer-bottom-tag">YOGIRAJ – Language Learning for Bright Future.</p>
        </div>
      </div>
    </footer>
  )
}
