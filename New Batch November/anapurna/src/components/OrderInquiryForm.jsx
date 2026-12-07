import { useState } from 'react';
import { MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { business } from '../data/translations.js';
import { productOptions } from '../data/products.js';
import './OrderInquiryForm.css';

const EMPTY = {
  name: '',
  mobile: '',
  email: '',
  product: '',
  quantity: '',
  delivery: '',
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_RE = /^[6-9]\d{9}$/;

/**
 * Inquiry form that validates input and hands the composed enquiry to
 * WhatsApp (real submission via wa.me — no fake order confirmation).
 */
export default function OrderInquiryForm() {
  const { t, pick, lang } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'ready' | null
  const [lastUrl, setLastUrl] = useState('');

  const setField = (field) => (e) => {
    const { value } = e.target;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
    if (status) setStatus(null);
  };

  const validate = () => {
    const err = {};
    if (!values.name.trim()) err.name = t.contact.errName;

    const digits = values.mobile.replace(/\D/g, '');
    if (!MOBILE_RE.test(digits)) err.mobile = t.contact.errMobile;

    if (values.email.trim() && !EMAIL_RE.test(values.email.trim())) {
      err.email = t.contact.errEmail;
    }
    if (!values.product) err.product = t.contact.errProduct;
    if (!values.quantity.trim()) err.quantity = t.contact.errQuantity;
    if (!values.delivery.trim()) err.delivery = t.contact.errDelivery;

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const buildMessage = () => {
    const productLabel =
      values.product === 'multiple'
        ? t.contact.multipleProducts
        : pick(productOptions.find((o) => o.value === values.product)?.label ?? { mr: '', en: '' });

    const lines =
      lang === 'mr'
        ? [
            'नमस्कार, मला अन्नपूर्णा होममेड प्रिमिक्सच्या उत्पादनांविषयी ऑर्डर / चौकशी आहे.',
            '',
            `नाव: ${values.name}`,
            `मोबाईल: ${values.mobile}`,
            values.email ? `ईमेल: ${values.email}` : null,
            `उत्पादन: ${productLabel}`,
            `प्रमाण: ${values.quantity}`,
            `वितरण क्षेत्र / पत्ता: ${values.delivery}`,
            values.message ? `अतिरिक्त संदेश: ${values.message}` : null,
          ]
        : [
            'Hello, I would like to place an order / inquiry with Annapurna Homemade Premix.',
            '',
            `Name: ${values.name}`,
            `Mobile: ${values.mobile}`,
            values.email ? `Email: ${values.email}` : null,
            `Product: ${productLabel}`,
            `Quantity: ${values.quantity}`,
            `Delivery area / address: ${values.delivery}`,
            values.message ? `Additional message: ${values.message}` : null,
          ];

    return lines.filter(Boolean).join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    const url = `${business.whatsappUrl}?text=${encodeURIComponent(buildMessage())}`;
    setLastUrl(url);
    // Real hand-off to WhatsApp — opens in a new tab.
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus('ready');
  };

  return (
    <form className="order-form" onSubmit={handleSubmit} noValidate>
      <div className="order-form__head">
        <h3 className="order-form__title">{t.contact.formTitle}</h3>
        <p className="order-form__subtitle">{t.contact.formSubtitle}</p>
      </div>

      <div className="order-form__grid">
        <div className={`field${errors.name ? ' field--error' : ''}`}>
          <label htmlFor="of-name">
            {t.contact.fullName} <span className="field__req">{t.contact.required}</span>
          </label>
          <input
            id="of-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={setField('name')}
            placeholder={lang === 'mr' ? 'तुमचे पूर्ण नाव' : 'Your full name'}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'of-name-err' : undefined}
          />
          {errors.name && (
            <span className="field__error" id="of-name-err" role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.name}
            </span>
          )}
        </div>

        <div className={`field${errors.mobile ? ' field--error' : ''}`}>
          <label htmlFor="of-mobile">
            {t.contact.mobile} <span className="field__req">{t.contact.required}</span>
          </label>
          <input
            id="of-mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={14}
            value={values.mobile}
            onChange={setField('mobile')}
            placeholder="98765 43210"
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'of-mobile-err' : undefined}
          />
          {errors.mobile && (
            <span className="field__error" id="of-mobile-err" role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.mobile}
            </span>
          )}
        </div>

        <div className={`field${errors.email ? ' field--error' : ''}`}>
          <label htmlFor="of-email">{t.contact.emailField}</label>
          <input
            id="of-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={setField('email')}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'of-email-err' : undefined}
          />
          {errors.email && (
            <span className="field__error" id="of-email-err" role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.email}
            </span>
          )}
        </div>

        <div className={`field${errors.product ? ' field--error' : ''}`}>
          <label htmlFor="of-product">
            {t.contact.product} <span className="field__req">{t.contact.required}</span>
          </label>
          <select
            id="of-product"
            name="product"
            value={values.product}
            onChange={setField('product')}
            aria-invalid={Boolean(errors.product)}
            aria-describedby={errors.product ? 'of-product-err' : undefined}
          >
            <option value="">{t.contact.selectPlaceholder}</option>
            {productOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {pick(opt.label)}
              </option>
            ))}
          </select>
          {errors.product && (
            <span className="field__error" id="of-product-err" role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.product}
            </span>
          )}
        </div>

        <div className={`field${errors.quantity ? ' field--error' : ''}`}>
          <label htmlFor="of-quantity">
            {t.contact.quantity} <span className="field__req">{t.contact.required}</span>
          </label>
          <input
            id="of-quantity"
            name="quantity"
            type="text"
            inputMode="numeric"
            value={values.quantity}
            onChange={setField('quantity')}
            placeholder={t.contact.quantityPlaceholder}
            aria-invalid={Boolean(errors.quantity)}
            aria-describedby={errors.quantity ? 'of-quantity-err' : undefined}
          />
          {errors.quantity && (
            <span className="field__error" id="of-quantity-err" role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.quantity}
            </span>
          )}
        </div>

        <div className={`field${errors.delivery ? ' field--error' : ''}`}>
          <label htmlFor="of-delivery">
            {t.contact.delivery} <span className="field__req">{t.contact.required}</span>
          </label>
          <input
            id="of-delivery"
            name="delivery"
            type="text"
            autoComplete="street-address"
            value={values.delivery}
            onChange={setField('delivery')}
            placeholder={t.contact.deliveryPlaceholder}
            aria-invalid={Boolean(errors.delivery)}
            aria-describedby={errors.delivery ? 'of-delivery-err' : undefined}
          />
          {errors.delivery && (
            <span className="field__error" id="of-delivery-err" role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.delivery}
            </span>
          )}
        </div>

        <div className="field field--full">
          <label htmlFor="of-message">{t.contact.message}</label>
          <textarea
            id="of-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={setField('message')}
            placeholder={t.contact.messagePlaceholder}
          />
        </div>
      </div>

      <button type="submit" className="btn btn--whatsapp btn--lg order-form__submit">
        <MessageCircle size={19} aria-hidden="true" />
        {t.contact.submit}
      </button>

      {status === 'ready' && (
        <div className="order-form__status order-form__status--ready" role="status">
          <CheckCircle2 size={20} aria-hidden="true" />
          <div>
            <strong>{t.contact.successTitle}</strong>
            <p>{t.contact.successText}</p>
            <a href={lastUrl} target="_blank" rel="noopener noreferrer" className="order-form__retry">
              {t.contact.openAgain}
            </a>
          </div>
        </div>
      )}

      <p className="order-form__note">{t.contact.note}</p>
    </form>
  );
}
