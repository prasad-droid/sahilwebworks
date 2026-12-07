import { useState } from 'react';
import { testimonials, testimonialsEmptyState, testimonialsContent } from '../data/sections.js';
import useReveal from '../hooks/useReveal.js';
import { Quote } from 'lucide-react';
import '../styles/Testimonials.css';

export default function Testimonials() {
  const ref = useReveal();
  const [index, setIndex] = useState(0);
  const hasReviews = testimonials.length > 0;

  if (!hasReviews) {
    return (
      <section id="testimonials" className="section section--white testimonials" ref={ref}>
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <span className="eyebrow">Testimonials</span>
            <h2>{testimonialsContent.title}</h2>
          </div>

          <div className="testimonials__empty" data-reveal>
            <span className="testimonials__quote-mark" aria-hidden="true">
              <Quote size={40} />
            </span>
            <h3>{testimonialsEmptyState.title}</h3>
            <p>{testimonialsEmptyState.text}</p>
          </div>
        </div>
      </section>
    );
  }

  // Carousel implementation for published testimonials.
  const safeIndex = Math.min(index, testimonials.length - 1);
  const current = testimonials[safeIndex];

  const goTo = (next) => setIndex((i) => (i + next + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="section section--white testimonials" ref={ref}>
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Testimonials</span>
          <h2>{testimonialsContent.title}</h2>
        </div>

        <div className="testimonials__carousel" data-reveal>
          <div
            className="testimonials__track"
            style={{ transform: `translateX(-${safeIndex * 100}%)` }}
          >
            {testimonials.map((item) => (
              <figure key={item.name} className="testimonials__slide">
                <blockquote>{item.review}</blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  <small>{item.company}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
