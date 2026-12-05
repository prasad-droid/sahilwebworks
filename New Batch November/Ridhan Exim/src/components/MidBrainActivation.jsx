import { useState, useEffect } from 'react';
import midbrainNeural from '../assets/images/midbrain-neural.jpg';
import '../styles/products.css';
import '../styles/services.css';

const BENEFITS = [
  'Concentration',
  'Creativity',
  'Confidence',
  'Memory Development',
  'Learning Engagement',
];

const MidBrainActivation = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <section id="mid-brain-activation" className={`service-section section-white reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container">
        <div className="service-layout">
          <div className="service-content reveal">
            <span className="eyebrow">Mid-Brain Activation Sessions</span>
            <h2>Unlock Potential. Encourage Learning.</h2>
            <p>
              Conducting structured Mid-Brain Activation programs for children, designed to support concentration,
              creativity, confidence, memory, and cognitive development.
            </p>
            <p className="disclaimer">
              This program is offered as an educational support activity. No medical, neurological, or guaranteed
              performance claims are made.
            </p>
            <div className="benefits-grid">
              {BENEFITS.map((benefit, i) => (
                <div key={benefit} className="benefit-chip reveal" style={{ animationDelay: `${0.15 + i * 0.06}s` }}>
                  {benefit}
                </div>
              ))}
            </div>
            <div className="service-cta-group" style={{ marginTop: '26px' }}>
              <a href="#contact" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
                Learn More
              </a>
            </div>
          </div>
          <div className="service-image reveal">
            <div className="service-image-wrap">
              <img src={midbrainNeural} alt="Child learning and development" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MidBrainActivation;

