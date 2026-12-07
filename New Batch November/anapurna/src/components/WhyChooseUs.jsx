import { Home, Zap, Layers, ChefHat, Users, Smile } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useReveal } from '../hooks/useReveal.js';
import './WhyChooseUs.css';

/**
 * Six reason-to-buy cards. Icons are indexed from lucide so the markup
 * stays declarative and the copy stays in the translation file.
 */
const ICON_KEYS = [
  'home', // घरगुती चव
  'zap', // झटपट तयारी
  'layers', // विविध उत्पादने
  'chef-hat', // सोयीस्कर वापर
  'users', // प्रत्येकासाठी उपयुक्त
  'smile', // ग्राहकांचे समाधान
];

const ICONS = { home: Home, zap: Zap, layers: Layers, 'chef-hat': ChefHat, users: Users, smile: Smile };

export default function WhyChooseUs() {
  const { t } = useLanguage();
  const [ref, visible] = useReveal();

  return (
    <section id="why-us" className="why section" aria-labelledby="why-heading">
      <div className="container">
        <header className={`why__header reveal${visible ? ' is-visible' : ''}`}>
          <p className="section-eyebrow section-eyebrow--light">{t.why.sub}</p>
          <h2 id="why-heading" className="section-title section-title--light">
            {t.why.heading}
          </h2>
          <span className="section-divider section-divider--light" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </header>

        <ul className="why__grid" ref={ref}>
          {t.why.items.map((item, i) => {
            const Icon = ICONS[ICON_KEYS[i]] ?? Home;
            return (
              <li
                key={item.title}
                className={`why__card reveal${visible ? ' is-visible' : ''}`}
                style={{ transitionDelay: `${(i % 3) * 100 + Math.floor(i / 3) * 70}ms` }}
              >
                <span className="why__index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="why__icon" aria-hidden="true">
                  <Icon size={26} strokeWidth={1.9} />
                </span>
                <h3 className="why__title">{item.title}</h3>
                <p className="why__desc">{item.desc}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
