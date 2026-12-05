import { ArrowUpRight } from 'lucide-react'
import '../styles/products.css'

export default function ProductCard({ product, onEnquire, index = 0 }) {
  return (
    <article
      className="product-card"
      data-reveal
      style={{ transitionDelay: `${index * 110}ms` }}
    >
      <div className="product-card__media">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          decoding="async"
          width="600"
          height="440"
        />
      </div>
      <div className="product-card__body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <button
          type="button"
          className="product-card__cta"
          onClick={() => onEnquire(product.name)}
          aria-label={`Enquire about ${product.name}`}
        >
          Enquire Now
          <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
