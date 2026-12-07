import { whyChooseUsList } from '../data/sections.js';
import useReveal from '../hooks/useReveal.js';
import { Factory, ShieldCheck, Layers, Palette, FileCheck, Handshake } from 'lucide-react';
import '../styles/WhyChooseUs.css';

const ICONS = [Factory, ShieldCheck, Layers, Palette, FileCheck, Handshake];

export default function WhyChooseUs() {
  const ref = useReveal();

  return (
    <section id="why-choose-us" className="section section--navy why">
      <div className="container">
        <div className="section-head section-head--center why__head" data-reveal>
          <span className="eyebrow eyebrow--light">Why Choose Us</span>
          <h2 className="why__title">Why Global Buyers Choose Goras</h2>
        </div>

        <div className="why__grid">
          {whyChooseUsList.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article
                key={item.id}
                className="why__card"
                data-reveal
                style={{ '--reveal-delay': `${(i % 3) * 0.1}s` }}
              >
                <span className="why__icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
