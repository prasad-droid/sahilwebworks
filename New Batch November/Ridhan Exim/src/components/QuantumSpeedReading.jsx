import { useState, useEffect } from 'react';
import quantumReading from '../assets/images/quantum-reading.jpg';
import '../styles/products.css';
import '../styles/services.css';

const QuantumSpeedReading = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <section id="quantum-speed-reading" className={`service-section section-alt reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container">
        <div className="service-layout">
          <div className="service-content reveal">
            <span className="eyebrow">Quantum Speed Reading</span>
            <h2>Explore New Approaches to Reading.</h2>
            <p>
              Introducing a popularised rapid-reading approach associated with Japanese educator Yumiko Tobitani,
              which uses rapid page-turning and visual imagery as an alternative reading practice.
            </p>
            <p className="disclaimer">
              Presented as a reading practice or learning approach — not as a scientifically proven method of
              guaranteed reading comprehension.
            </p>
            <div className="service-cta-group" style={{ marginTop: '26px' }}>
              <a
                href={window.location.href.split('#')[0] + '#contact'}
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                Enquire Now
              </a>
            </div>
          </div>
          <div className="service-image reveal">
            <div className="service-image-wrap">
              <img src={quantumReading} alt="Reading and books" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuantumSpeedReading;

