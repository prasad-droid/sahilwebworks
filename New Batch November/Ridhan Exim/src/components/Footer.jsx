import { Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY } from '../data/site';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
              <svg className="logo-mark" width="46" height="46" viewBox="0 0 46 46" fill="none">
                <rect width="46" height="46" rx="23" fill="#163d32" stroke="#c9a45c" strokeWidth="1.5" />
                <text x="23" y="28" fontFamily="Playfair Display, serif" fontSize="14" fontWeight="800" fill="#c9a45c" textAnchor="middle">RE</text>
              </svg>
              <div className="logo-text">
                <span className="logo-name">Ridhan</span>
                <span className="logo-tag">EXIM</span>
              </div>
            </div>
            <p className="footer-tagline">Rooted in India. Reaching the World.</p>
            <div className="footer-social">
              {/* Social icons only added when URLs are supplied */}
            </div>
          </div>

          <div className="footer-nav">
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#products">Products & Services</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <div className="footer-contact-item">
              <Mail size={18} />
              <span>{COMPANY.email}</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={18} />
              <span>{COMPANY.phone}</span>
            </div>
            <div className="footer-contact-item">
              <MapPin size={18} />
              <span>Nashik, Maharashtra, India</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <p className="copyright">© {new Date().getFullYear()} Ridhan EXIM Pvt. Ltd. All rights reserved.</p>
            <div className="footer-legal">
              <a href="/privacy">Privacy Policy</a>
              <span>|</span>
              <a href="/terms">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
