import React, { useState } from 'react';
import Reveal from './Reveal';
import Icon from './Icons';
import { COMPANY, whatsappLink } from '../data/content';

const INITIAL = {
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  industry: '',
  product: '',
  quantity: '',
  type: 'Wholesale',
  message: '',
};

const ENQUIRY_TYPES = ['Retail', 'Wholesale', 'Bulk', 'International Trade'];

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim()) next.email = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.product.trim()) next.product = 'Please tell us which product you are interested in.';
    return next;
  };

  /* The enquiry is delivered via WhatsApp to the business number with all
     form details pre-filled — no data is stored on this website. */
  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      setSubmitted(false);
      return;
    }
    const lines = [
      'New Business Enquiry — Blossom Bharat Global Trade Website',
      '',
      `Name: ${form.name}`,
      form.company ? `Company: ${form.company}` : null,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : null,
      form.country ? `Country: ${form.country}` : null,
      form.industry ? `Industry: ${form.industry}` : null,
      `Product Interested In: ${form.product}`,
      form.quantity ? `Required Quantity: ${form.quantity}` : null,
      `Enquiry Type: ${form.type}`,
      form.message ? `Message: ${form.message}` : null,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const field = (label, name, { required = false, type = 'text', placeholder = '', autoComplete } = {}) => (
    <div className="form-field">
      <label htmlFor={`field-${name}`}>
        {label}
        {required ? <span className="required-mark" aria-hidden="true"> *</span> : null}
      </label>
      <input
        id={`field-${name}`}
        name={name}
        type={type}
        value={form[name]}
        onChange={update}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `error-${name}` : undefined}
      />
      {errors[name] ? (
        <span className="field-error" id={`error-${name}`} role="alert">
          {errors[name]}
        </span>
      ) : null}
    </div>
  );

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow-line" aria-hidden="true" /> Contact Us
          </p>
          <h2>Let&rsquo;s Connect and Grow Together</h2>
          <p className="section-lead">
            Looking for Indian spices, dehydrated products or traditional Indian items? Connect with
            Blossom Bharat Global Trade to discuss your sourcing requirements and business enquiries.
          </p>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <div className="contact-info">
              <h3>Talk to us directly</h3>
              <ul className="contact-list">
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    <Icon name="phone" size={20} />
                  </span>
                  <span>
                    <strong>Phone</strong>
                    <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>
                  </span>
                </li>
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    <Icon name="whatsapp" size={20} />
                  </span>
                  <span>
                    <strong>WhatsApp</strong>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                      {COMPANY.whatsappDisplay}
                    </a>
                  </span>
                </li>
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    <Icon name="mail" size={20} />
                  </span>
                  <span>
                    <strong>Email</strong>
                    <a href={COMPANY.emailHref}>{COMPANY.email}</a>
                  </span>
                </li>
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    <Icon name="pin" size={20} />
                  </span>
                  <span>
                    <strong>Address</strong>
                    <span>{COMPANY.address}</span>
                  </span>
                </li>
              </ul>

              <div className="contact-quick-actions">
                <a className="btn btn-terracotta" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp Enquiry
                </a>
                <a className="btn btn-outline-dark" href={COMPANY.phoneHref}>
                  Call Now
                </a>
                <a className="btn btn-outline-dark" href={COMPANY.emailHref}>
                  Email Us
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <h3>Send an Enquiry</h3>
              <p className="form-intro">
                Fields marked * are required. Submitting opens WhatsApp with your enquiry ready to
                send to our business number.
              </p>

              <div className="form-grid">
                {field('Full Name', 'name', { required: true, placeholder: 'Your full name', autoComplete: 'name' })}
                {field('Company Name', 'company', { placeholder: 'Company / organisation', autoComplete: 'organization' })}
                {field('Email Address', 'email', { required: true, type: 'email', placeholder: 'you@company.com', autoComplete: 'email' })}
                {field('Phone Number', 'phone', { type: 'tel', placeholder: '+91 …', autoComplete: 'tel' })}
                {field('Country', 'country', { placeholder: 'Your country', autoComplete: 'country-name' })}
                {field('Industry', 'industry', { placeholder: 'e.g. Food processing, Retail' })}

                <div className="form-field">
                  <label htmlFor="field-product">
                    Product Interested In <span className="required-mark" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="field-product"
                    name="product"
                    value={form.product}
                    onChange={update}
                    placeholder="e.g. Dehydrated Onion Flakes"
                    aria-invalid={Boolean(errors.product)}
                    aria-describedby={errors.product ? 'error-product' : undefined}
                  />
                  {errors.product ? (
                    <span className="field-error" id="error-product" role="alert">
                      {errors.product}
                    </span>
                  ) : null}
                </div>

                {field('Required Quantity', 'quantity', { placeholder: 'e.g. 500 kg / 1 MT (indicative)' })}

                <div className="form-field">
                  <label htmlFor="field-type">Enquiry Type</label>
                  <select id="field-type" name="type" value={form.type} onChange={update}>
                    {ENQUIRY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="field-message">Message</label>
                <textarea
                  id="field-message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={update}
                  placeholder="Tell us about your requirement — product, specification, quantity and delivery location…"
                />
              </div>

              {submitted ? (
                <p className="form-success" role="status">
                  Thank you — your enquiry has been prepared in WhatsApp. Please press send there
                  and we will respond shortly. You can also reach us directly on{' '}
                  <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>.
                </p>
              ) : null}

              <button type="submit" className="btn btn-terracotta btn-block">
                Submit Enquiry
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
