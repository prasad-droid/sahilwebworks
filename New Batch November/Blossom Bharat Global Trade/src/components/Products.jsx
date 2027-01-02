import React from 'react';
import Reveal from './Reveal';
import { PRODUCT_CATEGORIES, whatsappLink } from '../data/content';

function ProductCard({ product, large = false }) {
  const message = `Hello Blossom Bharat Global Trade, I am interested in ${product.name}. Please share details, specifications and availability for my requirement.`;
  return (
    <article className={`product-card${large ? ' product-card--featured' : ''}`}>
      <div className="product-image">
        <img src={product.image} alt={product.alt} loading="lazy" />
        <span className="product-image-shade" aria-hidden="true" />
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <a
          className="btn btn-terracotta btn-sm"
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${product.name} on WhatsApp`}
        >
          Enquire Now
        </a>
      </div>
    </article>
  );
}

export default function Products() {
  return (
    <section id="products" className="section products">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow-line" aria-hidden="true" /> Our Products
          </p>
          <h2>Explore Our Product Portfolio</h2>
          <p className="section-lead">
            Discover our range of Indian spices, dehydrated products and traditional Indian items,
            selected to serve diverse domestic and international market requirements.
          </p>
        </Reveal>

        {PRODUCT_CATEGORIES.map((category) => (
          <div key={category.id} className="product-category">
            <Reveal>
              <div className="category-head">
                <span className="category-eyebrow">{category.eyebrow}</span>
                <h3 className="category-title">{category.title}</h3>
                <p>{category.intro}</p>
              </div>
            </Reveal>

            <div className={`product-grid${category.featured ? ' product-grid--featured' : ''}`}>
              {category.products.map((product, i) => (
                <Reveal key={product.name} delay={i * 90}>
                  <ProductCard product={product} large={category.featured} />
                </Reveal>
              ))}
            </div>

            {category.note ? (
              <Reveal>
                <p className="category-note">{category.note}</p>
              </Reveal>
            ) : null}
          </div>
        ))}

        <Reveal>
          <p className="photo-note">
            Product photography shown is representative. Specifications, availability and packing are
            confirmed against each buyer enquiry — share your requirement on WhatsApp or via the
            enquiry form and we will respond with confirmed details.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
