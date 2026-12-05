import { ASSETS } from '../data/assets.js';
import { aboutContent } from '../data/sections.js';
import useReveal from '../hooks/useReveal.js';
import '../styles/About.css';

const ICONS = {
  paw: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <ellipse cx="7.5" cy="6.5" rx="2.4" ry="3.1" />
      <ellipse cx="12.4" cy="4.9" rx="2.4" ry="3.1" />
      <ellipse cx="17" cy="7" rx="2.4" ry="3.1" />
      <ellipse cx="18.7" cy="12.3" rx="2.2" ry="2.8" />
      <path d="M12.3 11c3.3 0 6.2 2.6 6.2 5.4s-2.6 4-6.2 4-6.2-1.2-6.2-4S9 11 12.3 11Z" />
    </svg>
  ),
  bag: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 8h14l-1 12H6L5 8Z" strokeLinejoin="round" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" strokeLinecap="round" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.6 3 2.6 14 0 17M12 3.5c-2.6 3-2.6 14 0 17" strokeLinecap="round" />
    </svg>
  ),
};

const ICON_KEYS = ['paw', 'bag', 'globe'];

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="section section--white about" ref={ref}>
      <div className="container about__inner">
        <div className="about__media" data-reveal>
          <div className="about__frame">
            <img
              src={ASSETS.aboutCat}
              alt={aboutContent.imageAlt}
              width="760"
              height="520"
              loading="lazy"
              decoding="async"
            />
          </div>
          <span className="about__badge">
            <strong>Featured</strong>
            <span>Kitty-fy Cat Litter</span>
          </span>
          <span className="about__doodle" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="64" height="64" fill="currentColor">
              <ellipse cx="20" cy="18" rx="7" ry="9" />
              <ellipse cx="34" cy="13" rx="7" ry="9" />
              <ellipse cx="47" cy="21" rx="7" ry="9" />
              <ellipse cx="52" cy="37" rx="6.5" ry="8" />
              <path d="M32 30c9 0 17 7 17 15s-7 11-17 11-17-3-17-11 8-15 17-15Z" />
            </svg>
          </span>
        </div>

        <div className="about__copy" data-reveal style={{ '--reveal-delay': '0.12s' }}>
          <span className="eyebrow">{aboutContent.eyebrow}</span>
          <h2>{aboutContent.title}</h2>
          <p className="about__lead">{aboutContent.body}</p>

          <ul className="about__list">
            {aboutContent.highlights.map((item, i) => (
              <li key={item.title} style={{ '--reveal-delay': `${0.16 + i * 0.09}s` }} data-reveal>
                <span className="about__icon">{ICONS[ICON_KEYS[i]]}</span>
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
