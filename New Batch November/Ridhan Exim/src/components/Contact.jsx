import { MessageCircle, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { COMPANY, WA_NUMBER_DISPLAY } from '../data/site';
import EnquiryForm from './EnquiryForm';
import '../styles/contact.css';

const contactItems = [
  {
    label: 'Email',
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
    icon: <Mail size={20} />,
  },
  {
    label: 'Phone / WhatsApp',
    value: COMPANY.phone,
    href: COMPANY.whatsappUrl,
    icon: <Phone size={20} />,
  },
  {
    label: 'Office Address',
    value: COMPANY.address,
    href: COMPANY.mapsUrl,
    icon: <MapPin size={20} />,
  },
];

const ctaButtons = [
  { label: 'Call Now', href: `tel:${COMPANY.phoneRaw}`, kind: 'primary', icon: <Phone size={20} /> },
  { label: 'WhatsApp', href: COMPANY.whatsappUrl, kind: 'outline', icon: <MessageCircle size={20} /> },
  { label: 'Email Us', href: `mailto:${COMPANY.email}`, kind: 'ghost', icon: <Mail size={20} /> },
  { label: 'Get Directions', href: COMPANY.mapsUrl, kind: 'ghost', icon: <MapPin size={20} /> },
];

const Contact = () => {
  return (
    <section id="contact" className="section section-alt reveal">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-section-header">
              <span className="eyebrow">Contact Us</span>
              <h2>Let’s Build Global Opportunities Together.</h2>
              <p>Whether you are looking for quality Indian products, reliable sourcing partners, international trade opportunities, or professional consultancy services, we would love to hear from you.</p>
            </div>

            <div className="contact-details">
              {contactItems.map((item) => (
                <div key={item.label} className="contact-item">
                  <div className="contact-icon">{item.icon}</div>
                  <div className="contact-text">
                    <span className="contact-label">{item.label}</span>
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="contact-value">
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
              <div className="contact-ctas">
                {ctaButtons.map((btn) => (
                  <a
                    key={btn.label}
                    href={btn.href}
                    target={btn.kind === 'ghost' ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className={`contact-btn ${btn.kind}`}
                  >
                    {btn.icon}
                    {btn.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-form reveal">
            <div className="form-card">
              <div className="form-header">
                <h3>Send Us an Enquiry</h3>
                <p>Fill in the details and we’ll get back to you shortly.</p>
              </div>
              <EnquiryForm />
            </div>
          </div>

          <div className="contact-map reveal">
            <div className="map-card">
              <h3 className="map-title">Our Location</h3>
              <p>Visit us at our Nashik office or connect with us online.</p>
              <div className="map-container">
                <iframe
                  title="Ridhan EXIM office location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d240007.784552895!2d73.63000999648504!3d19.9613863386648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddd290b09914b3%3A0xcb07845d9d28215c!2sNashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1796463662797!5m2!1sen!2sin"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <div className="map-fallback">
                  <p>Unable to load the live map right now.</p>
                  <a href={COMPANY.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
