import Reveal from './Reveal';
import ProductCard from './ProductCard';
import PRODUCTS from '../data/products';
import '../styles/products.css';

export default function Products() {
  return (
    <section id="products" className="products section" aria-label="Our products">
      <div className="container">
        <Reveal className="section-heading">
          <span className="section__eyebrow">Our Products</span>
          <h2 className="section__title">Discover Our Natural Goodness</h2>
          <p className="section__subtitle">
            Explore our carefully presented range of natural food products, created for
            customers who value quality and authentic taste.
          </p>
        </Reveal>

        <div className="products__grid">
          {PRODUCTS.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.15} className="product-reveal">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
