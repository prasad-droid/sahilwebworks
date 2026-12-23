import { ArrowRight } from 'lucide-react';
import { getWhatsAppLink } from '../data/products';
import { services } from '../data/products';
import '../styles/services.css';

const VastuConsultancy = () => {
  const service = services.find((s) => s.id === 'vastu');

  return (
    <section id="vastu-services" className="service-section section-dark reveal">
      <div className="container">
        <div className="service-layout">
          <div className="service-content">
            <span className="eyebrow">Vastu Consultancy</span>
            <h2>{service?.subtitle}</h2>
            <p>{service?.desc}</p>
            <div className="service-list">
              {service?.features.map((f, i) => (
                <div key={i} className="service-item">
                  <div className="service-bullet"></div>
                  {f}
                </div>
              ))}
            </div>
            <div className="service-cta-group">
              <a href={service?.ctaLink} className="btn btn-white btn-lg" onClick={(e) => { e.preventDefault(); document.querySelector(service?.ctaLink)?.scrollIntoView({ behavior: 'smooth' }); }}>
                {service?.cta} <ArrowRight size={20} />
              </a>
            </div>
          </div>
          <div className="service-image">
            <div className="service-image-wrap">
              <img src={service?.image} alt="Vastu consultancy interior" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VastuConsultancy;
