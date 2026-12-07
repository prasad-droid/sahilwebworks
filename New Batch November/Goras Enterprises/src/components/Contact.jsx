import { useMemo, useState } from 'react';
import { business, waLink, mapsLink, mapsEmbed } from '../data/content.js';
import useReveal from '../hooks/useReveal.js';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import '../styles/Contact.css';

const EMPTY = {
  fullName: '',
  company: '',
  email: '',
  country: '',
  phone: '',
  product: '',
  quantity: '',
  message: '',
};

const PRODUCTS = [
  'Cotton Grey Fabric',
  'Terry Towels',
  'Bed Sheets',
  'Bed Covers & Duvets',
  'Sustainable Packaging & Tableware',
  'Other / Not Sure Yet',
];

function validate(values) {
  const errors = {};
  if (values.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (values.phone.trim() && !/^[+]?[\d\s-]{8,16}$/.test(values.phone.trim()))
    errors.phone = 'Please enter a valid phone number.';
  if (values.message.trim().length < 10)
    errors.message = 'Please write at least 10 characters so we can help you.';
  return errors;
}

export default function Contact() {
  const ref = useReveal();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const mapSrc = useMemo(() => mapsEmbed(), []);

  const update = (field) => (event) => {
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status) setStatus(null);
  };

  const handleWhatsApp = () => {
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please complete the required fields marked in red.' });
      return;
    }
    const body = [
      `Name: ${values.fullName.trim()}`,
      `Company: ${values.company.trim() || 'Not provided'}`,
      `Email: ${values.email.trim()}`,
      `Country: ${values.country.trim() || 'Not provided'}`,
      `Phone: ${values.phone.trim() || 'Not provided'}`,
      `Product: ${values.product || 'Not provided'}`,
      `Quantity: ${values.quantity || 'Not provided'}`,
      '',
      values.message.trim(),
    ].join('\n');
    window.open(waLink(`Hello ${business.name}, I have an enquiry:\n\n${body}`), '_blank', 'noopener');
    setStatus({
      type: 'info',
      text: 'Your enquiry has been opened in WhatsApp. Press send there to reach us directly.',
    });
  };

  const handleEmail = () => {
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please complete the required fields marked in red.' });
      return;
    }
    const subject = encodeURIComponent(`Goras Enterprises enquiry - ${values.product || 'Global sourcing'}`);
    const body = encodeURIComponent(
      [
        `Name: ${values.fullName.trim()}`,
        `Company: ${values.company.trim() || 'Not provided'}`,
        `Email: ${values.email.trim()}`,
        `Country: ${values.country.trim() || 'Not provided'}`,
        `Phone: ${values.phone.trim() || 'Not provided'}`,
        `Product: ${values.product || 'Not provided'}`,
        `Quantity: ${values.quantity || 'Not provided'}`,
        '',
        values.message.trim(),
      ].join('\n')
    );
    window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'info',
      text: 'Your email app has been opened with the enquiry ready to send.',
    });
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setStatus(null);
  };

  const fieldClass = (field) => `field ${errors[field] ? 'has-error' : ''}`;

  return (
    <section id="contact" className="section section--white contact" ref={ref}>
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Contact</span>
          <h2>Let&apos;s Build Your Global Sourcing Partnership</h2>
          <p>Looking for a reliable Indian sourcing partner? Share your requirements with us.</p>
        </div>

        <div className="contact__grid">
          <div className="contact__info" data-reveal>
            <div className="contact__card">
              <span className="contact__card-head">
                <strong>{business.name}</strong>
                <small>{business.industry}</small>
              </span>

              <ul className="contact__list">
                <li>
                  <span className="contact__icon" aria-hidden="true">
                    <Phone size={19} />
                  </span>
                  <span>
                    <small>Phone</small>
                    <a href={`tel:${business.phoneRaw}`}>{business.phone}</a>
                  </span>
                </li>

                <li>
                  <span className="contact__icon contact__icon--wa" aria-hidden="true">
                    <MessageCircle size={19} />
                  </span>
                  <span>
                    <small>WhatsApp</small>
                    <a href={waLink()} target="_blank" rel="noopener noreferrer">
                      {business.phone}
                    </a>
                  </span>
                </li>

                <li>
                  <span className="contact__icon" aria-hidden="true">
                    <Mail size={19} />
                  </span>
                  <span>
                    <small>Email</small>
                    <a href={`mailto:${business.email}`}>{business.email}</a>
                  </span>
                </li>

                <li>
                  <span className="contact__icon" aria-hidden="true">
                    <MapPin size={19} />
                  </span>
                  <span>
                    <small>Office address</small>
                    <address>
                      {business.address.line1},<br />
                      {business.address.line2}
                    </address>
                  </span>
                </li>
              </ul>

              <div className="contact__actions">
                <a className="btn btn--whatsapp btn--sm" href={waLink()} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
                <a className="btn btn--ghost btn--sm" href={`tel:${business.phoneRaw}`}>
                  Call now
                </a>
              </div>
            </div>

            <div className="contact__map">
              <iframe
                title={`Map showing the ${business.name} office in Pune`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                className="contact__map-link"
                href={mapsLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="contact__form-wrap" data-reveal style={{ '--reveal-delay': '0.12s' }}>
            <form className="contact__form" onSubmit={(e) => e.preventDefault()} noValidate>
              <div className="contact__form-head">
                <h3>Send an enquiry</h3>
                <p>Fill in your details and we will get back to you.</p>
              </div>

              <div className="contact__row">
                <div className={fieldClass('fullName')}>
                  <label htmlFor="c-full-name">Full Name *</label>
                  <input
                    id="c-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.fullName}
                    onChange={update('fullName')}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'c-full-name-err' : undefined}
                  />
                  {errors.fullName && (
                    <span className="field__error" id="c-full-name-err">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className={fieldClass('company')}>
                  <label htmlFor="c-company">Company Name</label>
                  <input
                    id="c-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your company"
                    value={values.company}
                    onChange={update('company')}
                  />
                </div>
              </div>

              <div className="contact__row">
                <div className={fieldClass('email')}>
                  <label htmlFor="c-email">Business Email *</label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={update('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'c-email-err' : undefined}
                  />
                  {errors.email && (
                    <span className="field__error" id="c-email-err">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className={fieldClass('country')}>
                  <label htmlFor="c-country">Country</label>
                  <input
                    id="c-country"
                    name="country"
                    type="text"
                    autoComplete="country-name"
                    placeholder="e.g. United Arab Emirates"
                    value={values.country}
                    onChange={update('country')}
                  />
                </div>
              </div>

              <div className="contact__row">
                <div className={fieldClass('phone')}>
                  <label htmlFor="c-phone">Phone Number</label>
                  <input
                    id="c-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="98765 43210"
                    value={values.phone}
                    onChange={update('phone')}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'c-phone-err' : undefined}
                  />
                  {errors.phone && (
                    <span className="field__error" id="c-phone-err">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className={fieldClass('quantity')}>
                  <label htmlFor="c-quantity">Estimated Order Quantity</label>
                  <input
                    id="c-quantity"
                    name="quantity"
                    type="text"
                    placeholder="e.g. 50,000 GSM units"
                    value={values.quantity}
                    onChange={update('quantity')}
                  />
                </div>
              </div>

              <div className={fieldClass('product')}>
                <label htmlFor="c-product">Product Interested In</label>
                <select
                  id="c-product"
                  name="product"
                  value={values.product}
                  onChange={update('product')}
                >
                  <option value="">Select a product</option>
                  {PRODUCTS.map((product) => (
                    <option key={product} value={product}>
                      {product}
                    </option>
                  ))}
                </select>
              </div>

              <div className={fieldClass('message')}>
                <label htmlFor="c-message">Message / Requirements</label>
                <textarea
                  id="c-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your volume, fabrics, finishes and destination port..."
                  value={values.message}
                  onChange={update('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'c-message-err' : undefined}
                />
                {errors.message && (
                  <span className="field__error" id="c-message-err">
                    {errors.message}
                  </span>
                )}
              </div>

              {status && (
                <p
                  className={`contact__status contact__status--${status.type}`}
                  role={status.type === 'error' ? 'alert' : 'status'}
                >
                  {status.text}
                </p>
              )}

              <div className="contact__submit">
                <button type="button" className="btn btn--primary" onClick={handleWhatsApp}>
                  <Send size={16} aria-hidden="true" />
                  Submit Inquiry
                </button>
                <button type="button" className="btn btn--ghost" onClick={handleEmail}>
                  Send via Email
                </button>
                <button type="button" className="contact__reset" onClick={reset}>
                  Clear form
                </button>
              </div>

              <p className="contact__disclaimer">
                This website is not yet connected to a form service, so enquiries are handed over
                to WhatsApp or your email app. Connect a form service to receive submissions
                automatically.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
