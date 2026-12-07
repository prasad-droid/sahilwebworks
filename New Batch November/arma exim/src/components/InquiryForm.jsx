import { useEffect, useMemo, useRef, useState } from 'react';
import { Send, Mail } from 'lucide-react';
import { productOptions, buildWhatsAppLink, buildEmailLink, company } from '../data/products.js';

const INITIAL_FORM = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  country: '',
  product: '',
  quantity: '',
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!form.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!form.phone.trim()) errors.phone = 'Please enter your phone / WhatsApp number.';
  else if (form.phone.replace(/\D/g, '').length < 7) errors.phone = 'Please enter a valid phone number.';
  if (!form.country.trim()) errors.country = 'Please enter your country.';
  if (!form.product) errors.product = 'Please select a product you are interested in.';
  return errors;
}

/**
 * Inquiry form. There is no backend/email service configured, so a valid
 * submission opens a pre-filled WhatsApp message instead of pretending to
 * send anything. An email fallback link is always available.
 */
export default function InquiryForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const formRef = useRef(null);

  /* Pre-fill the product when a product card requests an inquiry. */
  useEffect(() => {
    const onInquiry = (e) => {
      const name = e.detail || '';
      setForm((prev) => ({ ...prev, product: name }));
      setErrors((prev) => {
        const next = { ...prev };
        delete next.product;
        return next;
      });
      setStatus('');
    };
    window.addEventListener('arma:inquiry', onInquiry);
    return () => window.removeEventListener('arma:inquiry', onInquiry);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    setStatus('');
  };

  const whatsappMessage = useMemo(() => {
    const lines = [
      'Hello ARMA EXIM, I would like to send a product inquiry.',
      '',
      `Full Name: ${form.fullName || '-'}`,
      `Company Name: ${form.companyName || '-'}`,
      `Email: ${form.email || '-'}`,
      `Phone / WhatsApp: ${form.phone || '-'}`,
      `Country: ${form.country || '-'}`,
      `Product Interested In: ${form.product || '-'}`,
      `Required Quantity: ${form.quantity || '-'}`,
      `Message: ${form.message || '-'}`,
    ];
    return lines.join('\n');
  }, [form]);

  const emailHref = useMemo(
    () =>
      buildEmailLink(
        `Product Inquiry — ${form.product || 'ARMA EXIM'}`,
        whatsappMessage
      ),
    [form.product, whatsappMessage]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus('Please correct the highlighted fields before submitting.');
      const firstInvalid = Object.keys(found)[0];
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    /* No backend is connected — open WhatsApp so the buyer sends it directly. */
    window.open(buildWhatsAppLink(whatsappMessage), '_blank', 'noopener,noreferrer');
    setStatus(
      'Your inquiry is ready — WhatsApp has been opened in a new tab so you can press Send. You can also use the email option below.'
    );
  };

  const fieldError = (name) =>
    errors[name] ? (
      <span className="form__error" id={`${name}-error`} role="alert">
        {errors[name]}
      </span>
    ) : null;

  const ariaProps = (name) => ({
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form className="form" ref={formRef} onSubmit={handleSubmit} noValidate data-reveal>
      <div className="form__heading">
        <h3>Send Your Inquiry</h3>
        <p>Fill in your details and we will get back to you.</p>
      </div>

      <div className="form__grid">
        <div className="form__field">
          <label htmlFor="fullName">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={handleChange}
            {...ariaProps('fullName')}
          />
          {fieldError('fullName')}
        </div>

        <div className="form__field">
          <label htmlFor="companyName">Company Name</label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Your company (optional)"
            value={form.companyName}
            onChange={handleChange}
          />
        </div>

        <div className="form__field">
          <label htmlFor="email">
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={handleChange}
            {...ariaProps('email')}
          />
          {fieldError('email')}
        </div>

        <div className="form__field">
          <label htmlFor="phone">
            Phone / WhatsApp Number <span aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 00000 00000"
            value={form.phone}
            onChange={handleChange}
            {...ariaProps('phone')}
          />
          {fieldError('phone')}
        </div>

        <div className="form__field">
          <label htmlFor="country">
            Country <span aria-hidden="true">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            autoComplete="country-name"
            placeholder="Your country"
            value={form.country}
            onChange={handleChange}
            {...ariaProps('country')}
          />
          {fieldError('country')}
        </div>

        <div className="form__field">
          <label htmlFor="product">
            Product Interested In <span aria-hidden="true">*</span>
          </label>
          <select
            id="product"
            name="product"
            value={form.product}
            onChange={handleChange}
            {...ariaProps('product')}
          >
            <option value="">Select a product</option>
            {productOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldError('product')}
        </div>

        <div className="form__field form__field--full">
          <label htmlFor="quantity">Required Quantity</label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            placeholder="e.g. container / metric tonnes (optional)"
            value={form.quantity}
            onChange={handleChange}
          />
        </div>

        <div className="form__field form__field--full">
          <label htmlFor="message">Message / Product Requirements</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            placeholder="Tell us about your requirements (optional)"
            value={form.message}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form__footer">
        <button type="submit" className="btn btn--gold">
          Submit Inquiry <Send size={17} aria-hidden="true" />
        </button>
        <a className="form__email-link" href={emailHref}>
          <Mail size={16} aria-hidden="true" /> Prefer email? Send via email
        </a>
      </div>

      {status && (
        <p className="form__status" role="status" aria-live="polite">
          {status}
        </p>
      )}

      <p className="form__disclaimer">
        This site has no online form backend yet — submitting opens WhatsApp with your details
        pre-filled, addressed to {company.phoneDisplay}.
      </p>
    </form>
  );
}
