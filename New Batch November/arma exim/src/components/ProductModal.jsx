import { useEffect, useRef } from 'react';
import { X, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppLink } from '../data/products.js';
import '../styles/modal.css';

export default function ProductModal({ product, onClose, onEnquire }) {
  const closeRef = useRef(null);

  /* Escape to close + move focus into the dialog. */
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const waLink = buildWhatsAppLink(
    `Hello ARMA EXIM, I am interested in your ${product.name} product and would like to know more about your product range and business inquiry process.`
  );

  return (
    <div className="modal" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <button
          type="button"
          ref={closeRef}
          className="modal__close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={22} />
        </button>

        <div className="modal__media">
          <img src={product.image} alt={product.alt} decoding="async" />
        </div>

        <div className="modal__body">
          <span className="modal__category">Product Category</span>
          <h3 id="product-modal-title" className="modal__title">
            {product.name}
          </h3>
          <p className="modal__description">{product.description}</p>

          {product.details?.length > 0 && (
            <ul className="modal__details">
              {product.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          <p className="modal__note">
            Detailed specifications and packing information are shared on inquiry.
          </p>

          <div className="modal__actions">
            <a href={waLink} className="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> Enquire on WhatsApp
            </a>
            <button type="button" className="btn btn--navy" onClick={() => onEnquire(product)}>
              <Send size={17} aria-hidden="true" /> Send Inquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
