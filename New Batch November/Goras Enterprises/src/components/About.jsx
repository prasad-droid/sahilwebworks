import { ASSETS } from '../data/assets.js';
import { aboutContent } from '../data/sections.js';
import useReveal from '../hooks/useReveal.js';
import { Eye, Target } from 'lucide-react';
import '../styles/About.css';

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="section section--white about" ref={ref}>
      <div className="container about__inner">
        <div className="about__media" data-reveal>
          <div className="about__frame">
            <img
              src={ASSETS.about}
              alt="Interior of a large Indian textile manufacturing facility"
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="about__copy" data-reveal style={{ '--reveal-delay': '0.12s' }}>
          <span className="eyebrow">{aboutContent.eyebrow}</span>
          <h2>{aboutContent.title}</h2>

          <p className="about__lead">{aboutContent.body}</p>
          <p>{aboutContent.body2}</p>

          <div className="about__pillars">
            <article className="about__pillar" data-reveal>
              <span className="about__pillar-icon" aria-hidden="true">
                <Eye size={22} />
              </span>
              <div>
                <h3>Our Vision</h3>
                <p>{aboutContent.vision.text}</p>
              </div>
            </article>

            <article className="about__pillar" data-reveal style={{ '--reveal-delay': '0.1s' }}>
              <span className="about__pillar-icon" aria-hidden="true">
                <Target size={22} />
              </span>
              <div>
                <h3>Our Mission</h3>
                <p>{aboutContent.mission.text}</p>
              </div>
            </article>
          </div>

          <ul className="about__list">
            {aboutContent.highlights.map((item, i) => (
              <li key={item.title} data-reveal style={{ '--reveal-delay': `${0.16 + i * 0.09}s` }}>
                <span className="about__bullet" aria-hidden="true">
                  ✓
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.text}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
