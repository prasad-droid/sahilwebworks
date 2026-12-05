import { useState } from 'react';
import { featuredProduct, formatPrice } from '../data/products.js';
import { business, waLink } from '../data/content.js';
import { useCart } from '../context/CartContext.jsx';
import { navigateTo } from '../utils/scroll.js';
import useReveal from '../hooks/useReveal.js';
import '../styles/FeaturedProduct.css';

export default function FeaturedProduct() {
  const ref = useReveal();
  const { addItem, openCart } = useCart();
  const [qty, setQty] = useState(1);

  const product = featuredProduct;
  const priceLabel = formatPrice(product);

  const handleAdd = () => {
    addItem(product, qty);
    openCart();
  };

  const handleBuyNow = () => {
    addItem(product, qty);
    openCart();
  };

  const enquiryMessage = `Hello ${business.name}, I would like to enquire about ${product.name} (quantity: ${qty}). Please share the price and ordering details.`;

  return (
    <section id="products" className="section featured" ref={ref}>
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Featured Product</span>
          <h2>{product.name}</h2>
          <p>{product.tagline}</p>
        </div>

        <article className="featured__card" data-reveal>
          {/* ------------------------------ Media ------------------------------ */}
          <div className="featured__media">
            <span className="featured__ribbon">Featured</span>
            <span className="featured__blob featured__blob--1" aria-hidden="true" />
            <span className="featured__blob featured__blob--2" aria-hidden="true" />

            <img
              src={product.image}
              alt={product.imageAlt}
              className="featured__image"
              width="520"
              height="620"
              loading="lazy"
              decoding="async"
            />

            <div className="featured__thumbs" aria-hidden="true">
              <span className="featured__thumb is-active">
                <img src={product.image} alt="" width="70" height="84" loading="lazy" />
              </span>
              <span className="featured__thumb featured__thumb--note">
                Add more product photos
              </span>
            </div>
          </div>

          {/* ----------------------------- Details ----------------------------- */}
          <div className="featured__info">
            <span className="featured__category">{product.category}</span>
            <h3 className="featured__name">{product.name}</h3>
            <p className="featured__desc">{product.description}</p>

            <div className="featured__price">
              {priceLabel ? (
                <>
                  <span className="featured__price-now">{priceLabel}</span>
                  {product.comparePrice ? (
                    <span className="featured__price-was">
                      {product.currency}
                      {Number(product.comparePrice).toLocaleString('en-IN')}
                    </span>
                  ) : null}
                </>
              ) : (
                <span className="featured__price-request">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M12 8.2v4.4M12 16.1h.01"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  Price on request — contact us for the latest price
                </span>
              )}
            </div>

            <ul className="featured__highlights">
              {product.highlights.map((item) => (
                <li key={item}>
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="m5 13 4 4L19 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            {/* --------------------------- Quantity --------------------------- */}
            <div className="featured__buy">
              <div className="qty" role="group" aria-label="Quantity">
                <button
                  type="button"
                  className="qty__btn"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="qty__value" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  className="qty__btn"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  disabled={qty >= 99}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <span className="featured__hint">Select quantity</span>
            </div>

            <div className="featured__actions">
              <button type="button" className="btn btn--primary" onClick={handleAdd}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M6.5 8h11l-.9 10.2a2 2 0 0 1-2 1.8H9.4a2 2 0 0 1-2-1.8L6.5 8Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.2 8V6.6a2.8 2.8 0 0 1 5.6 0V8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                Add to Cart
              </button>

              <button type="button" className="btn btn--dark" onClick={handleBuyNow}>
                Buy Now
              </button>

              <a
                className="btn btn--whatsapp"
                href={waLink(enquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.9.53 3.68 1.45 5.2L2 22.2l5.3-1.6a9.8 9.8 0 0 0 4.74 1.22c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm5.7 13.9c-.24.68-1.4 1.32-1.93 1.36-.5.05-.96.23-3.24-.68-2.72-1.07-4.44-3.84-4.58-4.02-.13-.18-1.1-1.46-1.1-2.78 0-1.32.7-1.97.94-2.24.25-.27.54-.34.72-.34l.52.01c.17 0 .4-.06.62.47.24.57.8 1.98.87 2.12.07.14.11.3.02.48-.09.18-.13.3-.27.46l-.4.47c-.13.13-.27.28-.12.54.15.27.66 1.08 1.41 1.75.97.86 1.78 1.13 2.04 1.26.26.14.41.11.56-.07.15-.18.64-.75.81-1 .17-.27.35-.22.58-.13.24.09 1.5.71 1.76.84.26.13.43.2.5.31.06.11.06.64-.18 1.32Z" />
                </svg>
                Enquire on WhatsApp
              </a>
            </div>

            <p className="featured__checkout-note">
              <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 3 4.5 6v5.5c0 4.4 3.1 8.4 7.5 9.5 4.4-1.1 7.5-5.1 7.5-9.5V6L12 3Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
              Online checkout and payment will be switched on once a payment gateway is
              connected. Until then, orders are confirmed with us directly.
            </p>

            {/* --------------------------- Key details -------------------------- */}
            <div className="featured__specs">
              <h4>Product information</h4>
              <dl>
                {product.specs.map((spec) => (
                  <div className="featured__spec" key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>
                      {spec.value ? (
                        spec.value
                      ) : (
                        <span className="placeholder-note">
                          To be updated by {business.name}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <button
                type="button"
                className="featured__more"
                onClick={() => navigateTo('product-info')}
              >
                Read full product information
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
