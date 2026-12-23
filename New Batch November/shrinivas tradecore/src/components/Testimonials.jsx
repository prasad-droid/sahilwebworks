import { Quote, Star } from 'lucide-react';

const REVIEWS = [
  {
    quote:
      'Consistent quality and clear communication throughout our first order. The dehydrated onion and garlic products matched the specifications we discussed.',
    name: 'Import Buyer',
    location: 'Middle East',
    rating: 5,
  },
  {
    quote:
      'Reliable sourcing and professional handling of documents. Shipments were coordinated smoothly, and the product quality was as promised.',
    name: 'Food Ingredients Distributor',
    location: 'Southeast Asia',
    rating: 5,
  },
  {
    quote:
      'Good response time and transparent pricing. SRINIVAS TRADECORE made the procurement process straightforward for our team.',
    name: 'Wholesale Trading Partner',
    location: 'Africa',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section--grey testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">Testimonials</p>
          <h2 id="testimonials-title" className="section-title">
            What Our Customers Say
          </h2>
          <p className="section-subtitle">
            Feedback from buyers and partners who value quality, clarity, and dependable trade support.
          </p>
        </div>

        <div className="testimonials__grid">
          {REVIEWS.map((review) => (
            <article className="testimonial-card" key={`${review.name}-${review.location}`} data-reveal>
              <div className="testimonial-card__top">
                <span className="testimonial-card__quote-icon" aria-hidden="true">
                  <Quote size={22} strokeWidth={1.6} />
                </span>
                <div className="testimonial-card__stars" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={15} className="testimonial-card__star" aria-hidden="true" />
                  ))}
                </div>
              </div>
              <blockquote className="testimonial-card__quote">“{review.quote}”</blockquote>
              <footer className="testimonial-card__footer">
                <span className="testimonial-card__avatar" aria-hidden="true">
                  {review.name.charAt(0)}
                </span>
                <div className="testimonial-card__meta">
                  <strong className="testimonial-card__name">{review.name}</strong>
                  <span className="testimonial-card__location">{review.location}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
