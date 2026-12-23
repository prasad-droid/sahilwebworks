import { ArrowRight } from 'lucide-react';
import { getWhatsAppLink } from '../data/products';
import { services } from '../data/products';
import '../styles/services.css';

const QuantumSpeedReading = () => {
  const service = services.find((s) => s.id === 'quantum');

  return (
    <section id="quantum-services" className="service-section section-dark reveal">
      <div className="container">
        <div className="service-layout">
          <div className="service-content">
            <span className="eyebrow">Quantum Speed Reading</span>
            <h2>{service?.subtitle}</h2>
            <p>{service?.desc}</p>
            <p className="disclaimer" style={{ fontSize: '0.85rem', color: '#666', marginTop: '12px', fontStyle: 'italic' }}>{service?.disclaimer}</p>
            <div className="service-cta-group">
              <a href={getWhatsAppLink(service?.title)} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                {service?.cta} <ArrowRight size={20} />
              </a>
            </div>
          </div>
          <div className="service-image">
            <div className="service-image-wrap">
              <img src={service?.image} alt="Quantum speed reading books" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuantumSpeedReading;
