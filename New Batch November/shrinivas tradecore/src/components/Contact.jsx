import { useEffect, useState } from 'react';
import { AlertCircle, ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import {
  COMPANY,
  MAPS_SEARCH_URL,
  PRODUCT_OPTIONS,
  WHATSAPP_LINK,
} from '../data/site.js';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  country: '',
  product: '',
  quantity: '',
  requirements: '',
};

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name or company name.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = values.phone.replace(/[^\d]/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number including country code.';
  }

  if (!values.country.trim()) {
    errors.country = 'Please enter your country.';
  }

  if (!values.product) {
    errors.product = 'Please select a product you are interested in.';
  }

  if (!values.quantity.trim()) {
    errors.quantity = 'Please mention the required quantity.';
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const applyProduct = (product) => {
      if (!product) return;
      setForm((current) => ({ ...current, product }));
      setErrors((current) => {
        if (!current.product) return current;
        const next = { ...current };
        delete next.product;
        return next;
      });
      setStatus(null);
    };

    const handleEnquiryEvent = (event) => applyProduct(event.detail);

    window.addEventListener('enquiry-product', handleEnquiryEvent);

    try {
      const savedProduct = window.sessionStorage.getItem('enquiryProduct');
      if (savedProduct) {
        applyProduct(savedProduct);
        window.sessionStorage.removeItem('enquiryProduct');
      }
    } catch {
      /* Ignore storage failures and keep the form usable. */
    }

    return () => window.removeEventListener('enquiry-product', handleEnquiryEvent);
  }, []);

  const updateField = (field) => (event) => {
    const value = event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setStatus(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before submitting your enquiry.',
      });
      return;
    }

    const subject = `Product enquiry – ${form.product} – ${form.name.trim()}`;
    const body = [
      `Name / Company: ${form.name.trim()}`,
      `Email Address: ${form.email.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Country: ${form.country.trim()}`,
      `Product Interested In: ${form.product}`,
      `Required Quantity: ${form.quantity.trim()}`,
      '',
      'Additional Requirements:',
      form.requirements.trim() || 'Not specified',
      '',
      'Sent from the SRINIVAS TRADECORE website enquiry form.',
    ].join('\n');

    const mailto = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    setStatus({
      type: 'info',
      message:
        'Your email application should open with the enquiry details ready to send. Please press send there to complete your enquiry. If it did not open, use the Email button below.',
    });
  };

  const whatsappHref = `${WHATSAPP_LINK}?text=${encodeURIComponent(
    `Hello SRINIVAS TRADECORE, I would like to enquire about ${
      form.product || 'your agricultural products'
    }.`,
  )}`;

  return (
    <section id="contact" className="section section--cream contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">Contact &amp; Product Enquiry</p>
          <h2 id="contact-title" className="section-title">
            Let&apos;s Build a Global Business Partnership.
          </h2>
          <p className="section-subtitle">
            Looking for quality Indian agricultural products? Connect with SRINIVAS TRADECORE for product
            enquiries, bulk requirements and customized sourcing opportunities.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__form-wrap" data-reveal>
            <div className="contact__form-heading">
              <h3>Send a Product Enquiry</h3>
              <p>Complete the form and continue in your email application.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__row">
                <div className="form-field">
                  <label htmlFor="contact-name">Name / Company Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={updateField('name')}
                    placeholder="Your name or company name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && <span className="form-error" id="error-name">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={updateField('email')}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && <span className="form-error" id="error-email">{errors.email}</span>}
                </div>
              </div>

              <div className="contact-form__row">
                <div className="form-field">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={updateField('phone')}
                    placeholder="+91 00000 00000"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                  />
                  {errors.phone && <span className="form-error" id="error-phone">{errors.phone}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-country">Country *</label>
                  <input
                    id="contact-country"
                    name="country"
                    type="text"
                    autoComplete="country-name"
                    value={form.country}
                    onChange={updateField('country')}
                    placeholder="Your country"
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={errors.country ? 'error-country' : undefined}
                  />
                  {errors.country && <span className="form-error" id="error-country">{errors.country}</span>}
                </div>
              </div>

              <div className="contact-form__row">
                <div className="form-field">
                  <label htmlFor="contact-product">Product Interested In *</label>
                  <select
                    id="contact-product"
                    name="product"
                    value={form.product}
                    onChange={updateField('product')}
                    aria-invalid={Boolean(errors.product)}
                    aria-describedby={errors.product ? 'error-product' : undefined}
                  >
                    <option value="">Select a product</option>
                    {PRODUCT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.product && <span className="form-error" id="error-product">{errors.product}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-quantity">Required Quantity *</label>
                  <input
                    id="contact-quantity"
                    name="quantity"
                    type="text"
                    value={form.quantity}
                    onChange={updateField('quantity')}
                    placeholder="Mention your requirement"
                    aria-invalid={Boolean(errors.quantity)}
                    aria-describedby={errors.quantity ? 'error-quantity' : undefined}
                  />
                  {errors.quantity && <span className="form-error" id="error-quantity">{errors.quantity}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-requirements">Additional Requirements</label>
                <textarea
                  id="contact-requirements"
                  name="requirements"
                  rows="4"
                  value={form.requirements}
                  onChange={updateField('requirements')}
                  placeholder="Tell us about specifications, destination market or any other detail"
                />
              </div>

              {status && (
                <div
                  className={`form-status form-status--${status.type}`}
                  role={status.type === 'error' ? 'alert' : 'status'}
                >
                  {status.type === 'error' ? <AlertCircle size={18} /> : <Mail size={18} />}
                  <p>{status.message}</p>
                </div>
              )}

              <button className="btn btn--dark contact-form__submit" type="submit">
                Submit Enquiry <Send size={17} />
              </button>
            </form>
          </div>

          <aside className="contact__aside" data-reveal style={{ '--reveal-delay': '140ms' }}>
            <div className="contact__details">
              <h3>Contact Information</h3>

              <div className="contact-detail">
                <span className="contact-detail__icon" aria-hidden="true">
                  <Phone size={20} strokeWidth={1.6} />
                </span>
                <div>
                  <span>Phone / WhatsApp</span>
                  <a href={`tel:${COMPANY.phoneDigits}`}>{COMPANY.phoneDisplay}</a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail__icon" aria-hidden="true">
                  <Mail size={20} strokeWidth={1.6} />
                </span>
                <div>
                  <span>Email</span>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail__icon" aria-hidden="true">
                  <MapPin size={20} strokeWidth={1.6} />
                </span>
                <div>
                  <span>Based in</span>
                  <p>India — working with buyers across global markets</p>
                </div>
              </div>

              <div className="contact__buttons">
                <a className="btn btn--gold" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={17} /> Chat on WhatsApp <ArrowUpRight size={15} />
                </a>
                <a className="btn btn--outline-dark" href={`mailto:${COMPANY.email}`}>
                  <Mail size={17} /> Email Our Team
                </a>
              </div>
            </div>

            <div className="contact__map">
              <img
                src="/images/export-port.webp"
                alt="Aerial view of shipping containers at an international port"
                loading="lazy"
              />
              <div className="contact__map-overlay">
                <span className="contact__map-label">Global Reach</span>
                <h4>Find SRINIVAS TRADECORE on Google Maps</h4>
                <p>Search for our business location and view it on Google Maps.</p>
                <a href={MAPS_SEARCH_URL} target="_blank" rel="noopener noreferrer">
                  Open Google Maps <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
