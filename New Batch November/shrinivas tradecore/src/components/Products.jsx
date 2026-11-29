import { ArrowUpRight } from 'lucide-react';
import ProductCard from './ProductCard.jsx';
import { PRODUCT_CATEGORIES, PRODUCT_GALLERY, storeEnquiryProduct } from '../data/site.js';

export default function Products() {
  return (
    <section id="products" className="section section--cream products" aria-labelledby="products-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">Our Products</p>
          <h2 id="products-title" className="section-title">
            Explore Our Agricultural Products
          </h2>
          <p className="section-subtitle">Quality Indian Agricultural Products for Global Businesses.</p>
        </div>

        <div className="products__grid">
          {PRODUCT_CATEGORIES.map((category, index) => (
            <ProductCard key={category.id} category={category} index={index} />
          ))}
        </div>

        <div className="products__range" data-reveal>
          <div className="products__range-head">
            <div>
              <p className="eyebrow">Product Range</p>
              <h3>Featured items our buyers enquire about</h3>
            </div>
            <p>
              Select a product to pre-fill your enquiry. Availability and exact requirements can be discussed
              directly with our team.
            </p>
          </div>

          <div className="products__gallery">
            {PRODUCT_GALLERY.map((item, index) => (
              <article
                className="product-tile"
                key={item.name}
                data-reveal
                style={{ '--reveal-delay': `${Math.min(index, 8) * 45}ms` }}
              >
                <div className="product-tile__media">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
                <div className="product-tile__body">
                  <h4>{item.name}</h4>
                  <a
                    href="#contact"
                    aria-label={`Enquire about ${item.name}`}
                    onClick={() => storeEnquiryProduct(item.name)}
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
