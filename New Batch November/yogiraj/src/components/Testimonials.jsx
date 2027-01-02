import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import '../styles/Testimonials.css'

const placeholders = [
  {
    quote: 'Genuine parent feedback will be shared here soon. We look forward to hearing from families as their children explore Hindi and Marathi with YOGIRAJ.',
    label: 'Parent feedback space',
    meta: 'Your experience matters',
  },
  {
    quote: 'This space is reserved for real stories from parents about their child’s language-learning journey with YOGIRAJ.',
    label: 'Genuine reviews only',
    meta: 'No fictional testimonials',
  },
  {
    quote: 'Are you a YOGIRAJ parent? Your feedback can help other families understand the learning experience.',
    label: 'Share your experience',
    meta: 'Feedback welcome',
  },
]

export default function Testimonials() {
  useReveal()
  const [index, setIndex] = useState(0)

  const prev = () => setIndex((i) => (i - 1 + placeholders.length) % placeholders.length)
  const next = () => setIndex((i) => (i + 1) % placeholders.length)

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header centered reveal">
          <p className="section-label">Testimonials</p>
          <h2 className="section-heading">What <span className="highlight">Parents</span> Say</h2>
          <p className="section-subtext centered">
            We value honest feedback from families. This space is ready for genuine parent testimonials.
          </p>
        </div>

        <div className="testimonial-shell reveal">
          <button className="slider-btn slider-btn-prev" onClick={prev} aria-label="Previous testimonial">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>

          <div className="testimonial-card" aria-live="polite">
            <div className="testimonial-quote-mark" aria-hidden="true">“</div>
            <div className="testimonial-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <p className="testimonial-quote">{placeholders[index].quote}</p>
            <div className="testimonial-meta">
              <span className="testimonial-label">{placeholders[index].label}</span>
              <span className="testimonial-sub">{placeholders[index].meta}</span>
            </div>
          </div>

          <button className="slider-btn slider-btn-next" onClick={next} aria-label="Next testimonial">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>

        <div className="slider-dots reveal">
          {placeholders.map((_, i) => (
            <button
              key={i}
              className={`slider-dot ${i === index ? 'active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-pressed={i === index}
            />
          ))}
        </div>

        <p className="testimonial-note reveal">
          This testimonial area is ready to display genuine parent feedback, parent name, and location when available.
        </p>
      </div>
    </section>
  )
}
