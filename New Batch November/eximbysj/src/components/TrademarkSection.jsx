/* ========================================
   Trademark Section Component
   ======================================== */

import { ShieldCheck } from 'lucide-react';

const TrademarkSection = () => {
  return (
    <section id="trademark" className="trademark section-padding" aria-labelledby="trademark-heading">
      <div className="container">
        <div className="trademark-grid">
          <div className="trademark-content">
            <h2 id="trademark-heading">Brand Identity &amp; Trademark</h2>
            <p>
              EXIMBYSJ operates with a strong brand identity, including our dedicated
              COCVANTA brand for coconut-based charcoal products.
            </p>
            <p>
              Trademark registration has been completed for COCVANTA, representing our
              commitment to branded quality and authentic Indian product sourcing.
            </p>

            <div className="trademark-brand">
              <h3>COCVANTA</h3>
              <p>Dedicated brand identity for coconut-based charcoal products sourced from India.</p>
              <span className="trademark-badge">
                <span role="img" aria-label="registered trademark">®</span> Registered Trademark
              </span>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
                Trademark details and certificate available upon request. Registration numbers,
                dates, and legal classifications are maintained in official records.
              </p>
            </div>
          </div>

          <div className="trademark-image">
            <div className="trademark-registered">
              <span role="img" aria-label="registered trademark">®</span> COCVANTA
            </div>
            <img
              src="/src/assets/images/coconut-charcoal.svg"
              alt="COCVANTA coconut-based charcoal branded product"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrademarkSection;