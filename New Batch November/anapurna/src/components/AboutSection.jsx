import { CheckCircle2, HeartHandshake, Leaf, Timer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useReveal } from '../hooks/useReveal.js';
import './AboutSection.css';

const ICONS = [Leaf, Timer, HeartHandshake];

export default function AboutSection() {
  const { t, lang } = useLanguage();
  const [ref, visible] = useReveal();

  return (
    <section id="about" className="about section" aria-labelledby="about-heading">
      <div className="about__inner container" ref={ref}>
        <div className={`about__media reveal${visible ? ' is-visible' : ''}`}>
          <div className="about__image-wrap">
            <img
              src="/images/about-kitchen.jpg"
              alt={t.about.imageAlt}
              width="1400"
              height="2100"
              loading="lazy"
              decoding="async"
            />
            <span className="about__image-badge" aria-hidden="true">
              100% घरगुती
            </span>
          </div>
          <div className="about__experience" aria-hidden="true">
            <strong>घरची चव</strong>
            <span>Homemade Taste</span>
          </div>
        </div>

        <div className={`about__content reveal reveal--right${visible ? ' is-visible' : ''}`}>
          <p className="section-eyebrow">{t.about.sub}</p>
          <h2 id="about-heading" className="section-title">
            {t.about.heading}
          </h2>

          <p className="about__welcome">{t.about.welcome}</p>
          <p className="about__text">{t.about.p1}</p>
          <p className="about__text">{t.about.p2}</p>
          <p className="about__text">{t.about.p3}</p>
          <p className="about__text about__text--accent">{t.about.p4}</p>

          <ul className="about__points">
            {t.about.points.map((point, i) => {
              const Icon = ICONS[i] ?? CheckCircle2;
              return (
                <li key={point} className="about__point">
                  <span className="about__point-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Decorative marquee strip with both taglines */}
      <div className="about__strip" aria-hidden="true">
        <div className="about__strip-track">
          {[0, 1].map((n) => (
            <span key={n} className="about__strip-group">
              <span>{t.hero.tagline}</span>
              <span className="about__strip-dot">◆</span>
              <span>{t.hero.taglineAlt}</span>
              <span className="about__strip-dot">◆</span>
              <span lang="mr">{lang === 'mr' ? 'घरगुती · झटपट · विश्वासार्ह' : 'Homemade · Quick · Trusted'}</span>
              <span className="about__strip-dot">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
