import { agriProducts } from '../data/products';
import { getWhatsAppLink } from '../data/products';
import { useState, useEffect } from 'react';
import '../styles/products.css';

const scrollToSection = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const AgriculturalProducts = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <section id="agricultural-products" className={`products-agri section section-white reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Agricultural Products Export</span>
          <h2>Premium Indian Agricultural Products</h2>
          <p>Supplying quality Indian agricultural commodities to international wholesalers, retailers, importers, and distributors.</p>
        </div>
        <div className="products-grid">
          {agriProducts.map((product) => (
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

export default AgriculturalProducts;


