import Reveal from './Reveal';
import TESTIMONIALS from '../data/testimonials';
import '../styles/testimonials.css';

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonials() {
  const hasTestimonials = TESTIMONIALS.length > 0;

  return (
    <section id="testimonials" className="testimonials section" aria-label="Testimonials">
      <div className="container">
        <Reveal className="section-heading">
          <span className="section__eyebrow">Testimonials</span>
          <h2 className="section__title">Trusted by Customers. Built on Quality.</h2>
        </Reveal>

        {hasTestimonials ? (
          <div className="testimonials__grid">
            {TESTIMONIALS.map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={index * 0.12} className="testimonial-reveal">
                <article className="testimonial-card">
                  <svg
                    className="testimonial-card__mark"
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6.5v-6.5H5.5c0-1.84 1-3.34 2.83-3.83L7.17 6zm11 0A5.17 5.17 0 0 0 13 11.17V18h6.5v-6.5h-3c0-1.84 1-3.34 2.83-3.83L18.17 6z" />
                  </svg>
                  <p className="testimonial-card__quote">{testimonial.quote}</p>
                  <div className="testimonial-card__author">
                    {testimonial.avatar ? (
                      <img
                        className="testimonial-card__avatar"
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        loading="lazy"
                      />
                    ) : (
                      <span className="testimonial-card__avatar" aria-hidden="true">
                        {getInitials(testimonial.name)}
                      </span>
                    )}
                    <div>
                      <strong>{testimonial.name}</strong>
                      {testimonial.role ? <small>{testimonial.role}</small> : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="testimonial-placeholder">
            <div className="testimonial-placeholder__icon">
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h3>Customer Stories Coming Soon</h3>
            <p>
              We are gathering genuine stories from customers who trust our natural food
              products. Real reviews will appear here once they are available.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
