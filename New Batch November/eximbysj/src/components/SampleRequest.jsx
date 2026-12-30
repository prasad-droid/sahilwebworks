/* ========================================
   Sample Request Component
   ======================================== */

import { useState } from 'react';
import { Mail, Phone, HelpCircle } from 'lucide-react';
import { publishedProducts } from '../data/products';

const SampleRequest = () => {
  const [formData, setFormData] = useState({
    buyerName: '',
    companyName: '',
    email: '',
    country: '',
    product: '',
    sampleDetails: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    const subject = `Product Sample Request - ${formData.buyerName}`;
    const body = `Sample Request\n\nBuyer Name: ${formData.buyerName}\nCompany: ${formData.companyName}\nEmail: ${formData.email}\nCountry: ${formData.country}\nProduct: ${formData.product}\n\nSample Details:\n${formData.sampleDetails}\n\nMessage:\n${formData.message}`;

    const mailtoLink = `mailto:eximbysj@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setSubmitting(false);
      setMessage({ type: 'success', text: 'Sample request prepared. Your email client will open to send the request.' });
    }, 800);
  };

  return (
    <section id="samples" className="sample-request section-padding" aria-labelledby="sample-heading">
      <div className="container">
        <div className="sample-request-content">
          <h2 id="sample-heading">Want to Check Product Quality Before Ordering?</h2>
          <p>
            International buyers can contact us to discuss product samples and requirements
            before proceeding with bulk orders.
          </p>

          <div className="sample-form-wrapper">
            <h3>Request a Product Sample</h3>
            {message && (
              <div className={`form-message ${message.type}`} role="alert" aria-live="polite">
                {message.text}
              </div>
            )}
            <form onSubmit={handleSubmit} noValidate>
              <div className="sample-form">
                <div className="sample-form-group">
                  <label htmlFor="buyerName">Buyer Name *</label>
                  <input type="text" id="buyerName" name="buyerName" value={formData.buyerName} onChange={handleChange} required />
                </div>
                <div className="sample-form-group">
                  <label htmlFor="companyName">Company Name</label>
                  <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} />
                </div>
                <div className="sample-form-group">
                  <label htmlFor="email">Email *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="sample-form-group">
                  <label htmlFor="country">Country *</label>
                  <input type="text" id="country" name="country" value={formData.country} onChange={handleChange} required />
                </div>
                <div className="sample-form-group full-width">
                  <label htmlFor="product">Product *</label>
                  <select id="product" name="product" value={formData.product} onChange={handleChange} required>
                    <option value="">Select a product</option>
                    {publishedProducts.map((p) => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div className="sample-form-group full-width">
                  <label htmlFor="sampleDetails">Required Sample Details</label>
                  <textarea id="sampleDetails" name="sampleDetails" value={formData.sampleDetails} onChange={handleChange} placeholder="Quantity, grade, packaging, etc." />
                </div>
                <div className="sample-form-group full-width">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Request a Product Sample'}
              </button>
            </form>

            <div className="sample-disclaimer">
              <HelpCircle size={16} /> Sample availability, shipping terms, and costs will be
              confirmed upon request. We do not promise free samples or specific delivery terms.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SampleRequest;