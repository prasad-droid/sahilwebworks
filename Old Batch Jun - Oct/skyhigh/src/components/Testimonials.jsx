import { useState } from 'react';
import { Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/sections.css';

const shuffle = (items) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const Testimonials = () => {
  const { t } = useLanguage();
  const reviews = t('testimonials.items');
  const [featuredIndices] = useState(() => shuffle(reviews.map((_, index) => index)).slice(0, 6));
  const featuredReviews = featuredIndices.map((index) => reviews[index]).filter(Boolean);

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <div className="section-header">
          <h2>{t('testimonials.sectionTitle')}</h2>
          <p>{t('testimonials.sectionSubtitle')}</p>
        </div>
        <div className="testimonials-grid">
          {featuredReviews.map((review) => (
            <div key={review.name} className="testimonial-card">
              <div className="testimonial-top">
                <div className="testimonial-stars" aria-label={t('testimonials.starsAria', { rating: review.rating })}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      size={16}
                      fill={index < review.rating ? 'currentColor' : 'none'}
                      strokeWidth={index < review.rating ? 0 : 1.5}
                    />
                  ))}
                </div>
                <Quote className="testimonial-quote-icon" size={28} aria-hidden="true" />
              </div>
              <p className="testimonial-text">{review.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden="true">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="testimonial-name">{review.name}</p>
                  <p className="testimonial-role">
                    {review.role} &middot; {review.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
