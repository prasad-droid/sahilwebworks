import { useLanguage } from '../context/LanguageContext';
import { translations, business } from '../data/translations';
import { useReveal } from '../hooks/useReveal';
import OrderInquiryForm from './OrderInquiryForm';
import { Mail, MapPin, Phone } from 'lucide-react';
import './ContactSection.css';

export default function ContactSection() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [infoRef, infoVisible] = useReveal();

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <header className="section-head">
          <p className="section-eyebrow">{t.contact.eyebrow}</p>
          <h2 id="contact-title" className="section-title">{t.contact.heading}</h2>
          <span className="section-divider" aria-hidden="true" />
          <p className="section-sub">{t.contact.sub}</p>
        </header>

        <div className="contact-grid">
          <div
            className={`contact-info reveal${infoVisible ? ' is-visible' : ''}`}
            ref={infoRef}
          >
            <ul className="contact-list">
              <li>
                <span className="contact-icon" aria-hidden="true"><Phone size={20} /></span>
                <div>
                  <h3>{t.contact.phone}</h3>
                  <a href={`tel:${business.phoneRaw}`}>{business.phone}</a>
                </div>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true"><Mail size={20} /></span>
                <div>
                  <h3>{t.contact.email}</h3>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </div>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true"><MapPin size={20} /></span>
                <div>
                  <h3>{t.contact.address}</h3>
                  <address>{business.address}</address>
                </div>
              </li>
            </ul>

            <div className="contact-quick">
              <a
                href={`tel:${business.phoneRaw}`}
                className="btn btn--outline"
              >
                <Phone size={18} aria-hidden="true" /> {t.contact.callNow}
              </a>
              <a
                href={business.whatsappUrl}
                className="btn btn--whatsapp"
                target="_blank"
                rel="noreferrer noopener"
              >
                {t.contact.whatsappCta}
              </a>
            </div>

            <div className="contact-image">
              <img
                src={`${import.meta.env.BASE_URL}images/contact-food.jpg`}
                alt={t.contact.imageAlt}
                loading="lazy"
                width="720"
                height="480"
              />
            </div>
          </div>

          <OrderInquiryForm />
        </div>
      </div>
    </section>
  );
}
