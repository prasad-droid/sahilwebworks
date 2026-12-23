import { nonAgriculturalProducts, getWhatsAppLink } from '../data/products';
import { ArrowRight } from 'lucide-react';
import '../styles/products.css';

const NonAgriculturalProducts = () => {
  return (
    <section id="non-agricultural-products" className="section section-alt reveal">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Non-Agricultural Products Export</span>
          <h2>Quality Products. Global Opportunities.</h2>
          <p>Connecting international buyers with quality Indian manufactured and sourced products through reliable trading and customized sourcing solutions.</p>
        </div>

        <div className="products-grid">
          {nonAgriculturalProducts.map((product) => (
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

export default NonAgriculturalProducts;
