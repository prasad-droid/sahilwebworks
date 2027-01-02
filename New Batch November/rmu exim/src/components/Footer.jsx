import './Footer.css';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Brochures', href: '#brochures' },
  { label: 'Services', href: '#services' },
  { label: 'Contact Us', href: '#contact' },
];

// Add official social media profile URLs when provided by RMU EXIM LLP.
// Only include platforms with verified company profiles.
const SOCIAL_LINKS = [
  // { name: 'LinkedIn', url: 'https://www.linkedin.com/company/...', icon: 'linkedin' },
  // { name: 'Instagram', url: 'https://www.instagram.com/...', icon: 'instagram' },
  // { name: 'Facebook', url: 'https://www.facebook.com/...', icon: 'facebook' },
  // { name: 'YouTube', url: 'https://www.youtube.com/...', icon: 'youtube' },
];

function SocialIcon({ name }) {
  const icons = {
    linkedin: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>
    ),
    instagram: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3zm11 1.5a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z"/></svg>
    ),
    facebook: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z"/></svg>
    ),
    youtube: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 00-2.11-2.13C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.39.5A3 3 0 00.5 6.2 31.2 31.2 0 000 12a31.2 31.2 0 00.61 5.8 3 3 0 002.11 2.13c1.84.5 9.39.5 9.39.5s7.55 0 9.39-.5a3 3 0 002.11-2.13A31.2 31.2 0 0024 12a31.2 31.2 0 00-.5-5.8zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg>
    ),
  };
  return icons[name] || null;
}

export default function Footer() {
  const handleNav = (e, href) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-brand-top">
              <img src="/images/logo.jpg" alt="RMU EXIM LLP logo" className="footer-logo" />
              <div>
                <p className="footer-brand-name">RMU EXIM LLP</p>
                <p className="footer-brand-tagline">Exporter of Indian Authentic and Quality Products</p>
              </div>
            </div>
            <p className="footer-about">
              Connecting authentic and quality Indian products with domestic and international markets through
              professional, customer-oriented export solutions.
            </p>
            <div className="footer-social">
              <p className="footer-label">Connect With RMU EXIM LLP</p>
              {SOCIAL_LINKS.length > 0 ? (
                <div className="footer-social-links">
                  {SOCIAL_LINKS.map((item) => (
                    <a key={item.name} href={item.url} className="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label={item.name}>
                      <SocialIcon name={item.icon} />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="footer-social-note">Official social media profiles will be linked here once available.</p>
              )}
            </div>
          </div>

          <div className="footer-col">
            <p className="footer-label">Quick Links</p>
            <ul className="footer-links">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => handleNav(e, link.href)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-label">Contact</p>
            <ul className="footer-contact">
              <li>
                <span className="footer-contact-label">Address</span>
                <span>Goregaon, Mumbai, Maharashtra, India</span>
              </li>
              <li>
                <span className="footer-contact-label">Phone</span>
                <a href="tel:+919324904623">+91 9324904623</a>
              </li>
              <li>
                <span className="footer-contact-label">WhatsApp</span>
                <a href="https://wa.me/919082200680" target="_blank" rel="noopener noreferrer">+91 9082200680</a>
              </li>
              <li>
                <span className="footer-contact-label">Email</span>
                <a href="mailto:mohan.c.kulkarni@gmail.com" className="footer-email">mohan.c.kulkarni@gmail.com</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-label">Business Enquiries</p>
            <p className="footer-cta-text">
              Looking for authentic Indian products for domestic or international business requirements?
            </p>
            <a href="#contact" className="btn btn-primary btn-sm" onClick={(e) => handleNav(e, '#contact')}>
              Send Enquiry
            </a>
            <div className="footer-markets">
              <span>Domestic</span>
              <span className="footer-dot" aria-hidden="true"></span>
              <span>International</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">&copy; {new Date().getFullYear()} RMU EXIM LLP. All rights reserved.</p>
          <p className="footer-note">Exporter of Indian Authentic and Quality Products.</p>
        </div>
      </div>
    </footer>
  );
}
