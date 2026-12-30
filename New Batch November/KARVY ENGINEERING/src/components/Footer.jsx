import logo from '../assets/logo.svg'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products & Solutions', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact Us', href: '#contact' },
]

const productLinks = [
  'Pharma Machinery Spares',
  'Stainless Steel & Fabricated Products',
  'Equipment & Customised Machinery',
  'Cables & Wiring Products',
  'Electrical & Electronic Products',
]

function Footer() {
  const handleNav = (e, href) => {
    e.preventDefault()
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleProductClick = (e) => {
    e.preventDefault()
    const el = document.getElementById('products')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#home" className="footer__logo-link" onClick={(e) => handleNav(e, '#home')} aria-label="KARVY ENGINEERING home">
              <img src={logo} alt="KARVY ENGINEERING logo" className="footer__logo" />
            </a>
            <p className="footer__tagline">Infinite Solutions</p>
            <p className="footer__about">
              A trusted engineering and industrial solutions company delivering
              quality products for pharmaceutical, industrial, and electrical needs.
            </p>
            <div className="footer__social">
              <a
                href="https://wa.me/918530904106"
                className="footer__social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>
              <a
                href="mailto:Karvyengineering@gmail.com"
                className="footer__social-link"
                aria-label="Email"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M3 7l9 7 9-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="tel:+918530904106"
                className="footer__social-link"
                aria-label="Call"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link" onClick={(e) => handleNav(e, link.href)}>
                    <span className="footer__link-arrow" aria-hidden="true">›</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Our Products</h3>
            <ul className="footer__list">
              {productLinks.map((item) => (
                <li key={item}>
                  <a href="#products" className="footer__link" onClick={handleProductClick}>
                    <span className="footer__link-arrow" aria-hidden="true">›</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Contact Info</h3>
            <ul className="footer__contact-list">
              <li className="footer__contact-item">
                <span className="footer__contact-label">Phone</span>
                <a href="tel:+918530904106" className="footer__contact-link">+91 85309 04106</a>
                <a href="tel:+917738890656" className="footer__contact-link">+91 77388 90656</a>
              </li>
              <li className="footer__contact-item">
                <span className="footer__contact-label">Email</span>
                <a href="mailto:Karvyengineering@gmail.com" className="footer__contact-link footer__contact-link--email">
                  Karvyengineering@gmail.com
                </a>
              </li>
              <li className="footer__contact-item">
                <span className="footer__contact-label">WhatsApp</span>
                <a
                  href="https://wa.me/918530904106"
                  className="footer__contact-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +91 85309 04106
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} KARVY ENGINEERING. All rights reserved.
          </p>
          <p className="footer__bottom-tagline">
            Precision. Innovation. Reliability.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
