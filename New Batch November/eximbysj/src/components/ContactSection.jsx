/* ========================================
   Contact Section Component
   ======================================== */

import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';

const CONTACT_INFO = {
  phone: '+91 7821059742',
  whatsapp: '917821059742',
  emails: ['eximbysj@gmail.com', 'info@eximbysj.com'],
  address: 'Ground Floor, EXIMBYSJ, C/o S.V. Jibhakate, Mohini Nagar, Behind Arti Theatre, Wardha – 442001, Maharashtra, India.',
  whatsappUrl: 'https://wa.me/917821059742',
  whatsappMessage: 'Hello EXIMBYSJ, I am interested in your products and would like to know more about your product catalogue, pricing, and export services.',
};

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    productInterested: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    const subject = `Contact Form - ${formData.fullName}`;
    const body = `Contact Enquiry\n\nName: ${formData.fullName}\nCompany: ${formData.companyName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCountry: ${formData.country}\nProduct Interested: ${formData.productInterested}\n\nMessage:\n${formData.message}`;

    const mailtoLink = `mailto:${CONTACT_INFO.emails[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setSubmitting(false);
      setMessage({ type: 'success', text: 'Message prepared. Your email client will open to send your enquiry.' });
    }, 800);
  };

  return (
    <section id="contact" className="contact section-padding" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 id="contact-heading">Let's Build Business Together</h2>
            <p>
              Looking for reliable Indian product sourcing or interested in importing our products?
              Share your requirements with EXIMBYSJ and let's explore the opportunity.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon"><Phone size={24} /></div>
                <div className="contact-text">
                  <h3>Phone</h3>
                  <p>{CONTACT_INFO.phone}</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><Mail size={24} /></div>
                <div className="contact-text">
                  <h3>Email</h3>
                  <p>{CONTACT_INFO.emails[0]}</p>
                  <p>{CONTACT_INFO.emails[1]}</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><MapPin size={24} /></div>
                <div className="contact-text">
                  <h3>Office Address</h3>
                  <p>{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="whatsapp-contact">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
                  <path d="M22 12c0-4.9-3.9-8.8-8.8-8.8Q4.7 3.2 0 8.2c0 1.8.8 3.6 2.1 4.8l-1.2 4c-.2.6-.4 1.2-.4 1.9l4 1.2c.7.1 1.3.2 1.9.4L8.2 22c1.1.5 2.3.8 3.6.8 4.9 0 8.8-3.9 8.8-8.8z" />
                  <line x1="16" y1="12" x2="16" y2="12" />
                  <line x1="16" y1="12" x2="18" y2="14" />
                </svg>
                <div>
                  <strong>WhatsApp</strong>
                  <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Click to chat with us</p>
                </div>
              </div>
            </div>

            <WhatsAppButton label="Chat on WhatsApp" variant="outline" />
          </div>

          <div className="contact-form-wrapper">
            <h3>Send Message</h3>
            {message && (
              <div className={`form-message ${message.type}`} role="alert" aria-live="polite">
                {message.text}
              </div>
            )}
            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-form">
                <div className="contact-form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="companyName">Company Name</label>
                  <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="email">Email *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="phone">Phone</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="country">Country</label>
                  <input type="text" id="country" name="country" value={formData.country} onChange={handleChange} />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="productInterested">Product Interested In</label>
                  <select id="productInterested" name="productInterested" value={formData.productInterested} onChange={handleChange}>
                    <option value="">Select a product</option>
                    <option value="Coconut-Based Charcoal (COCVANTA)">Coconut-Based Charcoal (COCVANTA)</option>
                    <option value="Cotton Yarn">Cotton Yarn</option>
                    <option value="Jaggery Powder">Jaggery Powder</option>
                    <option value="Wheat Straw Shaving Rods">Wheat Straw Shaving Rods</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="contact-form-group full-width">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Sending...' : <><Send size={18} /> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;