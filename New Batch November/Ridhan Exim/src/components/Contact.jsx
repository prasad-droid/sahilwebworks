import { useState, useEffect } from 'react';
import { Mail, Phone, MessageCircle, MapPin, ExternalLink } from 'lucide-react';
import EnquiryForm from './EnquiryForm';
import { COMPANY, WA_NUMBER_DISPLAY } from '../data/site';
import '../styles/contact.css';

const Contact = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: COMPANY.email,
      href: `mailto:${COMPANY.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: COMPANY.phone,
      href: `tel:${COMPANY.phoneRaw}`,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: WA_NUMBER_DISPLAY,
      href: COMPANY.whatsappUrl,
    },
    {
      icon: MapPin,
      label: 'Office Address',
      value: COMPANY.address,
      href: COMPANY.mapsUrl,
    },
  ];

  const ctaButtons = [
    { label: 'Call Now', icon: Phone, href: `tel:${COMPANY.phoneRaw}`, kind: 'primary' },
    { label: 'WhatsApp', icon: MessageCircle, href: COMPANY.whatsappUrl, kind: 'outline' },
    { label: 'Email Us', icon: Mail, href: `mailto:${COMPANY.email}`, kind: 'outline' },
    { label: 'Get Directions', icon: MapPin, href: COMPANY.mapsUrl, kind: 'ghost' },
  ];

  return (
    <section id="contact" className={`contact section section-white reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container contact-grid">
        <div className="contact-info reveal">
          <div className="section-header">
            <span className="eyebrow">Contact Us</span>
            <h2>Let’s Build Global Opportunities Together.</h2>
            <p>
              Whether you are looking for quality Indian products, reliable sourcing partners, international trade
              opportunities, or professional consultancy services, we would love to hear from you.
            </p>
          </div>

          <div className="contact-details">
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="contact-item">
                  <div className="contact-icon">
                    <Icon size={22} />
                  </div>
                  <div className="contact-text">
                    <span className="contact-label">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="contact-value">
                        {item.value}
                      </a>
                    ) : (
                      <span className="contact-value">{item.value}</span>
                    )}
                  </div>
                  {item.label === 'Office Address' && (
                    <a href={COMPANY.mapsUrl} target="_blank" rel="noopener noreferrer" className="contact-map-link">
                      View on Google Maps <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          <div className="contact-ctas">
            {ctaButtons.map((btn) => {
              const Icon = btn.icon;
              const isExternal = btn.label === 'Get Directions' || btn.label === 'WhatsApp';
              return (
                <a
                  key={btn.label}
                  href={btn.href}
                  target={isExternal ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`contact-btn ${btn.kind}`}
                >
                  <Icon size={20} />
                  {btn.label}
                </a>
              );
            })}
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
            <div className="map-container">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d240007.784552895!2d73.63000999648504!3d19.9613863386648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddd290b09914b3%3A0xcb07845d9d28215c!2sNashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1796463662797!5m2!1sen!2sin" width="600" height="450" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


