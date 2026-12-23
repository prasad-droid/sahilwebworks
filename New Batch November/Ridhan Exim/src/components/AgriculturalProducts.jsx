import { agriProducts, getWhatsAppLink } from '../data/products';
import { ArrowRight } from 'lucide-react';
import '../styles/products.css';

const AgriculturalProducts = () => {
  return (
    <section id="agricultural-products" className="section section-white reveal">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Agricultural Products Export</span>
          <h2>Premium Indian Agricultural Products</h2>
          <p>Supplying quality Indian agricultural commodities to international wholesalers, retailers, importers, and distributors.</p>
        </div>

        <div className="products-grid">
          {agriProducts.map((product) => (
            <div key={product.id} className="product-card reveal">
              <div className="product-image">
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>
              <div className="product-body">
                <h3>{product.name}</h3>
                <p>{product.desc}</p>
                <a
                  href={getWhatsAppLink(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Enquire Now <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgriculturalProducts;
