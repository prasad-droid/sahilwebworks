import { Star, Quote, MessageSquareHeart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useReveal } from '../hooks/useReveal.js';
import './TestimonialsSection.css';

/**
 * Placeholder testimonial carousel.
 * No fake reviews or customer names are generated — the structure is ready
 * to be populated with genuine feedback once supplied by the business.
 */
const SLOTS = [0, 1, 2];

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const [ref, visible] = useReveal();

  return (
    <section className="testimonials section" aria-labelledby="testimonials-heading">
      <div className="container">
        <header className={`testimonials__header reveal${visible ? ' is-visible' : ''}`}>
          <p className="section-eyebrow">{t.testimonials.sub}</p>
          <h2 id="testimonials-heading" className="section-title">
            {t.testimonials.heading}
          </h2>
          <span className="section-divider" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </header>

        <ul className="testimonials__grid" ref={ref}>
          {SLOTS.map((i) => (
            <li
              key={i}
              className={`testimonials__card testimonials__card--placeholder reveal${
                visible ? ' is-visible' : ''
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
              aria-label={t.testimonials.placeholderTitle}
            >
              <Quote className="testimonials__quote" size={34} aria-hidden="true" />

              <div className="testimonials__stars" aria-label={`${t.testimonials.ratingLabel}: 0/5`}>
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} size={18} aria-hidden="true" />
                ))}
              </div>

              <p className="testimonials__text">{t.testimonials.placeholderText}</p>

              <div className="testimonials__person">
                <span className="testimonials__avatar" aria-hidden="true">
                  <MessageSquareHeart size={22} />
                </span>
                <div>
                  <strong className="testimonials__name">{t.testimonials.placeholderTitle}</strong>
                  <span className="testimonials__badge">{t.testimonials.placeholderBadge}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
