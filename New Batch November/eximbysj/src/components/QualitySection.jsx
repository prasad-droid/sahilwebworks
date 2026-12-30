/* ========================================
   Quality Section Component
   ======================================== */

import { Shield, CheckCircle2 } from 'lucide-react';

const QualitySection = () => {
  const highlights = [
    'Product specifications verified before sourcing',
    'Supplier coordination and verification',
    'Quality inspection at appropriate stages',
    'Product testing where applicable',
    'Transparent buyer communication',
    'Consistent sourcing practices',
  ];

  return (
    <section id="quality" className="quality section-padding" aria-labelledby="quality-heading">
      <div className="container">
        <div className="quality-grid">
          <div className="quality-content">
            <h2 id="quality-heading">Quality and Reliability at Every Step</h2>
            <p>
              We aim to maintain product quality through appropriate specifications, product
              testing, supplier verification, quality inspection, and relevant certifications
              wherever applicable.
            </p>

            <div className="quality-highlights">
              {highlights.map((item, idx) => (
                <div key={idx} className="quality-item">
                  <div className="quality-check">✓</div>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="quality-image">
            <div className="quality-badge">
              <h3>Quality Commitment</h3>
              <p>Every product is sourced with care and delivered with transparency to global buyers.</p>
            </div>
            <img
              src="/src/assets/images/quality-image.svg"
              alt="Quality inspection and product testing"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualitySection;