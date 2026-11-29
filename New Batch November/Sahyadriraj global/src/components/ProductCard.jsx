import { ArrowUpRight } from 'lucide-react'

function ProductCard({ product, onExplore }) {
  return (
    <article className="product-card" data-reveal>
      <div className="product-image-wrap">
        <img src={product.image} alt={product.alt} loading="lazy" width="1200" height="800" />
      </div>
      <div className="product-body">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <ul className="product-items">
          {product.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <button type="button" className="product-link" onClick={() => onExplore(product.title)}>
          Explore Products <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

export default ProductCard
