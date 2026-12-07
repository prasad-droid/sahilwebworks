import { useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/products';
import { waLink, productInquiryMessage } from '../data/site';

export default function ProductDetailsModal({ product, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const categoryLabel =
    PRODUCT_CATEGORIES.find((category) => category.id === product.category)?.label ??
    product.category;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close product details">
          <X aria-hidden="true" />
        </button>
        <div className="modal__media">
          <img src={product.image} alt={product.alt} />
        </div>
        <div className="modal__content">
          <span className="modal__category">{categoryLabel}</span>
          <h3 className="modal__title" id="product-modal-title">
            {product.name}
          </h3>
          <p className="modal__desc">{product.description}</p>
          <h4 className="modal__subtitle">Customization options</h4>
          <ul className="modal__custom">
            {product.customization.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
          <p className="modal__specs-note">
            Detailed specifications such as fabric, GSM, dimensions, pricing and stock are shared
            directly with buyers on request, especially for bulk orders.
          </p>
          <div className="modal__actions">
            <a
              className="btn btn--primary"
              href={waLink(productInquiryMessage(product.name))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
            <button type="button" className="btn btn--outline" onClick={onClose}>
              Keep Browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
