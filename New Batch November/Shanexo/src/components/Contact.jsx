import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MailIcon, PhoneIcon, WhatsAppIcon } from './icons.jsx';
import './Contact.css';

export const PHONE_DISPLAY = '+91 9082936747';
export const PHONE_TEL = 'tel:+919082936747';
export const WHATSAPP_URL = 'https://wa.me/919082936747';
export const EMAIL_DISPLAY = 'contact@shanexo.com';
export const EMAIL_MAILTO = 'mailto:contact@shanexo.com';

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  product: '',
  type: '',
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{7,16}$/;

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (form.email.trim() === '') errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(form.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (form.phone.trim() === '') errors.phone = 'Please enter your phone number.';
  else if (!PHONE_RE.test(form.phone.trim()))
    errors.phone = 'Please enter a valid phone number.';
  if (!form.product) errors.product = 'Please select a product.';
  if (!form.type) errors.type = 'Please select an inquiry type.';
  if (form.message.trim().length < 10)
    errors.message = 'Please add a short message (at least 10 characters).';
  return errors;
}

export default function Contact({ enquiryProduct }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  // Pre-select a product when "Enquire About This Product" is clicked
  useEffect(() => {
    if (enquiryProduct) {
      setForm((prev) => ({ ...prev, product: enquiryProduct }));
      setSent(false);
    }
  }, [enquiryProduct]);

  const update = (field) => (event) => {
    const { value } = event.target;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSent(false);
      const firstInvalid = formRef.current?.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    // No backend is configured: hand the inquiry to WhatsApp, pre-filled.
    const message = [
      'Hello SHANEXO! I would like to send an inquiry.',
      '',
      `Name: ${form.name.trim()}`,
      `Company / Business: ${form.company.trim() || '-'}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Product Interested In: ${form.product}`,
      `Inquiry Type: ${form.type}`,
      `Message: ${form.message.trim()}`,
    ].join('\n');

    window.open(
      `https://wa.me/919082936747?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSent(true);
  };

  const fieldError = (name) =>
    errors[name] ? (
      <p className="field__error" id={`error-${name}`} role="alert">
        {errors[name]}
      </p>
    ) : null;

  return (
    <section className="section section--white contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">Get In Touch</p>
          <h2 className="section-title" id="contact-title">
            Let&rsquo;s Connect
          </h2>
          <p className="section-lead">
            Looking for tote bags or agarbatti for your business? Get in touch with
            SHANEXO for product inquiries and business opportunities.
          </p>
        </div>

        <div className="contact__grid">
          {/* Contact details ---------------------------------- */}
          <aside className="contact__panel" data-reveal aria-label="Contact details">
            <h3 className="contact__panel-title">Contact Details</h3>
            <p className="contact__panel-text">
              Reach us directly by phone, WhatsApp or email — we welcome
              inquiries from buyers in India and abroad.
            </p>

            <ul className="contact__list">
              <li>
                <span className="contact__icon">
                  <PhoneIcon size={20} />
                </span>
                <div>
                  <span className="contact__label">Phone</span>
                  <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
                </div>
              </li>
              <li>
                <span className="contact__icon">
                  <WhatsAppIcon size={20} />
                </span>
                <div>
                  <span className="contact__label">WhatsApp</span>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </li>
              <li>
                <span className="contact__icon">
                  <MailIcon size={20} />
                </span>
                <div>
                  <span className="contact__label">Email</span>
                  <a href={EMAIL_MAILTO}>{EMAIL_DISPLAY}</a>
                </div>
              </li>
            </ul>

            <a
              className="btn btn--gold contact__whatsapp"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={19} />
              Chat on WhatsApp
            </a>
          </aside>

          {/* Inquiry form ------------------------------------- */}
          <div className="contact__form-wrap" data-reveal style={{ '--delay': '0.12s' }}>
            <form
              className="contact__form"
              ref={formRef}
              noValidate
              onSubmit={handleSubmit}
              aria-label="Inquiry form"
            >
              <div className="field-row">
                <div className="field">
                  <label htmlFor="c-name">Full Name *</label>
                  <input
                    id="c-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={update('name')}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {fieldError('name')}
                </div>

                <div className="field">
                  <label htmlFor="c-company">Company / Business Name</label>
                  <input
                    id="c-company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Optional"
                    value={form.company}
                    onChange={update('company')}
                  />
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="c-email">Email Address *</label>
                  <input
                    id="c-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={update('email')}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {fieldError('email')}
                </div>

                <div className="field">
                  <label htmlFor="c-phone">Phone Number *</label>
                  <input
                    id="c-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 00000 00000"
                    value={form.phone}
                    onChange={update('phone')}
                    aria-invalid={errors.phone ? 'true' : undefined}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                  />
                  {fieldError('phone')}
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="c-product">Product Interested In *</label>
                  <select
                    id="c-product"
                    value={form.product}
                    onChange={update('product')}
                    aria-invalid={errors.product ? 'true' : undefined}
                    aria-describedby={errors.product ? 'error-product' : undefined}
                  >
                    <option value="">Select a product</option>
                    <option value="Tote Bags">Tote Bags</option>
                    <option value="Agarbatti">Agarbatti</option>
                    <option value="Both">Both</option>
                  </select>
                  {fieldError('product')}
                </div>

                <div className="field">
                  <label htmlFor="c-type">Inquiry Type *</label>
                  <select
                    id="c-type"
                    value={form.type}
                    onChange={update('type')}
                    aria-invalid={errors.type ? 'true' : undefined}
                    aria-describedby={errors.type ? 'error-type' : undefined}
                  >
                    <option value="">Select inquiry type</option>
                    <option value="Export">Export</option>
                    <option value="Wholesale">Wholesale</option>
                    <option value="Retail">Retail</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                  {fieldError('type')}
                </div>
              </div>

              <div className="field">
                <label htmlFor="c-message">Message *</label>
                <textarea
                  id="c-message"
                  rows="4"
                  placeholder="Tell us about your requirement — quantities, destination, timelines or any questions."
                  value={form.message}
                  onChange={update('message')}
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {fieldError('message')}
              </div>

              <div className="contact__submit">
                <button className="btn btn--primary" type="submit">
                  Submit Inquiry
                  <ArrowRight size={17} />
                </button>
                <p className="contact__note">
                  Submitting opens WhatsApp with your details pre-filled. Nothing
                  is stored on this website.
                </p>
              </div>

              {sent && (
                <p className="contact__status" role="status">
                  WhatsApp should now be open with your inquiry ready — tap
                  <strong> Send</strong> to deliver it, or email us at{' '}
                  <a href={EMAIL_MAILTO}>{EMAIL_DISPLAY}</a>.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
