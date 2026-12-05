import { categoryImageMap } from '../data/categories';
import { useEffect, useState } from 'react';
import '../styles/categories.css';

const CATEGORIES = [
  {
    id: 'agricultural-exports',
    title: 'Agricultural Exports',
    description: 'Premium-quality Indian agricultural products supplied to international markets.',
    scrollTo: '#agricultural-products',
  },
  {
    id: 'non-agricultural-exports',
    title: 'Non-Agricultural Exports',
    description: 'Garments, children’s clothing, toys, lifestyle products, and customized sourcing.',
    scrollTo: '#non-agricultural-products',
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    description: 'Vastu Consultancy, Mid-Brain Activation Sessions, and Quantum Speed Reading.',
    scrollTo: '#services',
  },
];

const scrollToSection = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const BusinessCategories = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <section id="business-categories" className={`categories section section-alt reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Our Business Categories</span>
          <h2>Categorised for Every Global Need</h2>
          <p>Three focused lines of business, each handled with the same commitment to quality and reliability.</p>
        </div>
        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <article key={cat.id} className="category-card reveal" style={{ animationDelay: `${0.15 + CATEGORIES.indexOf(cat) * 0.1}s` }}>
              <div className="category-image">
                <img
                  src={categoryImageMap[cat.id] || categoryImageMap.default}
                  alt={cat.title}
                  loading="lazy"
                />
                <div className="category-overlay" />
              </div>
              <div className="category-body">
                <h3>{cat.title}</h3>
                <p>{cat.description}</p>
                <a href={cat.scrollTo} className="category-link" onClick={(e) => { e.preventDefault(); scrollToSection(cat.scrollTo); }}>
                  Explore More <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessCategories;


