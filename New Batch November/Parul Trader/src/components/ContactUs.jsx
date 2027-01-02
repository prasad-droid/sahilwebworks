import { useState } from 'react';
import './ContactUs.css';

const PRODUCT_OPTIONS = [
  'Chana Dal',
  'Urid Dal',
  'Tuvar Dal',
  'Masoor Dal',
  'Moong Dal',
  'Other Pulses & Cereals',
];

const initialForm = {
  fullName: '',
  businessName: '',
  phone: '',
  email: '',
  product: '',
  quantity: '',
  message: '',
};

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter a valid name.';
  }

  if (!values.businessName.trim()) {
    errors.businessName = 'Please enter your shop or business name.';
  }

  const phoneClean = values.phone.replace(/[\s-]/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (!/^(\+91)?[6-9]\d{9}$/.test(phoneClean)) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.product) {
    errors.product = 'Please select a product.';
  }

  return errors;
}

function ContactUs({ selectedProduct, onProductChange }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prevSelectedProduct, setPrevSelectedProduct] = useState('');

  if (selectedProduct !== prevSelectedProduct) {
    setPrevSelectedProduct(selectedProduct);
    if (selectedProduct) {
      setForm((prev) => ({ ...prev, product: selectedProduct }));
      setErrors((prev) => {
        if (!prev.product) return prev;
        const next = { ...prev };
        delete next.product;
        return next;
      });
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (name === 'product' && onProductChange) {
      onProductChange(value);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const fieldErrors = validate(form);
    if (fieldErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    }
  };

  const buildMessage = () => {
    const lines = [
      `New enquiry from ${form.fullName.trim()}`,
      '',
      `Full Name: ${form.fullName.trim()}`,
      `Shop / Business Name: ${form.businessName.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Email: ${form.email.trim() || 'Not provided'}`,
      `Product Interested In: ${form.product}`,
      `Quantity / Requirement: ${form.quantity.trim() || 'Not specified'}`,
      '',
      'Message:',
      form.message.trim() || 'No additional message.',
    ];
    return lines.join('\n');
  };

  const openMailFallback = () => {
    const subject = encodeURIComponent(`Product Enquiry - ${form.product} | PARUL TRADERS`);
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:parultraders5@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', message: 'Please correct the highlighted fields and try again.' });
      return;
    }

    setIsSubmitting(true);

    const payload = {
      _subject: `Product Enquiry - ${form.product} | PARUL TRADERS Website`,
      _template: 'table',
      _captcha: 'false',
      'Full Name': form.fullName.trim(),
      'Shop / Business Name': form.businessName.trim(),
      'Phone Number': form.phone.trim(),
      'Email Address': form.email.trim() || 'Not provided',
      'Product Interested In': form.product,
      'Quantity / Requirement': form.quantity.trim() || 'Not specified',
      'Message': form.message.trim() || 'No additional message.',
    };

    try {
      const response = await fetch('https://formsubmit.co/ajax/parultraders5@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus({
        type: 'success',
        message: 'Thank you for your enquiry. Your message has been sent to PARUL TRADERS. We will get back to you soon.',
      });
      setForm(initialForm);
      if (onProductChange) onProductChange('');
      setErrors({});
    } catch {
      // Fallback: open the user's email client with the enquiry details.
      openMailFallback();
      setStatus({
        type: 'success',
        message: 'Your email app has been opened with your enquiry details. Please press send to complete your enquiry to PARUL TRADERS.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-header reveal">
          <p className="section-label">
            <span>Contact Us</span>
          </p>
          <h2 className="section-heading" id="contact-heading">
            Let&apos;s Connect for Your
            <span className="heading-accent"> Pulses &amp; Cereals</span> Requirements
          </h2>
          <p className="section-intro contact-intro">
            Reach out for product enquiries, retail supply requirements or business discussions. We&apos;re here to help.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-details reveal">
            <div className="contact-details-card">
              <p className="contact-business-label">Get in Touch</p>
              <h3 className="contact-business-name">PARUL TRADERS</h3>
              <p className="contact-business-tagline">Quality and Trust</p>

              <div className="contact-info-list">
                <a className="contact-info-item" href="tel:+919152126663">
                  <span className="contact-info-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <span className="contact-info-text">
                    <span className="contact-info-label">Phone / WhatsApp</span>
                    <span className="contact-info-value">+91 9152126663</span>
                  </span>
                </a>

                <a className="contact-info-item" href="mailto:parultraders5@gmail.com">
                  <span className="contact-info-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16v16H4z" fill="none" stroke="none" />
                      <path d="M4 6h16v12H4z" />
                      <path d="M22 6l-10 7L2 6" />
                    </svg>
                  </span>
                  <span className="contact-info-text">
                    <span className="contact-info-label">Email</span>
                    <span className="contact-info-value">parultraders5@gmail.com</span>
                  </span>
                </a>

                <div className="contact-info-item contact-info-item-static">
                  <span className="contact-info-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 3" />
                    </svg>
                  </span>
                  <span className="contact-info-text">
                    <span className="contact-info-label">Experience</span>
                    <span className="contact-info-value">30 Years in Pulses &amp; Cereals Trading</span>
                  </span>
                </div>
              </div>

              <div className="contact-actions">
                <a className="btn btn-primary contact-action-btn" href="tel:+919152126663">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>Call Now</span>
                </a>
                <a
                  className="btn btn-outline-green contact-action-btn"
                  href="https://wa.me/919152126663?text=Hello%20PARUL%20TRADERS%2C%20I%20would%20like%20to%20enquire%20about%20your%20pulses%20and%20cereals."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </div>

              <p className="contact-details-note">
                We welcome enquiries from retail shops, grocery stores, kirana stores and bulk buyers.
              </p>
            </div>
          </div>

          <div className="contact-form-wrap reveal reveal-delay-1">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="fullName">Full Name <span className="required">*</span></label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="name"
                    required
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  />
                  <p className="form-error" id="fullName-error" role="status">{errors.fullName || ''}</p>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="businessName">Shop / Business Name <span className="required">*</span></label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    className={`form-input ${errors.businessName ? 'has-error' : ''}`}
                    placeholder="Your shop or business name"
                    value={form.businessName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="organization"
                    required
                    aria-invalid={!!errors.businessName}
                    aria-describedby={errors.businessName ? 'businessName-error' : undefined}
                  />
                  <p className="form-error" id="businessName-error" role="status">{errors.businessName || ''}</p>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone Number <span className="required">*</span></label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className={`form-input ${errors.phone ? 'has-error' : ''}`}
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  <p className="form-error" id="phone-error" role="status">{errors.phone || ''}</p>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  <p className="form-error" id="email-error" role="status">{errors.email || ''}</p>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="product">Product Interested In <span className="required">*</span></label>
                  <select
                    id="product"
                    name="product"
                    className={`form-select ${errors.product ? 'has-error' : ''}`}
                    value={form.product}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    aria-invalid={!!errors.product}
                    aria-describedby={errors.product ? 'product-error' : undefined}
                  >
                    <option value="">Select a product</option>
                    {PRODUCT_OPTIONS.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <p className="form-error" id="product-error" role="status">{errors.product || ''}</p>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="quantity">Quantity / Requirement</label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Monthly retail requirement"
                    value={form.quantity}
                    onChange={handleChange}
                    autoComplete="off"
                  />
                  <p className="form-error" aria-hidden="true"></p>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell us about your requirement..."
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                />
              </div>

              {status.message && (
                <div className={`form-status form-status-${status.type}`} role="status" aria-live="polite">
                  {status.message}
                </div>
              )}

              <div className="form-actions">
                <button type="submit" className="btn btn-primary form-submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending Enquiry...' : 'Send Enquiry'}
                </button>
                <p className="form-actions-note">
                  You can also reach us directly on{' '}
                  <a href="https://wa.me/919152126663" target="_blank" rel="noopener noreferrer" className="form-inline-link">WhatsApp</a>.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactUs;
