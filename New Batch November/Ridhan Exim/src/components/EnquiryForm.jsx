import { useState } from 'react';
import { COMPANY } from '../data/site';
import { enquiryTypes, getWhatsAppLink } from '../data/products';
import '../styles/contact.css';

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    enquiryType: '',
    productService: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^[0-9+\s()-]{7,}$/.test(phone);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!validatePhone(formData.phone)) newErrors.phone = 'Please enter a valid phone number';
    if (!formData.country.trim()) newErrors.country = 'Country is required';
    if (!formData.enquiryType) newErrors.enquiryType = 'Please select an enquiry type';
    if (!formData.productService.trim()) newErrors.productService = 'Please specify product or service';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    const message = `*New Enquiry from Ridhan EXIM Website*\n\n*Name:* ${formData.fullName}\n*Company:* ${formData.company || 'Not provided'}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Country:* ${formData.country}\n*Enquiry Type:* ${formData.enquiryType}\n*Product/Service:* ${formData.productService}\n*Message:* ${formData.message}`;
    const whatsappUrl = getWhatsAppLink(formData.productService, message);

    // Simulate form submission delay
    setTimeout(() => {
      setStatus('success');
      setFormData({
        fullName: '', company: '', email: '', phone: '', country: '', enquiryType: '', productService: '', message: '',
      });
      setTimeout(() => setStatus(null), 5000);
    }, 1200);

    // Open WhatsApp as fallback
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1300);
  };

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="fullName">Full Name <span className="req">*</span></label>
          <input
            id="fullName"
            name="fullName"
            className={`input${errors.fullName ? ' error' : ''}`}
            placeholder="John Doe"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <span className="err-msg">{errors.fullName}</span>}
        </div>
        <div className="field">
          <label htmlFor="company">Company Name</label>
          <input
            id="company"
            name="company"
            className="input"
            placeholder="ABC Trading Ltd."
            value={formData.company}
            onChange={handleChange}
          />
        </div>
        <div className="field">
          <label htmlFor="email">Email Address <span className="req">*</span></label>
          <input
            id="email"
            name="email"
            type="email"
            className={`input${errors.email ? ' error' : ''}`}
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="err-msg">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone Number <span className="req">*</span></label>
          <input
            id="phone"
            name="phone"
            className={`input${errors.phone ? ' error' : ''}`}
            placeholder="+91 94222 12654"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="err-msg">{errors.phone}</span>}
        </div>
        <div className="field full">
          <label htmlFor="country">Country <span className="req">*</span></label>
          <input
            id="country"
            name="country"
            className="input"
            placeholder="India"
            value={formData.country}
            onChange={handleChange}
          />
          {errors.country && <span className="err-msg">{errors.country}</span>}
        </div>
        <div className="field">
          <label htmlFor="enquiryType">Enquiry Type <span className="req">*</span></label>
          <select
            id="enquiryType"
            name="enquiryType"
            className="input select"
            value={formData.enquiryType}
            onChange={handleChange}
          >
            <option value="">Select enquiry type</option>
            {enquiryTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.enquiryType && <span className="err-msg">{errors.enquiryType}</span>}
        </div>
        <div className="field full">
          <label htmlFor="productService">Product / Service Interested In <span className="req">*</span></label>
          <input
            id="productService"
            name="productService"
            className={`input${errors.productService ? ' error' : ''}`}
            placeholder="e.g. Fresh Onions, Vastu Consultancy"
            value={formData.productService}
            onChange={handleChange}
          />
          {errors.productService && <span className="err-msg">{errors.productService}</span>}
        </div>
        <div className="field full">
          <label htmlFor="message">Message <span className="req">*</span></label>
          <textarea
            id="message"
            name="message"
            className={`textarea${errors.message ? ' error' : ''}`}
            rows="4"
            placeholder="Tell us about your requirements..."
            value={formData.message}
            onChange={handleChange}
          />
          {errors.message && <span className="err-msg">{errors.message}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg">
          {status === 'sending' ? 'Sending...' : 'Send Enquiry'}
        </button>
        <a
          href={getWhatsAppLink('General Enquiry')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-dark btn-lg"
        >
          Or Message on WhatsApp
        </a>
      </div>

      {status === 'success' && (
        <div className="form-status success">
          ✓ Enquiry sent successfully! We’ll get back to you shortly.
        </div>
      )}
      {status === 'error' && (
        <div className="form-status error">
          ✗ Something went wrong. Please try again or contact us on WhatsApp.
        </div>
      )}
    </form>
  );
};

export default EnquiryForm;
