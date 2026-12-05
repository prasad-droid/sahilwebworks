import { useState } from 'react';
import { ASSETS } from '../data/assets.js';
import { business, waLink } from '../data/content.js';
import { productInformation } from '../data/sections.js';
import { featuredProduct } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';
import '../styles/ProductInformation.css';

export default function ProductInformation() {
  const ref = useReveal();
  const [openId, setOpenId] = useState(productInformation[0]?.id ?? null);

  const toggle = (id) => setOpenId((current) => (current === id ? null : id));

  const message = `Hello ${business.name}, please share the complete product information and pack sizes for ${featuredProduct.name}.`;

  return (
    <section id="product-info" className="section pinfo" ref={ref}>
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Product Information</span>
          <h2>Everything about {featuredProduct.name}</h2>
          <p>
            Detailed product documentation is being prepared. The panels below will show verified
            information as soon as it is confirmed.
          </p>
        </div>

        <div className="pinfo__grid">
          <div className="pinfo__media" data-reveal>
            <div className="pinfo__frame">
              <img
                src={ASSETS.productInfoCat}
                alt="A cat relaxing under a blanket in a comfortable home"
                width="720"
                height="900"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="pinfo__card">
              <span className="pinfo__card-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M7 4h10a2 2 0 0 1 2 2v14l-7-3.4L5 20V6a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
                </svg>
              </span>
              <span>
                <strong>Verified details only</strong>
                <small>No unconfirmed specifications are published on this page.</small>
              </span>
            </div>
          </div>

          <div className="pinfo__panels" data-reveal style={{ '--reveal-delay': '0.12s' }}>
            <div className="pinfo__accordion">
              {productInformation.map((panel, i) => {
                const isOpen = openId === panel.id;
                return (
                  <div className={`pinfo__item ${isOpen ? 'is-open' : ''}`} key={panel.id}>
                    <h3 className="pinfo__heading">
                      <button
                        type="button"
                        className="pinfo__trigger"
                        aria-expanded={isOpen}
                        aria-controls={`pinfo-panel-${panel.id}`}
                        id={`pinfo-trigger-${panel.id}`}
                        onClick={() => toggle(panel.id)}
                      >
                        <span className="pinfo__num">0{i + 1}</span>
                        <span className="pinfo__title">{panel.title}</span>
                        <span className="pinfo__sign" aria-hidden="true" />
                      </button>
                    </h3>
                    <div
                      id={`pinfo-panel-${panel.id}`}
                      role="region"
                      aria-labelledby={`pinfo-trigger-${panel.id}`}
                      className={`pinfo__body ${isOpen ? 'is-open' : ''}`}
                      aria-hidden={!isOpen}
                    >
                      <div className="pinfo__body-inner">
                        <p className="placeholder-note">{panel.placeholder}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pinfo__cta">
              <div>
                <h3>Need the details now?</h3>
                <p>Ask us directly and we will share the confirmed product information.</p>
              </div>
              <a
                className="btn btn--whatsapp"
                href={waLink(message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.9.53 3.68 1.45 5.2L2 22.2l5.3-1.6a9.8 9.8 0 0 0 4.74 1.22c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm5.7 13.9c-.24.68-1.4 1.32-1.93 1.36-.5.05-.96.23-3.24-.68-2.72-1.07-4.44-3.84-4.58-4.02-.13-.18-1.1-1.46-1.1-2.78 0-1.32.7-1.97.94-2.24.25-.27.54-.34.72-.34l.52.01c.17 0 .4-.06.62.47.24.57.8 1.98.87 2.12.07.14.11.3.02.48-.09.18-.13.3-.27.46l-.4.47c-.13.13-.27.28-.12.54.15.27.66 1.08 1.41 1.75.97.86 1.78 1.13 2.04 1.26.26.14.41.11.56-.07.15-.18.64-.75.81-1 .17-.27.35-.22.58-.13.24.09 1.5.71 1.76.84.26.13.43.2.5.31.06.11.06.64-.18 1.32Z" />
                </svg>
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
