import { useState, useEffect } from 'react';
import vastuInterior from '../assets/images/vastu-interior.jpg';
import { getWhatsAppLink } from '../data/products';
import '../styles/products.css';
import '../styles/services.css';

const VASTU_SERVICES = [
  'Vastu Consultancy for Homes',
  'Vastu Consultancy for Businesses',
  'Space Planning Guidance',
  'Personalised Vastu Consultations',
];

const VastuConsultancy = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <section id="vastu-consultancy" className={`service-section section-dark reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container">
        <div className="service-layout">
          <div className="service-content reveal">
            <span className="eyebrow">Vastu Consultancy Services</span>
            <h2>Create Spaces That Inspire Harmony.</h2>
            <p>
              Helping individuals, families, and businesses create balanced and harmonious spaces through expert Vastu
              guidance across India and internationally.
            </p>
            <p style={{ marginBottom: '18px', fontSize: '1rem', opacity: 0.9 }}>
              <strong>Sneha Bagade – Vastu Expert</strong>
            </p>
            <ul className="service-list">
              {VASTU_SERVICES.map((item, i) => (
                <li key={item} className="service-item reveal">
                  <span className="service-bullet"></span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="service-cta-group">
              <a
                href={getWhatsAppLink('Vastu Consultancy')}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Consultation
              </a>
            </div>
          </div>
          <div className="service-image reveal">
            <div className="service-image-wrap">
              <img src={vastuInterior} alt="Modern harmonious interior space" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VastuConsultancy;

