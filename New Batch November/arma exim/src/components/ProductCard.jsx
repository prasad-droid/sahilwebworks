import { ArrowUpRight } from 'lucide-react';
import '../styles/modal.css';

export default function ProductCard({ product, onOpen }) {
  const openWithKeyboard = (e) => {
    if (e.target.closest('button')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <article
      className="product-card"
      onClick={onOpen}
      onKeyDown={openWithKeyboard}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`View details for ${product.name}`}
    >
      <div className="product-card__media">
        <img src={product.image} alt={product.alt} loading="lazy" decoding="async" width="1100" height="733" />
        <span className="product-card__hover" aria-hidden="true">
          <ArrowUpRight size={20} /> View Details
        </span>
      </div>

      <div className="product-card__body">
        <span className="product-card__category">Product Category</span>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__summary">{product.summary}</p>

        <button type="button" className="product-card__cta" onClick={onOpen}>
          Enquire Now <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
