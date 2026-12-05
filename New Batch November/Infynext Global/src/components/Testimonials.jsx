import { ASSETS } from '../data/assets.js';
import { testimonials, testimonialsEmptyState } from '../data/sections.js';
import useReveal from '../hooks/useReveal.js';
import '../styles/Testimonials.css';

function Stars({ rating = 0 }) {
  return (
    <div className="stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={n <= rating ? 'is-on' : ''}
        >
          <path
            d="M12 3.6 14.3 9l5.7.5-4.3 3.8 1.3 5.6L12 16l-5 2.9 1.3-5.6L4 9.5 9.7 9 12 3.6Z"
            fill={n <= rating ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useReveal();
  const hasReviews = testimonials.length > 0;

  return (
    <section id="testimonials" className="section section--white testimonials" ref={ref}>
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Testimonials</span>
          <h2>What pet owners say</h2>
        </div>

        {hasReviews ? (
          <ul className="testimonials__list">
            {testimonials.map((item, i) => (
              <li
                key={item.name}
                className="testimonials__card"
                data-reveal
                style={{ '--reveal-delay': `${i * 0.09}s` }}
              >
                <Stars rating={item.rating} />
                <p className="testimonials__text">“{item.review}”</p>
                <div className="testimonials__person">
                  {item.photo ? (
                    <img src={item.photo} alt="" width="52" height="52" loading="lazy" />
                  ) : (
                    <span className="testimonials__avatar" aria-hidden="true">
                      {item.name.charAt(0)}
                    </span>
                  )}
                  <span>
                    <strong>{item.name}</strong>
                    <small>Verified customer</small>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="testimonials__empty" data-reveal>
            <div className="testimonials__empty-media">
              <img
                src={ASSETS.catStairs}
                alt="A cat sitting on a sunlit staircase at home"
                width="720"
                height="900"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="testimonials__empty-copy">
              <span className="testimonials__quote" aria-hidden="true">
                <svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.4 6C6.4 7.6 4.6 10.3 4.6 13.6c0 2.6 1.6 4.4 3.8 4.4 2 0 3.5-1.5 3.5-3.4 0-1.9-1.3-3.3-3.1-3.3-.3 0-.6 0-.8.1.4-1.6 1.7-3 3.4-4L9.4 6Zm9 0c-3 1.6-4.8 4.3-4.8 7.6 0 2.6 1.6 4.4 3.8 4.4 2 0 3.5-1.5 3.5-3.4 0-1.9-1.3-3.3-3.1-3.3-.3 0-.6 0-.8.1.4-1.6 1.7-3 3.4-4L18.4 6Z" />
                </svg>
              </span>

              <h3>{testimonialsEmptyState.title}</h3>
              <p>{testimonialsEmptyState.text}</p>

              <div className="testimonials__stars-note" aria-hidden="true">
                <Stars rating={0} />
                <span>No ratings published yet</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
