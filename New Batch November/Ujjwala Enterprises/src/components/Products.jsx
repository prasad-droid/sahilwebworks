import ProductCard from './ProductCard.jsx'
import { PRODUCTS } from '../data/site.js'
import '../styles/products.css'

export default function Products({ onEnquire }) {
  return (
    <section className="products section" id="products" aria-labelledby="products-heading">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">What We Supply</p>
          <h2 id="products-heading">Our Products</h2>
          <p className="section-head__sub">
            Quality Agricultural Products. Reliable Global Supply.
          </p>
        </header>

        <div className="products__grid">
          {PRODUCTS.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              onEnquire={onEnquire}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
