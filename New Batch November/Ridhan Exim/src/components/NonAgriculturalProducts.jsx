import { nonAgriculturalProducts } from '../data/products';
import { getWhatsAppLink } from '../data/products';
import { useState, useEffect } from 'react';
import '../styles/products.css';

const scrollToSection = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const NonAgriculturalProducts = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <section id="non-agricultural-products" className={`products-non-agri section section-alt reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Non-Agricultural Products Export</span>
          <h2>Quality Products. Global Opportunities.</h2>
          <p>Connecting international buyers with quality Indian manufactured and sourced products through reliable trading and customised sourcing solutions.</p>
        </div>
        <div className="products-grid">
          {nonAgriculturalProducts.map((product) => (
            <article key={product.id} className="product-card reveal">
              <div className="product-image">
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>
              <div className="product-body">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <a href={getWhatsAppLink(product.interestedIn)} className="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">
                  Enquire Now
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NonAgriculturalProducts;


