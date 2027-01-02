import { useEffect, useMemo, useState } from 'react';
import { products } from '../data/products';
import './Contact.css';

const INITIAL = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  productInterest: '',
  productInterestCustom: '',
  quantity: '',
  enquiryType: '',
  message: '',
};

const ENQUIRY_TYPES = ['Domestic', 'International', 'Wholesale', 'General'];

export default function Contact({ enquiryList, onRemoveFromEnquiry, onUpdateQty, onClearEnquiryList }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const productOptions = useMemo(() => {
    const names = products.map((p) => p.name);
    // de-duplicate while preserving order
    return Array.from(new Set(names));
  }, []);

  // When enquiry list changes, prefill product interest if empty
  useEffect(() => {
    if (enquiryList.length > 0 && !form.productInterest) {
      const names = enquiryList.map((p) => p.name);
      const joined = names.join(', ');
      const match = productOptions.includes(joined) ? joined : 'Other / Multiple Products';
      setForm((prev) => ({
        ...prev,
        productInterest: match,
        productInterestCustom: match === 'Other / Multiple Products' ? joined : prev.productInterestCustom,
      }));
    }
  }, [enquiryList]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setStatus(null);
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.trim()) next.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.phone.trim()) next.phone = 'Contact number is required.';
    else if (!/^[+]?[\d\s\-()]{7,20}$/.test(form.phone.trim())) next.phone = 'Please enter a valid contact number.';
    if (!form.country.trim()) next.country = 'Country is required.';
    if (!form.productInterest) next.productInterest = 'Please select a product interest.';
    if (form.productInterest === 'Other / Multiple Products' && !form.productInterestCustom.trim()) {
      next.productInterestCustom = 'Please specify the product(s) you are interested in.';
    }
    if (!form.enquiryType) next.enquiryType = 'Please select an enquiry type.';
    if (!form.message.trim()) next.message = 'Please enter your message or requirements.';
    return next;
  };

  const buildMessage = () => {
    const productInterest =
      form.productInterest === 'Other / Multiple Products'
        ? form.productInterestCustom.trim()
        : form.productInterest;

    const enquiryItems = enquiryList.length
      ? enquiryList
          .map((p, i) => `  ${i + 1}. ${p.name}${p.quantity ? ` (Qty: ${p.quantity})` : ''}`)
          .join('\n')
      : '  None selected';

    return [
      'Hello RMU EXIM LLP,',
      '',
      'I would like to submit a business enquiry. Please find my details below:',
      '',
      `Full Name: ${form.fullName}`,
      `Company Name: ${form.company || '-'}`,
      `Email: ${form.email}`,
      `Contact Number: ${form.phone}`,
      `Country: ${form.country}`,
      `Type of Enquiry: ${form.enquiryType}`,
      `Product Interested In: ${productInterest}`,
      `Required Quantity: ${form.quantity || '-'}`,
      '',
      'Products in enquiry list:',
      enquiryItems,
      '',
      'Message / Requirements:',
      form.message,
      '',
      'Thank you.',
    ].join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      const el = document.getElementById(`field-${firstKey}`);
      if (el) el.focus();
      return;
    }

    const body = buildMessage();
    const subject = `Business Enquiry - ${form.fullName} (${form.enquiryType})`;
    const mailto = `mailto:mohan.c.kulkarni@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus({
      type: 'success',
      message:
        'Your enquiry details are ready. Your email app should open with the message. If it does not open, you can send the same enquiry directly on WhatsApp using the button below.',
    });

    window.location.href = mailto;
  };

  const handleWhatsApp = () => {
    const body = buildMessage();
    const url = `https://wa.me/919082200680?text=${encodeURIComponent(body)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header center reveal">
          <p className="section-label">Contact Us</p>
          <h2 className="section-heading" id="contact-heading">
            Let&apos;s Connect and Explore <span className="gold">Business Opportunities</span>
          </h2>
          <p className="section-desc">
            Looking for authentic Indian products for your business? Connect with RMU EXIM LLP to discuss your product
            requirements and explore potential business opportunities.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-info reveal">
            <div className="contact-info-block">
              <p className="contact-info-label">Company</p>
              <h3 className="contact-company">RMU EXIM LLP</h3>
              <p className="contact-tagline">Exporter of Indian Authentic and Quality Products</p>
            </div>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <div>
                  <p className="contact-detail-label">Address</p>
                  <p className="contact-detail-value">Goregaon, Mumbai, Maharashtra, India</p>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.11 4.14 2 2 0 0 1 3.09 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <div>
                  <p className="contact-detail-label">Phone</p>
                  <a className="contact-detail-value contact-link" href="tel:+919324904623">+91 9324904623</a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                </span>
                <div>
                  <p className="contact-detail-label">WhatsApp</p>
                  <a className="contact-detail-value contact-link" href="https://wa.me/919082200680" target="_blank" rel="noopener noreferrer">+91 9082200680</a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16v16H4z" fill="none" stroke="none"/><path d="M22 6l-10 7L2 6"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
                </span>
                <div>
                  <p className="contact-detail-label">Email</p>
                  <a className="contact-detail-value contact-link contact-email" href="mailto:mohan.c.kulkarni@gmail.com">mohan.c.kulkarni@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="contact-quick-actions">
              <a className="btn btn-primary" href="https://wa.me/919082200680?text=Hello%20RMU%20EXIM%20LLP%2C%20I%20am%20interested%20in%20your%20products.%20Please%20share%20your%20product%20catalogue%20and%20further%20business%20information." target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
              <a className="btn btn-outline-navy" href="mailto:mohan.c.kulkarni@gmail.com">
                Send Email
              </a>
            </div>

            <div className="contact-note">
              <p>
                <strong>Business enquiries welcome.</strong> Share your product requirements and we will respond with the
                relevant information and next steps.
              </p>
            </div>
          </div>

          <div className="contact-form-wrap reveal reveal-delay-1">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="field-fullName">Full Name <span className="req">*</span></label>
                  <input id="field-fullName" name="fullName" className={`form-control ${errors.fullName ? 'error' : ''}`} type="text" placeholder="Your full name" value={form.fullName} onChange={handleChange} autoComplete="name" />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="field-company">Company Name</label>
                  <input id="field-company" name="company" className="form-control" type="text" placeholder="Your company name" value={form.company} onChange={handleChange} autoComplete="organization" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="field-email">Email Address <span className="req">*</span></label>
                  <input id="field-email" name="email" className={`form-control ${errors.email ? 'error' : ''}`} type="email" placeholder="you@company.com" value={form.email} onChange={handleChange} autoComplete="email" />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="field-phone">Contact Number <span className="req">*</span></label>
                  <input id="field-phone" name="phone" className={`form-control ${errors.phone ? 'error' : ''}`} type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} autoComplete="tel" />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="field-country">Country <span className="req">*</span></label>
                  <input id="field-country" name="country" className={`form-control ${errors.country ? 'error' : ''}`} type="text" placeholder="Your country" value={form.country} onChange={handleChange} autoComplete="country-name" />
                  {errors.country && <span className="field-error">{errors.country}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="field-enquiryType">Type of Enquiry <span className="req">*</span></label>
                  <select id="field-enquiryType" name="enquiryType" className={`form-control ${errors.enquiryType ? 'error' : ''}`} value={form.enquiryType} onChange={handleChange}>
                    <option value="">Select enquiry type</option>
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  {errors.enquiryType && <span className="field-error">{errors.enquiryType}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="productInterest">Product Interested In <span className="req">*</span></label>
                  <select id="productInterest" name="productInterest" className={`form-control ${errors.productInterest ? 'error' : ''}`} value={form.productInterest} onChange={handleChange}>
                    <option value="">Select a product</option>
                    {productOptions.map((name) => (
                      <option key={name} value={name}>{name}</option>
                    ))}
                    <option value="Other / Multiple Products">Other / Multiple Products</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                  {errors.productInterest && <span className="field-error">{errors.productInterest}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="field-quantity">Required Quantity</label>
                  <input id="field-quantity" name="quantity" className="form-control" type="text" placeholder="e.g. 500 units, 2 MT, or as required" value={form.quantity} onChange={handleChange} />
                </div>
              </div>

              {form.productInterest === 'Other / Multiple Products' && (
                <div className="form-group">
                  <label htmlFor="productInterestCustom">Please specify product(s) <span className="req">*</span></label>
                  <input id="productInterestCustom" name="productInterestCustom" className={`form-control ${errors.productInterestCustom ? 'error' : ''}`} type="text" placeholder="List the products you are interested in" value={form.productInterestCustom} onChange={handleChange} />
                  {errors.productInterestCustom && <span className="field-error">{errors.productInterestCustom}</span>}
                </div>
              )}

              {enquiryList.length > 0 && (
                <div className="enquiry-list-box">
                  <div className="enquiry-list-head">
                    <div>
                      <p className="enquiry-list-title">Your Enquiry List</p>
                      <p className="enquiry-list-sub">Products added from the catalogue. You can adjust quantity or remove items.</p>
                    </div>
                    <button type="button" className="enquiry-clear" onClick={onClearEnquiryList}>Clear list</button>
                  </div>
                  <div className="enquiry-list-items">
                    {enquiryList.map((item) => (
                      <div className="enquiry-list-item" key={item.id}>
                        <div className="enquiry-item-name">{item.name}</div>
                        <input
                          type="text"
                          className="form-control enquiry-qty-input"
                          placeholder="Qty (optional)"
                          value={item.quantity}
                          onChange={(e) => onUpdateQty(item.id, e.target.value)}
                          aria-label={`Quantity for ${item.name}`}
                        />
                        <button type="button" className="enquiry-remove" onClick={() => onRemoveFromEnquiry(item.id)} aria-label={`Remove ${item.name}`}>
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="field-message">Message / Requirements <span className="req">*</span></label>
                <textarea id="field-message" name="message" className={`form-control ${errors.message ? 'error' : ''}`} placeholder="Tell us about your product requirements, destination market, preferred packaging, or any other details..." value={form.message} onChange={handleChange} rows={5} />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              {status && (
                <div className={`form-status form-status-${status.type}`} role="status" aria-live="polite">
                  {status.message}
                </div>
              )}

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Submit Enquiry</button>
                <button type="button" className="btn btn-outline-navy" onClick={handleWhatsApp}>
                  Send via WhatsApp
                </button>
              </div>
              <p className="form-footnote">
                Submitting opens your email app with the enquiry details. No enquiry data is stored on this website.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
