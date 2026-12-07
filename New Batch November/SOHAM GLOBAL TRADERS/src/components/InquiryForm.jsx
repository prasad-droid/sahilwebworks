import { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { waLink } from '../data/site';

const INITIAL_FORM = {
  name: '',
  email: '',
  country: '',
  product: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function InquiryForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (!form.country) nextErrors.country = 'Please select your country.';
    if (form.message.trim().length < 10) nextErrors.message = 'Please tell us a little more (10+ characters).';
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const productLine = form.product
      ? `Product of interest: ${form.product}. `
      : '';

    const whatsappMessage =
      `Hello Soham Global Traders, I would like to enquire about your cotton handbags and shopping bags. ` +
      `Name: ${form.name.trim()}. Country: ${form.country}. ${productLine}` +
      `Message: ${form.message.trim()}. ` +
      `Please share your product catalogue and details about customization and bulk orders.`;

    window.open(waLink(whatsappMessage), '_blank', 'noopener,noreferrer');

    setForm(INITIAL_FORM);
  };

  return (
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="inquiry-name">Full Name *</label>
        <input
          id="inquiry-name"
          className="form-input"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={updateField('name')}
          placeholder="Your full name"
        />
        {errors.name ? <p className="form-error">{errors.name}</p> : null}
      </div>

      <div className="form-field">
        <label htmlFor="inquiry-email">Email Address *</label>
        <input
          id="inquiry-email"
          className="form-input"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={updateField('email')}
          placeholder="you@company.com"
        />
        {errors.email ? <p className="form-error">{errors.email}</p> : null}
      </div>

      <div className="form-field">
        <label htmlFor="inquiry-country">Country / Region *</label>
        <select
          id="inquiry-country"
          className="form-input"
          value={form.country}
          onChange={updateField('country')}
        >
          <option value="">Select your country</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="United States">United States</option>
          <option value="Canada">Canada</option>
          <option value="Australia">Australia</option>
          <option value="Germany">Germany</option>
          <option value="France">France</option>
          <option value="Netherlands">Netherlands</option>
          <option value="United Arab Emirates">United Arab Emirates</option>
          <option value="Saudi Arabia">Saudi Arabia</option>
          <option value="Singapore">Singapore</option>
          <option value="Other">Other</option>
        </select>
        {errors.country ? <p className="form-error">{errors.country}</p> : null}
      </div>

      <div className="form-field">
        <label htmlFor="inquiry-product">Product of Interest</label>
        <select
          id="inquiry-product"
          className="form-input"
          value={form.product}
          onChange={updateField('product')}
        >
          <option value="">General enquiry / catalogue request</option>
          {PRODUCTS.map((product) => (
            <option key={product.id} value={product.name}>
              {product.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="inquiry-message">Message *</label>
        <textarea
          id="inquiry-message"
          className="form-input"
          rows={5}
          value={form.message}
          onChange={updateField('message')}
          placeholder="Tell us about your requirements, quantities and timeline."
        />
        {errors.message ? <p className="form-error">{errors.message}</p> : null}
      </div>

      <button type="submit" className="btn btn--primary inquiry-form__submit">
        Send Enquiry on WhatsApp
      </button>
      <p className="inquiry-form__note">
        No account needed — submitting opens a WhatsApp chat with our team so we can follow up
        directly.
      </p>
    </form>
  );
}
