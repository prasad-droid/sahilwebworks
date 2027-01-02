import { useMemo, useState } from 'react';
import { products, getCategories } from '../data/products';
import './Products.css';

export default function Products({ onViewProduct, onEnquireProduct, onAddToEnquiry, enquiryList }) {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const categories = useMemo(() => getCategories(products), []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All Products') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const isInEnquiry = (id) => enquiryList.some((p) => p.id === id);

  return (
    <section className="products section" id="products" aria-labelledby="products-heading">
      <div className="container">
        <div className="section-header center reveal">
          <p className="section-label">Our Products</p>
          <h2 className="section-heading" id="products-heading">
            Explore Our <span className="gold">Products</span>
          </h2>
          <p className="section-desc">
            Discover authentic Indian products offered by RMU EXIM LLP for domestic and international markets.
          </p>
        </div>

        <div className="products-toolbar reveal">
          <div className="products-filters" aria-label="Product categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="products-count">
            Showing <span>{filtered.length}</span> {filtered.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="products-grid">
          {filtered.map((product, index) => (
            <article className={`product-card reveal reveal-delay-${(index % 4) + 1}`} key={product.id}>
              <button
                className="product-image-wrap"
                onClick={() => onViewProduct(product)}
                aria-label={`View details for ${product.name}`}
                type="button"
              >
                <img src={product.image} alt={product.imageAlt || product.name} className="product-image" loading="lazy" />
                <div className="product-image-overlay">
                  <span className="product-image-overlay-text">View Details</span>
                </div>
                <span className="product-category-badge">{product.category}</span>
              </button>
              <div className="product-body">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.shortDescription}</p>

                <div className="product-meta">
                  {product.specifications && product.specifications.length > 0 && (
                    <span className="product-meta-tag">Specifications available</span>
                  )}
                  {product.brochure && (
                    <span className="product-meta-tag">Brochure available</span>
                  )}
                </div>

                <div className="product-actions">
                  <button type="button" className="product-link" onClick={() => onViewProduct(product)}>
                    View Details
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
                    </svg>
                  </button>
                  <div className="product-actions-right">
                    <button
                      type="button"
                      className={`btn-add-list ${isInEnquiry(product.id) ? 'added' : ''}`}
                      onClick={() => onAddToEnquiry(product)}
                      aria-label={isInEnquiry(product.id) ? `${product.name} added to enquiry list` : `Add ${product.name} to enquiry list`}
                      title={isInEnquiry(product.id) ? 'Added to enquiry list' : 'Add to enquiry list'}
                    >
                      {isInEnquiry(product.id) ? (
                        <>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
                          <span>Add to Enquiry List</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm btn-block product-enquire-btn"
                  onClick={() => onEnquireProduct(product)}
                >
                  Enquire About This Product
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="products-note reveal">
          <div className="products-note-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
          </div>
          <p>
            <strong>Product catalogue being updated.</strong> Detailed product names, categories, specifications and brochures
            will be added as RMU EXIM LLP shares confirmed product information. For current availability, please send us an enquiry.
          </p>
        </div>
      </div>
    </section>
  );
}
