/* ========================================
   Supplier Registration Component
   ======================================== */

import { useState } from 'react';
import { Truck, Mail, Phone, Upload } from 'lucide-react';

const SupplierRegistration = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    whatsapp: '',
    address: '',
    productCategory: '',
    productName: '',
    productDescription: '',
    availableQuantity: '',
    productSpecifications: '',
    additionalInfo: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    // Store file references for future backend integration
    console.log('Product images selected:', files.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    const subject = `Supplier Registration - ${formData.fullName}`;
    const body = `Supplier Registration\n\nFull Name: ${formData.fullName}\nBusiness: ${formData.businessName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nWhatsApp: ${formData.whatsapp}\nAddress: ${formData.address}\n\nProduct Category: ${formData.productCategory}\nProduct Name: ${formData.productName}\nAvailable Quantity: ${formData.availableQuantity}\n\nProduct Description:\n${formData.productDescription}\n\nProduct Specifications:\n${formData.productSpecifications}\n\nAdditional Information:\n${formData.additionalInfo}`;

    const mailtoLink = `mailto:eximbysj@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setSubmitting(false);
      setMessage({ type: 'success', text: 'Supplier application prepared. Your email client will open to submit the application.' });
    }, 800);
  };

  return (
    <section id="supplier" className="supplier section-padding" aria-labelledby="supplier-heading">
      <div className="container">
        <div className="supplier-grid">
          <div className="supplier-info">
            <h2 id="supplier-heading">Become a Supplier Partner</h2>
            <p>
              Are you an Indian manufacturer, farmer, producer, or supplier? Connect with EXIMBYSJ
              and explore potential business opportunities in domestic and international markets.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Truck size={20} />
                <span>Bulk product supply opportunities</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={20} />
                <span>Direct buyer connections</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={20} />
                <span>International trade exposure</span>
              </div>
            </div>
          </div>

          <div className="supplier-form-wrapper">
            <h3>Register as a Supplier</h3>
            {message && (
              <div className={`form-message ${message.type}`} role="alert" aria-live="polite">
                {message.text}
              </div>
            )}
            <form onSubmit={handleSubmit} noValidate>
              <div className="supplier-form">
                <div className="supplier-form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required />
                </div>
                <div className="supplier-form-group">
                  <label htmlFor="businessName">Company / Business Name *</label>
                  <input type="text" id="businessName" name="businessName" value={formData.businessName} onChange={handleChange} required />
                </div>
                <div className="supplier-form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="supplier-form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
                </div>
                <div className="supplier-form-group">
                  <label htmlFor="whatsapp">WhatsApp Number</label>
                  <input type="tel" id="whatsapp" name="whatsapp" value={formData.whatsapp} onChange={handleChange} />
                </div>
                <div className="supplier-form-group full-width">
                  <label htmlFor="address">Business Address</label>
                  <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} />
                </div>
                <div className="supplier-form-group">
                  <label htmlFor="productCategory">Product Category</label>
                  <select id="productCategory" name="productCategory" value={formData.productCategory} onChange={handleChange}>
                    <option value="">Select category</option>
                    <option value="Agricultural Products">Agricultural Products</option>
                    <option value="Food Products">Food Products</option>
                    <option value="Textile Products">Textile Products</option>
                    <option value="Industrial and Biomass Products">Industrial and Biomass Products</option>
                  </select>
                </div>
                <div className="supplier-form-group">
                  <label htmlFor="productName">Product Name</label>
                  <input type="text" id="productName" name="productName" value={formData.productName} onChange={handleChange} />
                </div>
                <div className="supplier-form-group full-width">
                  <label htmlFor="productDescription">Product Description</label>
                  <textarea id="productDescription" name="productDescription" value={formData.productDescription} onChange={handleChange} />
                </div>
                <div className="supplier-form-group">
                  <label htmlFor="availableQuantity">Available Quantity</label>
                  <input type="text" id="availableQuantity" name="availableQuantity" value={formData.availableQuantity} onChange={handleChange} />
                </div>
                <div className="supplier-form-group full-width">
                  <label htmlFor="productSpecifications">Product Specifications</label>
                  <textarea id="productSpecifications" name="productSpecifications" value={formData.productSpecifications} onChange={handleChange} />
                </div>
                <div className="supplier-form-group file-upload-group">
                  <label htmlFor="productImages" className="file-upload-label">
                    <Upload size={24} strokeWidth={2} />
                    <span className="file-upload-text">Upload Product Images</span>
                    <span className="file-upload-hint">JPEG, PNG, WebP (max 5MB each)</span>
                    <input type="file" id="productImages" name="productImages" multiple accept="image/*" onChange={handleFileChange} />
                  </label>
                </div>
                <div className="supplier-form-group full-width">
                  <label htmlFor="additionalInfo">Additional Information</label>
                  <textarea id="additionalInfo" name="additionalInfo" value={formData.additionalInfo} onChange={handleChange} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary supplier-submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Register as a Supplier'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupplierRegistration;