/* ========================================
   Product Card Component
   ======================================== */

import { Eye, ShoppingCart, Mail } from 'lucide-react';

const ProductCard = ({ product, onViewDetails, onRequestQuote }) => {
  const brandName = product.brand ? product.brand : product.name;
  const isCocvanta = product.brand === 'COCVANTA';

  return (
    <article className="product-card" data-category={product.category.toLowerCase()}>
      <div className="product-card-image">
        <img
          src={product.images.main}
          alt={`${product.name} product image`}
          loading="lazy"
          decoding="async"
        />
        {isCocvanta && (
          <span className="product-card-badge">COCVANTA Brand</span>
        )}
      </div>
      <div className="product-card-content">
        {isCocvanta && (
          <span className="product-card-brand">COCVANTA</span>
        )}
        <h3>{product.name}</h3>
        <p>{product.shortDescription}</p>
        <div className="product-card-meta">
          <span className="product-card-category">{product.category}</span>
        </div>
        <div className="product-card-actions">
          <button
            className="btn view-details-btn"
            onClick={() => onViewDetails(product)}
            aria-label={`View details for ${product.name}`}
          >
            <Eye size={16} /> View Details
          </button>
          <button
            className="btn request-quote-btn"
            onClick={() => onRequestQuote(product)}
            aria-label={`Request quote for ${product.name}`}
          >
            <ShoppingCart size={16} /> Request Quote
          </button>
        </div>
      </div>
      <div className="product-whatsapp" aria-label="WhatsApp inquiry">
        <Mail size={16} fill="currentColor" />
        <a
          href={`https://wa.me/917821059742?text=${encodeURIComponent(`Hello EXIMBYSJ, I am interested in ${product.name}. Please share product details and pricing.`)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp Inquiry
        </a>
      </div>
    </article>
  );
};

export default ProductCard;