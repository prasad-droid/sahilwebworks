import ProductCard from './ProductCard.jsx'
import { products } from '../data/content.js'

function Products({ onExplore }) {
  return (
    <section className="section products-section" id="products" aria-labelledby="products-title">
      <div className="container">
        <div className="section-heading section-heading-center" data-reveal>
          <p className="eyebrow">What We Offer</p>
          <h2 id="products-title" className="section-title">Explore Our Product Categories</h2>
          <p className="section-subtitle">Authentic Indian Products. Global Business Opportunities.</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onExplore={onExplore} />
          ))}
        </div>

        <p className="products-note" data-reveal>
          Looking for something specific? Share your requirement and we will help source it.
        </p>
      </div>
    </section>
  )
}

export default Products
