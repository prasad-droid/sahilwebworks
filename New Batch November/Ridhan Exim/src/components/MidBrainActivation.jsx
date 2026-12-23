import { ArrowRight } from 'lucide-react';
import { services } from '../data/products';
import '../styles/services.css';

const MidBrainActivation = () => {
  const service = services.find((s) => s.id === 'midbrain');

  return (
    <section id="midbrain-services" className="service-section section-white reveal">
      <div className="container">
        <div className="service-layout">
          <div className="service-content">
            <span className="eyebrow">Mid-Brain Activation</span>
            <h2>{service?.subtitle}</h2>
            <p>{service?.desc}</p>
            <p className="disclaimer" style={{ fontSize: '0.85rem', color: '#666', marginTop: '12px', fontStyle: 'italic' }}>{service?.disclaimer}</p>
            <div className="benefits-grid">
              {service?.benefits.map((benefit, i) => (
                <div key={i} className="benefit-chip">{benefit}</div>
              ))}
            </div>
            <div className="service-cta-group">
              <a href={service?.ctaLink} className="btn btn-outline-dark btn-lg" onClick={(e) => { e.preventDefault(); document.querySelector(service?.ctaLink)?.scrollIntoView({ behavior: 'smooth' }); }}>
                {service?.cta} <ArrowRight size={20} />
              </a>
            </div>
          </div>
          <div className="service-image">
            <div className="service-image-wrap">
              <img src={service?.image} alt="Mid-brain activation children" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MidBrainActivation;
