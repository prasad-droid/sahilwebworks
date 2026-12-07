import { useEffect, useState } from 'react';
import { products } from '../data/products.js';
import { business, waLink } from '../data/content.js';
import useReveal from '../hooks/useReveal.js';
import { X, ArrowRight } from 'lucide-react';
import '../styles/Products.css';

export default function ProductShowcase() {
  const ref = useReveal();
  const [selected, setSelected] = useState(null);

  // Locks body scroll + closes on Escape while a product modal is open.
  useEffect(() => {
    if (!selected) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  const productWhatsApp = (product) => {
    const message = `Hello ${business.name}, I am interested in your export products. Please share more details.`;
    return waLink(message);
  };

  return (
    <section id="products" className="section section--cream products" ref={ref}>
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Our Products</span>
          <h2>Our Product Portfolio</h2>
          <p>Quality Indian Products. Global Market Standards.</p>
        </div>

        <div className="products__grid">
          {products.map((product, i) => (
            <article
              key={product.id}
              className="product-card"
              data-reveal
              style={{ '--reveal-delay': `${i * 0.08}s` }}
            >
              <button
                type="button"
                className="product-card__media"
                onClick={() => setSelected(product)}
                aria-label={`View details for ${product.name}`}
              >
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                />
              </button>

              <div className="product-card__body">
                <span className="product-card__category">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.tagline}</p>

                <ul className="product-card__specs">
                  {product.specs.slice(0, 3).map((spec) => (
                    <li key={spec.label}>
                      <strong>{spec.label}</strong>
                      <span>{spec.value}</span>
                    </li>
                  ))}
                </ul>

                <div className="product-card__actions">
                  <button type="button" className="btn btn--primary btn--sm" onClick={() => setSelected(product)}>
                    Request Details
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                  <a
                    className="btn btn--soft btn--sm"
                    href={productWhatsApp(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Inquiry
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="product-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={() => setSelected(null)}
        >
          <div className="product-modal__panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="product-modal__close"
              onClick={() => setSelected(null)}
              aria-label="Close product details"
            >
              <X size={20} />
            </button>

            <div className="product-modal__media">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                width="1200"
                height="900"
                loading="lazy"
              />
            </div>

            <div className="product-modal__content">
              <span className="product-card__category">{selected.category}</span>
              <h3>{selected.name}</h3>
              <p>{selected.description}</p>

              <h4>Key specifications</h4>
              <dl className="product-modal__specs">
                {selected.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <a
                className="btn btn--whatsapp btn--block"
                href={productWhatsApp(selected)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
