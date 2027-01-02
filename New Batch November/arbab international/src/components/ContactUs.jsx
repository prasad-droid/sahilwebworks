import { useEffect, useState } from 'react';
import { CATEGORIES, CONTACT } from '../data/siteData.js';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

const EMPTY = {
  name: '', company: '', country: '', email: '', phone: '',
  category: '', product: '', quantity: '', message: '',
};

function validate(f) {
  const e = {};
  if (!f.name.trim() || f.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!f.country.trim()) e.country = 'Please enter your country.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.phone.trim() && !/^[+()\-\s\d]{7,20}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone / WhatsApp number.';
  if (!f.category) e.category = 'Please select a product category.';
  if (!f.product.trim() || f.product.trim().length < 3) e.product = 'Please describe the product you require.';
  return e;
}

function summaryText(f, ref) {
  return [
    `ARBAB INTERNATIONAL — Buyer Enquiry ${ref}`,
    '----------------------------------------',
    `Name: ${f.name}`,
    `Company: ${f.company || '—'}`,
    `Country: ${f.country}`,
    `Email: ${f.email}`,
    `Phone / WhatsApp: ${f.phone || '—'}`,
    `Product Category: ${f.category}`,
    `Product Requirement: ${f.product}`,
    `Quantity / Bulk Requirement: ${f.quantity || '—'}`,
    `Message: ${f.message || '—'}`,
  ].join('\n');
}

