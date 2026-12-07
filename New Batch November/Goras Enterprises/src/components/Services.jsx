import { servicesContent, serviceList } from '../data/sections.js';
import { ASSETS } from '../data/assets.js';
import useReveal from '../hooks/useReveal.js';
import { Factory, Palette, ShieldCheck, Boxes, Ship } from 'lucide-react';
import '../styles/Services.css';

const ICONS = [Factory, Palette, ShieldCheck, Boxes, Ship];

export default function Services() {
  const ref = useReveal();

  return (
    <section id="services" className="section section--white services" ref={ref}>
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">{servicesContent.eyebrow}</span>
          <h2>{servicesContent.title}</h2>
          <p>{servicesContent.lead}</p>
        </div>

        <div className="services__layout">
          <figure className="services__media" data-reveal>
            <img
              src={ASSETS.ecoPackaging}
              alt="Eco-friendly paper and cotton packaging prepared for textile exports"
              loading="lazy"
            />
            <figcaption>
              Export-ready, eco-conscious packaging across every product line.
            </figcaption>
          </figure>

          <div className="services__grid">
            {serviceList.map((service, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <article
                  key={service.id}
                  className="service-card"
                  data-reveal
                  style={{ '--reveal-delay': `${(i % 3) * 0.1}s` }}
                >
                  <span className="service-card__step" aria-hidden="true">
                    {service.step}
                  </span>
                  <span className="service-card__icon" aria-hidden="true">
                    <Icon size={26} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
