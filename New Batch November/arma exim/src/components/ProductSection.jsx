import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard.jsx';
import ProductModal from './ProductModal.jsx';
import { products } from '../data/products.js';
import '../styles/products.css';

export default function ProductSection() {
  const [selected, setSelected] = useState(null);

  const closeModal = useCallback(() => setSelected(null), []);

  /* Route a product inquiry to the contact form (pre-fills the dropdown). */
  const handleEnquire = useCallback((product) => {
    setSelected(null);
    window.dispatchEvent(new CustomEvent('arma:inquiry', { detail: product.name }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  /* Lock scroll while the modal is open. */
  useEffect(() => {
    document.body.classList.toggle('no-scroll', Boolean(selected));
    return () => document.body.classList.remove('no-scroll');
  }, [selected]);

  return (
    <section id="products" className="section section--light products" aria-labelledby="products-title">
      <div className="container">
        <header className="section-header" data-reveal>
          <span className="eyebrow">Our Products</span>
          <h2 id="products-title" className="section-title">
            Explore Our Products
          </h2>
          <p className="section-subtitle">
            Discover a Diverse Range of Products for International Markets.
          </p>
        </header>

        <ul className="products__grid">
          {products.map((product, index) => (
            <li key={product.id} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
              <ProductCard product={product} onOpen={() => setSelected(product)} />
            </li>
          ))}
        </ul>

        <div className="products__cta" data-reveal>
          <div className="products__cta-text">
            <h3>Looking for a Specific Product?</h3>
            <p>Share your requirement and we will get back to you with the relevant details.</p>
          </div>
          <a href="#contact" className="btn btn--navy">
            Send Your Requirement <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      {selected && (
        <ProductModal product={selected} onClose={closeModal} onEnquire={handleEnquire} />
      )}
    </section>
  );
}
