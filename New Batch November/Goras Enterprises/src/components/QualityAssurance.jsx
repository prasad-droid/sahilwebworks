import { qualityContent, qualitySteps } from '../data/sections.js';
import useReveal from '../hooks/useReveal.js';
import { ASSETS } from '../data/assets.js';
import '../styles/QualityAssurance.css';

export default function QualityAssurance() {
  const ref = useReveal();

  return (
    <section id="quality" className="section section--cream quality" ref={ref}>
      <div className="container quality__inner">
        <div className="quality__media" data-reveal>
          <div className="quality__frame">
            <img
              src={ASSETS.qualityControl}
              alt="Quality control checks on textile fabric rolls at an Indian manufacturing facility"
              width="1400"
              height="1050"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="quality__copy" data-reveal style={{ '--reveal-delay': '0.12s' }}>
          <span className="eyebrow">{qualityContent.eyebrow}</span>
          <h2>{qualityContent.title}</h2>
          <p>{qualityContent.lead}</p>

          <ol className="quality__steps">
            {qualitySteps.map((step, i) => (
              <li
                key={step.id}
                className="quality__step"
                data-reveal
                style={{ '--reveal-delay': `${0.08 * i}s` }}
              >
                <span className="quality__step-number">{step.step}</span>
                <div>
                  <h3>{step.title}</h3>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
