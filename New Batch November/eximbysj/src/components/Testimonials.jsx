/* ========================================
   Testimonials Component
   ======================================== */

import { testimonials, testimonialsEnabled } from '../data/testimonials';

const Testimonials = () => {
  // Hidden until genuine testimonials are supplied
  if (!testimonialsEnabled) return null;

  return (
    <section id="testimonials" className="testimonials section-padding" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="testimonials-heading">Building Relationships Through Trust</h2>
          <p>What our business partners say about working with EXIMBYSJ.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="testimonial-card">
              <div className="testimonial-rating">
                {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                  <span key={i} role="img" aria-label="star">★</span>
                ))}
              </div>
              <div className="testimonial-text">{testimonial.text}</div>
              <div className="testimonial-author">
                {testimonial.avatar ? (
                  <img src={testimonial.avatar} alt={testimonial.name} loading="lazy" decoding="async" />
                ) : (
                  <div style={{ width: '56px', height: '56px', background: '#e8e8e0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {testimonial.name?.charAt(0)}
                  </div>
                )}
                <div className="testimonial-author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.company} · {testimonial.country}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;