export default function ContactUs() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success-local | success-live | error
  const [refCode, setRefCode] = useState('');
  const [copied, setCopied] = useState(false);

  // Preselect category/product when a CTA elsewhere on the page is clicked.
  useEffect(() => {
    const handler = (ev) => {
      const { category, product } = ev.detail || {};
      setForm((f) => ({
        ...f,
        category: category && CATEGORIES.includes(category) ? category : f.category,
        product: product || f.product,
      }));
      setStatus('idle');
    };
    window.addEventListener('arbab:enquire', handler);
    return () => window.removeEventListener('arbab:enquire', handler);
  }, []);

  const set = (key) => (ev) => {
    setForm((f) => ({ ...f, [key]: ev.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = document.querySelector('.form-field--error input, .form-field--error select, .form-field--error textarea');
      if (first) first.focus();
      return;
    }
    setStatus('submitting');
    const ref = `ARB-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    try {
      if (CONTACT.endpoint) {
        const res = await fetch(CONTACT.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...form, ref }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setRefCode(ref);
        setStatus('success-live');
      } else {
        // No live endpoint connected yet: capture locally and say so honestly.
        const saved = JSON.parse(localStorage.getItem('arbab-enquiries') || '[]');
        saved.push({ ...form, ref, at: new Date().toISOString() });
        localStorage.setItem('arbab-enquiries', JSON.stringify(saved));
        setRefCode(ref);
        setStatus('success-local');
      }
    } catch {
      setStatus('error');
    }
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText(form, refCode));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch { /* clipboard unavailable — download remains available */ }
  };

  const downloadSummary = () => {
    const blob = new Blob([summaryText(form, refCode)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arbab-enquiry-${refCode}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => { setForm(EMPTY); setErrors({}); setStatus('idle'); setRefCode(''); };

  const field = (label, key, node, required = false) => (
    <div className={`form-field ${errors[key] ? 'form-field--error' : ''}`}>
      <label htmlFor={`f-${key}`}>{label} {required ? <span aria-hidden="true">*</span> : null}</label>
      {node}
      {errors[key] ? <p className="field-error" role="alert">{errors[key]}</p> : null}
    </div>
  );

  const inputProps = (key, extra = {}) => ({
    id: `f-${key}`, name: key, value: form[key], onChange: set(key),
    'aria-invalid': errors[key] ? 'true' : undefined, ...extra,
  });

  return (
    <section id="contact" className="section section--grey contact">
      <div className="container">
        <div className="contact-head">
          <Reveal>
            <p className="eyebrow">Contact Us</p>
            <h2>Let&rsquo;s Build Global Trade Opportunities Together</h2>
            <p className="sec-lead">
              ARBAB INTERNATIONAL — Your Trusted Partner in Global Trade. Share your product
              requirement and our team will respond with suitable sourcing options.
            </p>
          </Reveal>
        </div>

        <div className="contact-grid">
          <Reveal className="contact-info">
            <div className="contact-brand">
              <span className="brand-logo-tile brand-logo-tile--lg">
                <img src="/media/logo.png" alt="Arbab International logo" width="150" height="84" loading="lazy" />
              </span>
              <p className="contact-tagline">Your Trusted Partner in Global Trade</p>
            </div>

            <div className="contact-rows">
              {CONTACT.email ? (
                <a className="contact-row" href={`mailto:${CONTACT.email}`}>
                  <Icon name="mail" size={20} /><span><small>Email</small>{CONTACT.email}</span>
                </a>
              ) : null}
              {CONTACT.phone ? (
                <a className="contact-row" href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`}>
                  <Icon name="phone" size={20} /><span><small>Phone</small>{CONTACT.phone}</span>
                </a>
              ) : null}
              {CONTACT.address ? (
                <div className="contact-row"><Icon name="pin" size={20} /><span><small>Address</small>{CONTACT.address}</span></div>
              ) : null}
              {!CONTACT.email && !CONTACT.phone && !CONTACT.address ? (
                <p className="contact-pending">
                  <Icon name="mail" size={18} />
                  Verified email, phone and address will be published here once confirmed — please use the enquiry form in the meantime.
                </p>
              ) : null}
            </div>

            <h3 className="contact-cats-title">Enquire by Category</h3>
            <ul className="contact-cats">
              {CATEGORIES.slice(0, 4).map((c) => (
                <li key={c}>
                  <button type="button" onClick={() => goToEnquiry(c, '')}>
                    {c} <Icon name="arrow" size={15} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="contact-include">
              <h3>For a Faster Response, Include</h3>
              <ul className="check-list check-list--light">
                <li><Icon name="check" size={16} /> Product name &amp; specification</li>
                <li><Icon name="check" size={16} /> Estimated quantity / bulk requirement</li>
                <li><Icon name="check" size={16} /> Destination country &amp; port</li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120} className="contact-form-wrap">
            {status === 'success-live' || status === 'success-local' ? (
              <div className="form-success" role="status">
                <span className="success-icon"><Icon name="check" size={30} /></span>
                <h3>Thank you, {form.name.split(' ')[0]}.</h3>
                <p className="success-ref">Enquiry reference: <strong>{refCode}</strong></p>
                {status === 'success-live' ? (
                  <p>Your enquiry has been sent successfully. Our team will respond to <strong>{form.email}</strong> with suitable sourcing options.</p>
                ) : (
                  <p>
                    Your enquiry has been recorded with reference <strong>{refCode}</strong>. Live email
                    delivery is being connected — copy or download your enquiry summary below and share
                    it with our team, or check back shortly to submit directly.
                  </p>
                )}
                <pre className="success-summary">{summaryText(form, refCode)}</pre>
                <div className="success-actions">
                  <button type="button" className="btn btn-gold" onClick={copySummary}>
                    {copied ? 'Copied ✓' : 'Copy Enquiry Details'}
                  </button>
                  <button type="button" className="btn btn-navy" onClick={downloadSummary}>Download (.txt)</button>
                  <button type="button" className="btn btn-ghost" onClick={reset}>Send Another Enquiry</button>
                </div>
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={onSubmit} noValidate>
                {status === 'error' ? (
                  <p className="form-alert" role="alert">
                    Something went wrong sending your enquiry. Please try again, or copy your details using the form after a moment.
                  </p>
                ) : null}
                <div className="form-row">
                  {field('Full Name', 'name', <input {...inputProps('name', { type: 'text', placeholder: 'Your name', autoComplete: 'name' })} />, true)}
                  {field('Company Name', 'company', <input {...inputProps('company', { type: 'text', placeholder: 'Company / organisation', autoComplete: 'organization' })} />)}
                </div>
                <div className="form-row">
                  {field('Country', 'country', <input {...inputProps('country', { type: 'text', placeholder: 'Your country', autoComplete: 'country-name' })} />, true)}
                  {field('Email Address', 'email', <input {...inputProps('email', { type: 'email', placeholder: 'name@company.com', autoComplete: 'email' })} />, true)}
                </div>
                <div className="form-row">
                  {field('Phone Number / WhatsApp', 'phone', <input {...inputProps('phone', { type: 'tel', placeholder: '+971 …', autoComplete: 'tel' })} />)}
                  {field('Product Category', 'category', (
                    <select {...inputProps('category')}>
                      <option value="">Select a category…</option>
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  ), true)}
                </div>
                {field('Product Requirement', 'product', <input {...inputProps('product', { type: 'text', placeholder: 'e.g. Turmeric powder, 500 kg' })} />, true)}
                {field('Quantity / Bulk Requirement', 'quantity', <input {...inputProps('quantity', { type: 'text', placeholder: 'e.g. 500 kg / 1×20ft container (indicative)' })} />)}
                {field('Message', 'message', (
                  <textarea {...inputProps('message')} rows="4" placeholder="Anything else we should know — specification, packaging, destination port…" />
                ))}
                <button type="submit" className="btn btn-gold btn-lg btn-submit" disabled={status === 'submitting'}>
                  {status === 'submitting' ? 'Sending…' : 'Submit Enquiry'}
                </button>
                <p className="form-note">Fields marked * are required. We use your details only to respond to this enquiry.</p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
