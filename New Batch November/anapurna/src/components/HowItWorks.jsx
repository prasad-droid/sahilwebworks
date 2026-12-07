import { ShoppingBasket, ClipboardCheck, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useReveal } from '../hooks/useReveal.js';
import './HowItWorks.css';

const STEPS = [
  {
    icon: ShoppingBasket,
    image: '/images/step-choose.jpg',
    alt: { mr: 'विविध मसाले आणि प्रिमिक्स निवडण्यासाठी', en: 'A selection of spices and premix ingredients' },
  },
  {
    icon: ClipboardCheck,
    image: '/images/step-mix.jpg',
    alt: { mr: 'पॅकेटवरील सूचनांनुसार साहित्य मिसळणे', en: 'Mixing the ingredients as per pack instructions' },
  },
  {
    icon: UtensilsCrossed,
    image: '/images/step-enjoy.jpg',
    alt: { mr: 'कुटुंबसोबत चविष्ट पदार्थांचा आनंद घेणे', en: 'Enjoying delicious food together with family' },
  },
];

export default function HowItWorks() {
  const { t, pick, lang } = useLanguage();
  const [ref, visible] = useReveal();

  return (
    <section className="steps section" aria-labelledby="steps-heading">
      <div className="container">
        <header className={`steps__header reveal${visible ? ' is-visible' : ''}`}>
          <p className="section-eyebrow">{t.steps.sub}</p>
          <h2 id="steps-heading" className="section-title">
            {t.steps.heading}
          </h2>
          <span className="section-divider" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </header>

        <ol className="steps__grid" ref={ref}>
          {t.steps.items.map((step, i) => {
            const Icon = STEPS[i].icon;
            return (
              <li
                key={step.title}
                className={`steps__card reveal${visible ? ' is-visible' : ''}`}
                style={{ transitionDelay: `${i * 140}ms` }}
              >
                <div className="steps__media">
                  <img
                    src={STEPS[i].image}
                    alt={pick(STEPS[i].alt)}
                    width="700"
                    height="467"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="steps__number" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="steps__body">
                  <span className="steps__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <h3 className="steps__title" lang={lang}>
                    {step.title}
                  </h3>
                  <p className="steps__desc">{step.desc}</p>
                </div>

                {i < t.steps.items.length - 1 && (
                  <span className="steps__arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <p className="steps__note">
          {lang === 'mr'
            ? 'टीप: प्रत्येक उत्पादनासाठी अचूक तयार करण्यासाठीच्या सूचना लवकरच उपलब्ध होतील.'
            : 'Note: Product-specific preparation instructions will be available soon.'}
        </p>
      </div>
    </section>
  );
}
