import { useState } from 'react'

function ProductCard({ product, onEnquire }) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <article className={`product-card ${showDetails ? 'is-expanded' : ''}`}>
      <div className="product-card__media">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="product-card__image"
          loading="lazy"
          decoding="async"
        />
        <div className="product-card__media-overlay" aria-hidden="true" />
        <span className="product-card__tag">{product.tag}</span>
      </div>

      <div className="product-card__body">
        <p className="product-card__index">{product.index}</p>
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__desc">{product.description}</p>

        <div className={`product-card__details ${showDetails ? 'is-open' : ''}`}>
          <ul className="product-card__list">
            {product.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="product-card__actions">
          <button
            type="button"
            className="product-card__link"
            onClick={() => setShowDetails((v) => !v)}
            aria-expanded={showDetails}
            aria-label={`${showDetails ? 'Hide' : 'View'} details for ${product.title}`}
          >
            {showDetails ? 'Hide Details' : 'View Details'}
            <svg
              className={`product-card__link-icon ${showDetails ? 'is-rotated' : ''}`}
              width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            type="button"
            className="btn btn--primary btn--small"
            onClick={() => onEnquire(product.title)}
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
