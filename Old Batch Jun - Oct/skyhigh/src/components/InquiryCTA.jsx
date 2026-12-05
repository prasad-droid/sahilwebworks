import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/inquiry.css';

const InquiryCTA = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    businessEmail: '',
    phone: '',
    productInterest: '',
    estimatedQuantity: '',
    destinationCountry: '',
    productSpecifications: '',
    preferredPackaging: '',
    additionalRequirements: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    // Basic validation
    if (!formData.fullName || !formData.businessEmail || !formData.phone || !formData.productInterest) {
      setStatus({ type: 'error', message: t('inquiry.requiredError') });
      setIsSubmitting(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.businessEmail)) {
      setStatus({ type: 'error', message: t('inquiry.emailError') });
      setIsSubmitting(false);
      return;
    }

    // Fallback to WhatsApp since no backend configured
    const message = `${t('inquiry.whatsappIntro')}
${t('inquiry.whatsappName')}: ${formData.fullName}
${t('inquiry.whatsappCompany')}: ${formData.companyName}
${t('inquiry.whatsappEmail')}: ${formData.businessEmail}
${t('inquiry.whatsappPhone')}: ${formData.phone}
${t('inquiry.whatsappProduct')}: ${formData.productInterest}
${t('inquiry.whatsappQuantity')}: ${formData.estimatedQuantity}
${t('inquiry.whatsappDestination')}: ${formData.destinationCountry}
${t('inquiry.whatsappSpecs')}: ${formData.productSpecifications}
${t('inquiry.whatsappPackaging')}: ${formData.preferredPackaging}
${t('inquiry.whatsappAdditional')}: ${formData.additionalRequirements}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918177974851?text=${encodedMessage}`;

    setTimeout(() => {
      setStatus({
        type: 'success',
        message: t('inquiry.successMessage')
      });
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1000);
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <section id="inquiry" className="inquiry section">
      <div className="container">
        <div className="section-header">
          <h2>{t('inquiry.sectionTitle')}</h2>
          <p>
            {t('inquiry.sectionSubtitle')}
          </p>
        </div>
        <form className="inquiry-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="fullName">{t('inquiry.fullName')}</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="companyName">{t('inquiry.companyName')}</label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="businessEmail">{t('inquiry.businessEmail')}</label>
              <input
                type="email"
                id="businessEmail"
                name="businessEmail"
                value={formData.businessEmail}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">{t('inquiry.phone')}</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="productInterest">{t('inquiry.productInterest')}</label>
              <select
                id="productInterest"
                name="productInterest"
                value={formData.productInterest}
                onChange={handleChange}
                required
              >
                <option value="">{t('inquiry.selectProduct')}</option>
                <option value="Terry Towels">{t('inquiry.terryTowels')}</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="estimatedQuantity">{t('inquiry.estimatedQuantity')}</label>
              <input
                type="text"
                id="estimatedQuantity"
                name="estimatedQuantity"
                value={formData.estimatedQuantity}
                onChange={handleChange}
                placeholder={t('inquiry.quantityPlaceholder')}
              />
            </div>
            <div className="form-group full-width">
              <label htmlFor="destinationCountry">{t('inquiry.destinationCountry')}</label>
              <input
                type="text"
                id="destinationCountry"
                name="destinationCountry"
                value={formData.destinationCountry}
                onChange={handleChange}
                placeholder={t('inquiry.destinationPlaceholder')}
              />
            </div>
            <div className="form-group full-width">
              <label htmlFor="productSpecifications">{t('inquiry.productSpecifications')}</label>
              <textarea
                id="productSpecifications"
                name="productSpecifications"
                value={formData.productSpecifications}
                onChange={handleChange}
                placeholder={t('inquiry.specificationsPlaceholder')}
              ></textarea>
            </div>
            <div className="form-group full-width">
              <label htmlFor="preferredPackaging">{t('inquiry.preferredPackaging')}</label>
              <textarea
                id="preferredPackaging"
                name="preferredPackaging"
                value={formData.preferredPackaging}
                onChange={handleChange}
                placeholder={t('inquiry.packagingPlaceholder')}
              ></textarea>
            </div>
            <div className="form-group full-width">
              <label htmlFor="additionalRequirements">{t('inquiry.additionalRequirements')}</label>
              <textarea
                id="additionalRequirements"
                name="additionalRequirements"
                value={formData.additionalRequirements}
                onChange={handleChange}
                placeholder={t('inquiry.additionalPlaceholder')}
              ></textarea>
            </div>
          </div>
          <button type="submit" className="form-submit" disabled={isSubmitting}>
            {isSubmitting ? t('inquiry.submitting') : t('inquiry.submit')}
          </button>
          {status.message && (
            <div className={`form-message ${status.type}`}>
              {status.message}
            </div>
          )}
          <p className="form-note">
            {t('inquiry.note')}
          </p>
        </form>
      </div>
    </section>
  );
};

export default InquiryCTA;
