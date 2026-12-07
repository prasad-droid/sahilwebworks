import { useEffect, useRef } from 'react';
import { X, MessageCircle, Package, ClipboardList, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { buildWhatsAppUrl } from './ProductCard.jsx';
import './ProductDetailsModal.css';

/**
 * Accessible modal with product details, preparation + packaging
 * placeholders (no invented data) and a WhatsApp order button.
 */
export default function ProductDetailsModal({ product, onClose }) {
  const { t, pick, lang } = useLanguage();
  const closeRef = useRef(null);
  const wasOpen = useRef(false);

  const open = Boolean(product);

  // Lock body scroll + wire up keyboard handling while open.
  useEffect(() => {
    if (!open) return undefined;

    wasOpen.current = true;
    document.body.classList.add('modal-open');
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const orderMessage = t.products.whatsappOrder.replace('{name}', pick(product.name));

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal__backdrop" aria-hidden="true" />

      <div className="modal__panel">
        <button
          type="button"
          className="modal__close"
          onClick={onClose}
          ref={closeRef}
          aria-label={t.products.close}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="modal__media">
          <img
            src={product.image}
            alt={pick(product.alt)}
            width="900"
            height="675"
            decoding="async"
          />
          <span className="modal__category" lang={lang}>
            {pick(product.category)}
          </span>
        </div>

        <div className="modal__body">
          <h3 id="modal-title" className="modal__title" lang={lang}>
            {pick(product.name)}
          </h3>
          <p className="modal__desc">{pick(product.description)}</p>

          <div className="modal__info">
            <div className="modal__info-block">
              <h4 className="modal__info-title">
                <ClipboardList size={17} aria-hidden="true" />
                {t.products.modalPrepTitle}
              </h4>
              <p className="modal__info-text">{t.products.modalPrepText}</p>
            </div>

            <div className="modal__info-block">
              <h4 className="modal__info-title">
                <Package size={17} aria-hidden="true" />
                {t.products.modalPackTitle}
              </h4>
              <p className="modal__info-text">{t.products.modalPackText}</p>
            </div>
          </div>

          <p className="modal__note">
            <Info size={15} aria-hidden="true" />
            {t.products.modalNote}
          </p>

          <div className="modal__actions">
            <a
              className="btn btn--whatsapp btn--lg"
              href={buildWhatsAppUrl(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {t.products.orderWhatsapp}
            </a>
            <button type="button" className="btn btn--ghost btn--lg" onClick={onClose}>
              {t.products.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
