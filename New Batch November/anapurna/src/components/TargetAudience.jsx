import { Briefcase, BookOpen, Building2, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useReveal } from '../hooks/useReveal.js';
import './TargetAudience.css';

const AUDIENCE = [
  { icon: Briefcase, image: '/images/audience-woman.jpg', alt: { mr: 'स्वयंपाकघरात झटपट पदार्थ तयार करणारी काम करणारी महिला', en: 'A working woman preparing a quick meal in the kitchen' } },
  { icon: BookOpen, image: '/images/audience-students.jpg', alt: { mr: 'अभ्यास करणारे विद्यार्थी', en: 'Students studying together' } },
  { icon: Building2, image: '/images/audience-professional.jpg', alt: { mr: 'संगणकावर काम करणारा व्यावसायिक', en: 'A professional working on a laptop' } },
  { icon: Users, image: '/images/audience-family.jpg', alt: { mr: 'एकत्र वेळ घालवणारे कुटुंब', en: 'A family spending time together' } },
];

export default function TargetAudience() {
  const { t, pick, lang } = useLanguage();
  const [ref, visible] = useReveal();

  return (
    <section className="audience section" aria-labelledby="audience-heading">
      <div className="container">
        <header className={`audience__header reveal${visible ? ' is-visible' : ''}`}>
          <p className="section-eyebrow">{t.audience.sub}</p>
          <h2 id="audience-heading" className="section-title">
            {t.audience.heading}
          </h2>
          <span className="section-divider" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </header>

        <ul className="audience__grid" ref={ref}>
          {t.audience.items.map((item, i) => {
            const Icon = AUDIENCE[i].icon;
            return (
              <li
                key={item.title}
                className={`audience__card reveal${visible ? ' is-visible' : ''}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="audience__media">
                  <img
                    src={AUDIENCE[i].image}
                    alt={pick(AUDIENCE[i].alt)}
                    width="700"
                    height="560"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="audience__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                </div>
                <div className="audience__body">
                  <h3 className="audience__title" lang={lang}>
                    {item.title}
                  </h3>
                  <p className="audience__desc">{item.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
