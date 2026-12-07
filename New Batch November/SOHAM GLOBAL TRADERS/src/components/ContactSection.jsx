import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, waLink } from '../data/site';
import InquiryForm from './InquiryForm';

export default function ContactSection() {
  const whatsappHref = waLink();

  return (
    <section id="contact" className="section section--white">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Contact Us</span>
          <h2>Let&apos;s Start A Conversation</h2>
          <p className="section-lead">
            Questions about our cotton bags, customisation options or bulk orders? Reach out through
            WhatsApp, call or write to our team.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <a className="contact-card contact-card--whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <span className="contact-card__icon">
                <MessageCircle aria-hidden="true" />
              </span>
              <span className="contact-card__body">
                <span className="contact-card__title">Chat on WhatsApp</span>
                <span className="contact-card__text">+91 9869743079</span>
              </span>
              <span className="contact-card__cta">Message us</span>
            </a>

            <a className="contact-card" href={`tel:${BUSINESS.phoneRaw}`}>
              <span className="contact-card__icon">
                <Phone aria-hidden="true" />
              </span>
              <span className="contact-card__body">
                <span className="contact-card__title">Call Us</span>
                <span className="contact-card__text">{BUSINESS.phoneDisplay}</span>
              </span>
            </a>

            <a className="contact-card" href={`mailto:${BUSINESS.email}`}>
              <span className="contact-card__icon">
                <Mail aria-hidden="true" />
              </span>
              <span className="contact-card__body">
                <span className="contact-card__title">Email Us</span>
                <span className="contact-card__text">{BUSINESS.email}</span>
              </span>
            </a>

            <div className="contact-card">
              <span className="contact-card__icon">
                <MapPin aria-hidden="true" />
              </span>
              <span className="contact-card__body">
                <span className="contact-card__title">Our Studio</span>
                <span className="contact-card__text">{BUSINESS.addressSingle}</span>
                <a
                  className="contact-card__link"
                  href={BUSINESS.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </a>
              </span>
            </div>
          </div>

          <div className="contact__form-wrap" data-reveal="right">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
