import { industriesList, industriesContent } from '../data/sections.js';
import useReveal from '../hooks/useReveal.js';
import { Store, BedDouble, Tag } from 'lucide-react';
import '../styles/Industries.css';

const ICONS = [Store, BedDouble, Tag];

export default function Industries() {
  const ref = useReveal();

  return (
    <section id="industries" className="section section--white industries" ref={ref}>
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Industries We Serve</span>
          <h2>{industriesContent.title}</h2>
          <p>{industriesContent.lead}</p>
        </div>

        <div className="industries__grid">
          {industriesList.map((industry, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article
                key={industry.id}
                className="industry-card"
                data-reveal
                style={{ '--reveal-delay': `${i * 0.1}s` }}
              >
                <span className="industry-card__icon" aria-hidden="true">
                  <Icon size={26} />
                </span>
                <h3>{industry.title}</h3>
                <p>{industry.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
