import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react';
import InquiryForm from './InquiryForm.jsx';
import { company, DEFAULT_WHATSAPP_MESSAGE } from '../data/products.js';
import '../styles/contact.css';

const CONTACT_ITEMS = [
  { icon: Phone, label: 'Phone', value: company.phoneDisplay, href: `tel:${company.phoneLink}` },
  { icon: Mail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: company.phoneDisplay,
    href: `${company.whatsapp}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE)}`,
  },
  { icon: MapPin, label: 'Office Address', value: company.address, href: null },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section section--light contact" aria-labelledby="contact-title">
      <div className="container">
        <header className="section-header" data-reveal>
          <span className="eyebrow">Contact Us</span>
          <h2 id="contact-title" className="section-title">
            Let&rsquo;s Connect for Global Business
          </h2>
          <p className="section-subtitle">
            Have a product requirement or looking for an international trading partner? Get in touch
            with ARMA EXIM and share your inquiry.
          </p>
        </header>

        <div className="contact__grid">
          <div className="contact__info" data-reveal>
            <ul className="contact__cards">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="contact__card-icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.7} />
                    </span>
                    <span className="contact__card-text">
                      <span className="contact__card-label">{label}</span>
                      <span className="contact__card-value">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label} className="contact__card">
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                        {content}
                      </a>
                    ) : (
                      <div>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="contact__whatsapp-strip">
              <MessageCircle size={24} aria-hidden="true" />
              <div>
                <strong>Prefer a quick chat?</strong>
                <p>Message us directly on WhatsApp with your product requirement.</p>
              </div>
              <a
                className="btn btn--whatsapp btn--sm"
                href={`${company.whatsapp}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat Now
              </a>
            </div>
          </div>

          <InquiryForm />
        </div>
      </div>
    </section>
  );
}
