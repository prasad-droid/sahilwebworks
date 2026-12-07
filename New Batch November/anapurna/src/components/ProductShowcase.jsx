import { useState } from 'react';
import { products } from '../data/products.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useReveal } from '../hooks/useReveal.js';
import ProductCard from './ProductCard.jsx';
import ProductDetailsModal from './ProductDetailsModal.jsx';
import './ProductShowcase.css';

export default function ProductShowcase() {
  const { t } = useLanguage();
  const [ref, visible] = useReveal();
  const [selected, setSelected] = useState(null);

  return (
    <section id="products" className="products section" aria-labelledby="products-heading">
      <div className="container">
        <header className={`products__header reveal${visible ? ' is-visible' : ''}`}>
          <p className="section-eyebrow">{t.products.sub}</p>
          <h2 id="products-heading" className="section-title">
            {t.products.heading}
          </h2>
          <span className="section-divider" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </header>

        <div className="products__grid" ref={ref}>
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              visible={visible}
              onViewDetails={() => setSelected(product)}
            />
          ))}
        </div>
      </div>

      <ProductDetailsModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
