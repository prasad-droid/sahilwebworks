import { useState } from 'react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';
import ProductDetailsModal from './ProductDetailsModal';

const FILTERS = [
  { id: 'all', label: 'All Products' },
  ...PRODUCT_CATEGORIES,
];

export default function ProductPortfolio() {
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(null);

  const visible =
    category === 'all' ? PRODUCTS : PRODUCTS.filter((product) => product.category === category);

  return (
    <section id="products" className="section section--offwhite">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Our Products</span>
          <h2>Cotton Bags For Every Market</h2>
          <p className="section-lead">
            A hand-picked range of cotton handbags and shopping bags — from everyday totes to fully
            customised retail and promotional collections.
          </p>
        </div>

        <div className="products__filters" role="group" aria-label="Filter products by category">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-btn${category === filter.id ? ' is-active' : ''}`}
              aria-pressed={category === filter.id}
              onClick={() => setCategory(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <ul className="products__grid">
          {visible.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} onSelect={setSelected} />
            </li>
          ))}
        </ul>

        {selected ? <ProductDetailsModal product={selected} onClose={() => setSelected(null)} /> : null}
      </div>
    </section>
  );
}
