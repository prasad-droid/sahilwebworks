import { CORE_VALUES } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

export default function CoreValues() {
  return (
    <section className="section values">
      <div className="container">
        <SectionHeading
          eyebrow="Core Values"
          title="The Values Behind Our Business"
          lead="Six principles guide every sourcing conversation, every supplier coordination and every commitment we make to international partners."
        />
        <div className="values-grid">
          {CORE_VALUES.map((v, i) => (
            <Reveal key={v.title} delay={(i % 3) * 90}>
              <article className="value-card">
                <span className="value-icon"><Icon name={v.icon} size={28} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
