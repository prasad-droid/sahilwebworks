import { useState } from 'react';

const PRODUCT_OPTIONS = ['Desi Cow Ghee', 'Organic Honey', 'Both Products', 'Other'];

const ENQUIRY_TYPES = [
  'Product Enquiry',
  'Bulk Order',
  'Wholesale / Distribution',
  'International Business Enquiry',
  'General Enquiry',
];

const WHATSAPP_NUMBER = '919307047921';

export default function EnquiryForm() {
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    productInterestedIn: '',
    enquiryType: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear error as the user corrects the field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.phone.trim()) {
      nextErrors.phone = 'Please enter your mobile number.';
    } else if (!/^(\+91)?[6-9]\d{9}$/.test(values.phone.trim())) {
      nextErrors.phone = 'Please enter a valid mobile number (10 digits starting with 6-9).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(false);

    if (!validate()) {
      return;
    }

    const whatsappMessage = `Hello Mohini Enterprises, I am interested in your ${
      values.productInterestedIn || 'products'
    }. Please share the product details, pricing, and availability.`;

    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    // WhatsApp enquiry fallback (no backend configured yet)
    if (typeof window !== 'undefined') {
      window.open(whatsappHref, '_blank');
    }

    setSubmitted(true);
  };

  const inputClass = (field) =>
    `field-input${errors[field] ? ' field--error' : ''}`;
  return (
    <div className="enquiry-form-card">
      <h3>Send Us an Enquiry</h3>
      <p>
        Fill in the details below and we will get back to you. Prefer instant chat? Use the
        WhatsApp button and our team will share product details, pricing, and availability.
      </p>

      {submitted ? (
        <div className="enquiry-success" role="status">
          <h3>Thank You!</h3>
          <p>
            Your enquiry has been received. Our team will connect with you shortly. You can also
            continue the conversation on WhatsApp.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Hello Mohini Enterprises, I am interested in your ${
                values.productInterestedIn || 'products'
              }. Please share the product details, pricing, and availability.`
            )}`}
            className="btn btn--whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            Continue on WhatsApp
          </a>
        </div>
      ) : (
        <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="fullName">
              Full Name <span className="required">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              className={inputClass('fullName')}
              value={values.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              autoComplete="name"
            />
            {errors.fullName ? <span className="error-text">{errors.fullName}</span> : null}
          </div>

          <div className="field">
            <label htmlFor="email">
              Email Address <span className="required">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={inputClass('email')}
              value={values.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
            />
            {errors.email ? <span className="error-text">{errors.email}</span> : null}
          </div>

          <div className="field">
            <label htmlFor="phone">
              Phone Number <span className="required">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className={inputClass('phone')}
              value={values.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              autoComplete="tel"
            />
            {errors.phone ? <span className="error-text">{errors.phone}</span> : null}
          </div>

          <div className="field">
            <label htmlFor="country">Country</label>
            <input
              id="country"
              name="country"
              type="text"
              value={values.country}
              onChange={handleChange}
              placeholder="Your country"
              autoComplete="country-name"
            />
          </div>

          <div className="field">
            <label htmlFor="productInterestedIn">Product Interested In</label>
            <select
              id="productInterestedIn"
              name="productInterestedIn"
              value={values.productInterestedIn}
              onChange={handleChange}
            >
              <option value="">Select a product</option>
              {PRODUCT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="enquiryType">Enquiry Type</label>
            <select
              id="enquiryType"
              name="enquiryType"
              value={values.enquiryType}
              onChange={handleChange}
            >
              <option value="">Select enquiry type</option>
              {ENQUIRY_TYPES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="field field--full">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={values.message}
              onChange={handleChange}
              placeholder="Tell us about your enquiry (optional)"
            />
          </div>

          <div className="enquiry-form__actions">
            <button type="submit" className="btn btn--primary">
              Submit Enquiry
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
