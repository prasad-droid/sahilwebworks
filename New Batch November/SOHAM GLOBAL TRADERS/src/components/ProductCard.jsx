import { MessageCircle } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/products';
import { waLink, productInquiryMessage } from '../data/site';

export default function ProductCard({ product, onSelect }) {
  const categoryLabel =
    PRODUCT_CATEGORIES.find((category) => category.id === product.category)?.label ??
    product.category;

  return (
    <article className="product-card" data-reveal>
      <button
        type="button"
        className="product-card__media"
        onClick={() => onSelect(product)}
        aria-label={`View details for ${product.name}`}
      >
        <img src={product.image} alt={product.alt} loading="lazy" />
        <span className="product-card__badge">{categoryLabel}</span>
      </button>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__tagline">{product.tagline}</p>
        <div className="product-card__actions">
          <button type="button" className="btn btn--outline btn--sm" onClick={() => onSelect(product)}>
            View Details
          </button>
          <a
            className="btn btn--primary btn--sm"
            href={waLink(productInquiryMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle aria-hidden="true" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </article>
  );
}
