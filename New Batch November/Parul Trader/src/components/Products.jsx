import { products } from '../data/products';
import ProductCard from './ProductCard';
import './Products.css';

function Products({ onEnquire }) {
  return (
    <section className="products section" id="products" aria-labelledby="products-heading">
      <div className="container">
        <div className="products-header reveal">
          <div className="products-header-text">
            <p className="section-label">
              <span>Our Products</span>
            </p>
            <h2 className="section-heading" id="products-heading">
              Explore Our
              <span className="heading-accent"> Pulses &amp; Cereals</span> Collection
            </h2>
            <p className="section-intro products-intro">
              A quality-focused range of pulses and cereals supplied to retail outlets with consistency,
              care and reasonable rates.
            </p>
          </div>
          <div className="products-header-aside" aria-hidden="true">
            <span className="products-header-note">Quality &bull; Trust &bull; Experience</span>
          </div>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onEnquire={onEnquire} />
          ))}
        </div>

        <p className="products-footnote reveal">
          Looking for a specific pulse or cereal requirement?{' '}
          <button type="button" className="products-footnote-link" onClick={() => onEnquire('Other Pulses & Cereals')}>
            Send us an enquiry
          </button>.
        </p>
      </div>
    </section>
  );
}

export default Products;
