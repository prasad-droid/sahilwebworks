function ProductCard({ product, onEnquire }) {
  return (
    <article className="product-card reveal">
      <div className="product-card-image-wrap">
        <img
          src={product.image}
          alt={product.alt}
          className="product-card-image"
          loading="lazy"
          decoding="async"
        />
        <div className="product-card-image-overlay" aria-hidden="true"></div>
      </div>
      <div className="product-card-body">
        <p className="product-card-label">Pulses &amp; Cereals</p>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-desc">{product.description}</p>
        <button
          type="button"
          className="product-card-btn"
          onClick={() => onEnquire(product.name)}
          aria-label={`Enquire about ${product.name}`}
        >
          <span>Enquire Now</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
