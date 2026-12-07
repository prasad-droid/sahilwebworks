import { MessageCircle, Eye } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { business } from '../data/translations.js';
// Card styles live in ProductShowcase.css (shared grid + card block).

export function buildWhatsAppUrl(message) {
  return `${business.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export default function ProductCard({ product, index, visible, onViewDetails }) {
  const { t, pick, lang } = useLanguage();

  const orderMessage = t.products.whatsappOrder.replace('{name}', pick(product.name));

  return (
    <article
      className={`product-card reveal${visible ? ' is-visible' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 90 + Math.floor(index / 3) * 60}ms` }}
    >
      <div className="product-card__media">
        <img
          src={product.image}
          alt={pick(product.alt)}
          width="900"
          height="675"
          loading="lazy"
          decoding="async"
        />
        <span className="product-card__category" lang={lang}>
          {pick(product.category)}
        </span>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title" lang={lang}>
          {pick(product.name)}
        </h3>
        <p className="product-card__desc">{pick(product.description)}</p>

        <div className="product-card__actions">
          <button type="button" className="btn btn--outline btn--block" onClick={onViewDetails}>
            <Eye size={17} aria-hidden="true" />
            {t.products.viewDetails}
          </button>
          <a
            className="btn btn--whatsapp btn--block"
            href={buildWhatsAppUrl(orderMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" />
            {t.products.orderWhatsapp}
          </a>
        </div>
      </div>
    </article>
  );
}
