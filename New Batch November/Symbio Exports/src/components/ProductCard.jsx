import { useState } from "react";
import { ArrowRight } from "lucide-react";
import "../styles/products.css";

const ProductCard = ({ product, onViewDetails, onBulkQuote }) => {
  const [quoteRequested, setQuoteRequested] = useState(false);

  const handleBulkQuote = (e) => {
    e.preventDefault();
    setQuoteRequested(true);
    if (onBulkQuote) {
      onBulkQuote(product);
    }
    setTimeout(() => setQuoteRequested(false), 2000);
  };

  return (
    <article className="product-card reveal">
      <div className="product-image-wrapper">
        <img
          className="product-image"
          src={product.image}
          alt={`${product.name} - premium dehydrated product`}
          loading="lazy"
          decoding="async"
        />
        <div className="product-image-overlay" />
      </div>
      <div className="product-content">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-actions">
          <button
            className="btn btn-outline"
            onClick={() => onViewDetails(product)}
          >
            View Details <ArrowRight size={16} />
          </button>
          <button
            className="btn btn-primary"
            onClick={handleBulkQuote}
            disabled={quoteRequested}
          >
            {quoteRequested ? (
              "Requested"
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: 6 }}>
                  <path d="M22 6c0-1.1-.5-2-1.5-2.7C19.6 2.6 18.3 2 17 2c-1.1 0-2 .5-2.7 1.5l-7 7c-1 1-1.5 2.2-1.5 3.5 0 .4.1.8.2 1.2v7c0 .4.1.8.2 1.2C2.6 23 3.5 24 4.5 24c1 0 2-.1 2.8-.2l7-7c.4-.5.7-1.1.8-1.7h7c.4 0 .8-.1 1.2-.2.8-.8 1.3-2 1.5-3.1.1-1.2-.2-2.5-.7-3.6M2 19c0-.1.1-.3.1-.4l7-7c.2-.2.5-.3.8-.3s.6 0 .8.3l3.5 3.5c.2.2.3.5.3.8s0 .6-.3.8l-7 7c-.1.1-.2.1-.4.1-.2 0-.4-.1-.5-.2-.1-.1-.2-.4-.2-.5v-7c0-.2 0-.5.1-.7z"/>
                </svg>
                Request Bulk Quote
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;

