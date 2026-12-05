import { useState, useCallback } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { COMPANY } from '../data/site';
import { WA_NUMBER_DISPLAY } from '../data/site';
import { getWhatsAppLink, enquiryTypes } from '../data/products';
import '../styles/contact.css';

const EnquiryForm = () => {
  const [form, setForm] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    type: '',
    interestedIn: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validate = useCallback(() => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!form.email.trim()) newErrors.email = 'Email address is required.';
    else if (!validateEmail(form.email)) newErrors.email = 'Please enter a valid email address.';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required.';
    else if (!/^[0-9+()\s-]{7,}$/.test(form.phone)) newErrors.phone = 'Please enter a valid phone number.';
    if (!form.country.trim()) newErrors.country = 'Country is required.';
    if (!form.type) newErrors.type = 'Please select an enquiry type.';
    if (!form.interestedIn.trim()) newErrors.interestedIn = 'Please specify the product or service.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [form]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    // Build a mailto link as a working, configuration-free fallback.
    const body =
      `New enquiry from Ridhan EXIM website%n%` +
      `Name: ${form.fullName}%n%` +
      `Company: ${form.company || 'Not provided'}%n%` +
      `Email: ${form.email}%n%` +
      `Phone: ${form.phone}%n%` +
      `Country: ${form.country || 'Not provided'}%n%` +
      `Enquiry Type: ${form.type}%n%` +
      `Interested In: ${form.interestedIn}%n%%n%` +
      `Message:${form.message || 'No message provided'}`;

    const mailtoUrl = `mailto:${COMPANY.email}?subject=New Enquiry from ${form.fullName} - Ridhan EXIM&body=${encodeURIComponent(body)}`;

    // Try mailto; on most desktop/mobile browsers this opens the user's email client.
    // Also offer WhatsApp fallback below.
    window.location.href = mailtoUrl;

    setForm({
      fullName: '', company: '', email: '', phone: '', country: '', type: '', interestedIn: '', message: '',
    });
    setStatus('success');
    setTimeout(() => setStatus(null), 4000);
  };

  return (
    <form className={`enquiry-form reveal${status ? ' submitting' : ''}`} onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label>Full Name <span className="req">*</span></label>
          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="e.g. Arjun Mehta"
            className={`input${errors.fullName ? ' error' : ''}`}
          />
          {errors.fullName && <span className="err-msg">{errors.fullName}</span>}
        </div>

        <div className="field">
          <label>Company Name</label>
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="e.g. ABC Imports Ltd."
            className="input"
          />
        </div>

        <div className="field">
          <label>Email Address <span className="req">*</span></label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={`input${errors.email ? ' error' : ''}`}
          />
          {errors.email && <span className="err-msg">{errors.email}</span>}
        </div>

        <div className="field">
          <label>Phone Number <span className="req">*</span></label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`input${errors.phone ? ' error' : ''}`}
          />
          {errors.phone && <span className="err-msg">{errors.phone}</span>}
        </div>

        <div className="field">
          <label>Country</label>
          <input
            name="country"
            value={form.country}
            onChange={handleChange}
            placeholder="e.g. United Arab Emirates"
            className="input"
          />
        </div>

        <div className="field">
          <label>Enquiry Type <span className="req">*</span></label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className={`select${errors.type ? ' error' : ''}`}
          >
            <option value="">Select enquiry type</option>
            {enquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.type && <span className="err-msg">{errors.type}</span>}
        </div>

        <div className="field full">
          <label>Product / Service Interested In <span className="req">*</span></label>
          <input
            name="interestedIn"
            value={form.interestedIn}
            onChange={handleChange}
            placeholder="e.g. Fresh Onions, Vastu Consultancy"
            className={`input${errors.interestedIn ? ' error' : ''}`}
          />
          {errors.interestedIn && <span className="err-msg">{errors.interestedIn}</span>}
        </div>

        <div className="field full">
          <label>Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="4"
            placeholder="Tell us about your requirement..."
            className="textarea input"
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <span>Sending…</span>
            </>
          ) : (
            <>
              <Send size={18} />
              Send Enquiry
            </>
          )}
        </button>
        <a
          href={getWhatsAppLink(form.interestedIn || 'business inquiry', `Hello Ridhan EXIM, I’d like to make an enquiry. Please contact me at ${form.phone || 'my number'}.`)}
          className="btn btn-outline-dark btn-lg"
          target="_blank"
          rel="noopener noreferrer"
        >
          Or Message on WhatsApp
        </a>
      </div>

      {status === 'success' && (
        <div className="form-status success">
          Thank you! Your enquiry has been prepared. Your email client should open to send it, or use WhatsApp above.
        </div>
      )}
      {status === 'error' && (
        <div className="form-status error">
          Something went wrong. Please use the WhatsApp button above to enquire directly.
        </div>
      )}
    </form>
  );
};

export default EnquiryForm;


