import { useMemo, useState } from 'react';
import { business, waLink, mapsLink, mapsEmbed } from '../data/content.js';
import useReveal from '../hooks/useReveal.js';
import '../styles/Contact.css';

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!/^[+\d][\d\s-]{8,16}$/.test(values.phone.trim()))
    errors.phone = 'Please enter a valid phone number (e.g. 98765 43210).';
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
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

  const prepareMessage = () => {
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please correct the highlighted fields and try again.' });
      return null;
    }
    return [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Subject: ${values.subject.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');
  };

  const handleWhatsApp = () => {
    const body = prepareMessage();
    if (!body) return;
    const intro = `Hello ${business.name}, I have an enquiry:\n\n`;
    window.open(waLink(intro + body), '_blank', 'noopener');
    setStatus({
      type: 'info',
      text: 'Your enquiry has been opened in WhatsApp — press send there to reach us. This form does not store data on a server yet.',
    });
  };

  const handleEmail = () => {
    const body = prepareMessage();
    if (!body) return;
    const subject = encodeURIComponent(values.subject.trim());
    window.location.href = `mailto:${business.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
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
    <section id="contact" className="section contact" ref={ref}>
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Contact Us</span>
          <h2>Let&apos;s talk pet care.</h2>
          <p>
            Questions about Kitty-fy Cat Litter or any of our pet products? Reach out using the
            details below or send us an enquiry.
          </p>
        </div>

        <div className="contact__grid">
          {/* ---------------------------- Details ---------------------------- */}
          <div className="contact__info" data-reveal>
            <div className="contact__card">
              <span className="contact__card-head">
                <strong>{business.name}</strong>
                <small>{business.industry} · Serving customers across India</small>
              </span>

              <ul className="contact__list">
                <li>
                  <span className="contact__icon" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path
                        d="M6.2 4.5h3l1.4 3.5-2 1.4a11.5 11.5 0 0 0 5 5l1.4-2 3.5 1.4v3a1.7 1.7 0 0 1-1.9 1.7A15.6 15.6 0 0 1 4.5 6.4a1.7 1.7 0 0 1 1.7-1.9Z"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>
                    <small>Phone</small>
                    <a href={`tel:${business.phoneRaw}`}>{business.phone}</a>
                  </span>
                </li>

                <li>
                  <span className="contact__icon contact__icon--wa" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.9.53 3.68 1.45 5.2L2 22.2l5.3-1.6a9.8 9.8 0 0 0 4.74 1.22c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm5.7 13.9c-.24.68-1.4 1.32-1.93 1.36-.5.05-.96.23-3.24-.68-2.72-1.07-4.44-3.84-4.58-4.02-.13-.18-1.1-1.46-1.1-2.78 0-1.32.7-1.97.94-2.24.25-.27.54-.34.72-.34l.52.01c.17 0 .4-.06.62.47.24.57.8 1.98.87 2.12.07.14.11.3.02.48-.09.18-.13.3-.27.46l-.4.47c-.13.13-.27.28-.12.54.15.27.66 1.08 1.41 1.75.97.86 1.78 1.13 2.04 1.26.26.14.41.11.56-.07.15-.18.64-.75.81-1 .17-.27.35-.22.58-.13.24.09 1.5.71 1.76.84.26.13.43.2.5.31.06.11.06.64-.18 1.32Z" />
                    </svg>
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
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
                      <path d="m4.5 7.5 7.5 5.4 7.5-5.4" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span>
                    <small>Email</small>
                    <a href={`mailto:${business.email}`}>{business.email}</a>
                  </span>
                </li>

                <li>
                  <span className="contact__icon" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 21s-6.6-5-6.6-10.2A6.6 6.6 0 0 1 12 4.2a6.6 6.6 0 0 1 6.6 6.6C18.6 16 12 21 12 21Z" strokeLinejoin="round" />
                      <circle cx="12" cy="10.6" r="2.4" />
                    </svg>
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
                <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M14 5h5v5M19 5l-8 8M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* ----------------------------- Form ------------------------------ */}
          <div className="contact__form-wrap" data-reveal style={{ '--reveal-delay': '0.12s' }}>
            <form className="contact__form" onSubmit={(e) => e.preventDefault()} noValidate>
              <div className="contact__form-head">
                <h3>Send an enquiry</h3>
                <p>Fill in your details and we will get back to you.</p>
              </div>

              <div className="contact__row">
                <div className={fieldClass('name')}>
                  <label htmlFor="c-name">Full name</label>
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={update('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'c-name-err' : undefined}
                  />
                  {errors.name && (
                    <span className="field__error" id="c-name-err">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className={fieldClass('email')}>
                  <label htmlFor="c-email">Email</label>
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
              </div>

              <div className="contact__row">
                <div className={fieldClass('phone')}>
                  <label htmlFor="c-phone">Phone</label>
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

                <div className={fieldClass('subject')}>
                  <label htmlFor="c-subject">Subject</label>
                  <input
                    id="c-subject"
                    name="subject"
                    type="text"
                    placeholder="Kitty-fy Cat Litter enquiry"
                    value={values.subject}
                    onChange={update('subject')}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'c-subject-err' : undefined}
                  />
                  {errors.subject && (
                    <span className="field__error" id="c-subject-err">
                      {errors.subject}
                    </span>
                  )}
                </div>
              </div>

              <div className={fieldClass('message')}>
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us what you would like to know…"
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
                  Send via WhatsApp
                </button>
                <button type="button" className="btn btn--ghost" onClick={handleEmail}>
                  Send via Email
                </button>
                <button type="button" className="contact__reset" onClick={reset}>
                  Clear form
                </button>
              </div>

              <p className="contact__disclaimer">
                This website is not yet connected to a form service, so nothing is stored on a
                server. Your enquiry is handed over to WhatsApp or your email app so you can send
                it yourself. Connect a form service to receive submissions automatically.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
