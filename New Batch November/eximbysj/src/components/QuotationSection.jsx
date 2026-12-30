/* ========================================
   Quotation Section Component
   ======================================== */

import { useState } from 'react';
import { Send, Mail, Phone, MapPin, Package } from 'lucide-react';
import { publishedProducts } from '../data/products';


const QuotationSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    whatsapp: '',
    country: '',
    productSelection: [],
    quantity: '',
    unit: '',
    grade: '',
    packaging: '',
    destinationCountry: '',
    destinationPort: '',
    targetPrice: '',
    additionalRequirements: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const toggleProduct = (productId) => {
    setFormData((prev) => {
      const selected = [...prev.productSelection];
      const idx = selected.indexOf(productId);
      if (idx >= 0) selected.splice(idx, 1);
      else selected.push(productId);
      return { ...prev, productSelection: selected };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    const subject = `Quotation Request - ${formData.fullName}`;
    const body = `New Quotation Request\n\nBuyer Details:\nName: ${formData.fullName}\nCompany: ${formData.companyName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nWhatsApp: ${formData.whatsapp}\nCountry: ${formData.country}\n\nProduct Selection: ${formData.productSelection.join(', ') || 'Not specified'}\nRequired Quantity: ${formData.quantity} ${formData.unit}\nGrade: ${formData.grade}\nPackaging: ${formData.packaging}\nDestination Country: ${formData.destinationCountry}\nDestination Port: ${formData.destinationPort}\nTarget Price: ${formData.targetPrice || 'Not specified'}\n\nAdditional Requirements:\n${formData.additionalRequirements}`;

    const mailtoLink = `mailto:eximbysj@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setSubmitting(false);
      setMessage({ type: 'success', text: 'Quotation request prepared. Your email client will open to send the request.' });
    }, 800);
  };

  return (
    <section id="quotation" className="quotation section-padding" aria-labelledby="quotation-heading">
      <div className="container">
        <div className="quotation-grid">
          <div className="quotation-info">
            <h2 id="quotation-heading">Request a Product Quotation</h2>
            <p>
              Buyers can request quotations for one or multiple products. Share your requirements
              and we will respond with competitive pricing and details.
            </p>

            <div className="quotation-features">
              <div className="quotation-feature">
                <div className="quotation-feature-icon"><Package size={20} /></div>
                <div className="quotation-feature-text">
                  <h4>Multi-Product Selection</h4>
                  <p>Request quotations for multiple products in a single enquiry.</p>
                </div>
              </div>
              <div className="quotation-feature">
                <div className="quotation-feature-icon"><MapPin size={20} /></div>
                <div className="quotation-feature-text">
                  <h4>Bulk Pricing</h4>
                  <p>Specify quantity and destination for bulk order pricing.</p>
                </div>
              </div>
              <div className="quotation-feature">
                <div className="quotation-feature-icon"><Phone size={20} /></div>
                <div className="quotation-feature-text">
                  <h4>Product Samples</h4>
                  <p>Request product samples before placing bulk orders.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="quotation-form-wrapper">
            <h3>Quotation Request Form</h3>
            {message && (
              <div className={`form-message ${message.type}`} role="alert" aria-live="polite">
                {message.text}
              </div>
            )}
            <form onSubmit={handleSubmit} noValidate>
              <div className="quotation-form">
                <div className="quotation-form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="companyName">Company Name</label>
                  <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="email">Business Email *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="whatsapp">WhatsApp Number</label>
                  <input type="tel" id="whatsapp" name="whatsapp" value={formData.whatsapp} onChange={handleChange} />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="country">Country *</label>
                  <input type="text" id="country" name="country" value={formData.country} onChange={handleChange} required />
                </div>

                <div className="quotation-form-group full-width">
                  <label>Product Selection</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                    {publishedProducts.map((product) => (
                      <label key={product.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          name="productSelection"
                          value={product.id}
                          checked={formData.productSelection.includes(product.id)}
                          onChange={(e) => toggleProduct(product.id)}
                        />
                        {product.name}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="quotation-form-group">
                  <label htmlFor="quantity">Required Quantity</label>
                  <input type="text" id="quantity" name="quantity" value={formData.quantity} onChange={handleChange} />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="unit">Unit of Measurement</label>
                  <input type="text" id="unit" name="unit" value={formData.unit} onChange={handleChange} placeholder="e.g. kg, tons, pieces" />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="grade">Required Product Grade</label>
                  <input type="text" id="grade" name="grade" value={formData.grade} onChange={handleChange} />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="packaging">Packaging Preference</label>
                  <input type="text" id="packaging" name="packaging" value={formData.packaging} onChange={handleChange} />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="destinationCountry">Destination Country</label>
                  <input type="text" id="destinationCountry" name="destinationCountry" value={formData.destinationCountry} onChange={handleChange} />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="destinationPort">Destination Port</label>
                  <input type="text" id="destinationPort" name="destinationPort" value={formData.destinationPort} onChange={handleChange} />
                </div>
                <div className="quotation-form-group">
                  <label htmlFor="targetPrice">Target Price (optional)</label>
                  <input type="text" id="targetPrice" name="targetPrice" value={formData.targetPrice} onChange={handleChange} placeholder="e.g. USD per kg" />
                </div>
                <div className="quotation-form-group full-width">
                  <label htmlFor="additionalRequirements">Additional Requirements</label>
                  <textarea id="additionalRequirements" name="additionalRequirements" value={formData.additionalRequirements} onChange={handleChange} />
                </div>

                <div className="quotation-checkbox-group">
                  <input type="checkbox" id="samples" name="samples" checked={formData.samples} onChange={handleChange} />
                  <label htmlFor="samples">I would like to request product samples</label>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary quotation-submit"
                  disabled={submitting}
                >
                  {submitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <Send size={18} /> Submit Quotation Request
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="quotation-whatsapp">
              <p>Prefer to chat directly?</p>
              <a
                href={`https://wa.me/917821059742?text=${encodeURIComponent('Hello EXIMBYSJ, I would like to request a quotation for your products.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-sm"
              >
                <Send size={18} fill="currentColor" /> WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuotationSection;