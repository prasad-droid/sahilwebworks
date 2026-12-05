import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/testimonials.css';

// Placeholder testimonials — clearly marked as samples until real client reviews are provided
const TESTIMONIALS = [
  {
    id: 1,
    name: 'Partner from UAE',
    company: 'Exporting Buyer',
    text: 'Ridhan EXIM supported our agricultural export requirements with consistent quality and dependable documentation. Their team handled everything smoothly from sourcing to final delivery.',
    sample: true,
  },
  {
    id: 2,
    name: 'Partner from Europe',
    company: 'Import Buyer',
    text: 'Working with Ridhan EXIM felt like managing a trusted in-house team. Professional communication, transparent pricing and products that exceeded our quality expectations.',
    sample: true,
  },
  {
    id: 3,
    name: 'Partner from USA',
    company: 'Distribution Client',
    text: 'Their non-agricultural sourcing and customised product solutions opened new opportunities for our retail brand. Highly responsive and detail-oriented throughout the entire process.',
    sample: true,
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);
  const sliderRef = useRef(null);

  useEffect(() => setIsMounted(true), []);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % Math.max(TESTIMONIALS.length, 1));
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + Math.max(TESTIMONIALS.length, 1)) % Math.max(TESTIMONIALS.length, 1));
  }, []);

  useEffect(() => {
    const handleTouchStart = (e) => setTouchStartX(e.touches[0].clientX);
    const handleTouchEnd = (e) => {
      setTouchEndX(e.changedTouches[0].clientX);
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) next();
        else prev();
      }
    };
    const el = sliderRef.current;
    if (el) {
      el.addEventListener('touchstart', handleTouchStart, { passive: true });
      el.addEventListener('touchend', handleTouchEnd, { passive: true });
    }
    return () => {
      if (el) {
        el.removeEventListener('touchstart', handleTouchStart);
        el.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, [touchStartX, next, prev]);

  return (
    <section id="testimonials" className={`testimonials section section-white reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Testimonials</span>
          <h2>What Our Partners Say</h2>
          <p>Feedback from our global trading partners and clients.</p>
        </div>

        <div className="carousel-wrap" ref={sliderRef}>
          <div className="track">
            {TESTIMONIALS.length === 0 ? (
              <div className="placeholder-card reveal">
                <div className="placeholder-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h4l-3-3 2.83-2.83L19 15v3a2 2 0 0 1 2 2z" />
                    <polyline points="7 9 11 13 17 9" />
                    <polyline points="7 15 11 17 17 15" />
                  </svg>
                </div>
                <h3>Partner testimonials coming soon</h3>
                <p>
                  We’re collecting feedback from our valued trading partners. This carousel is ready to display
                  real testimonials as they are shared. No reviews are displayed until provided by our clients.
                </p>
              </div>
            ) : (
              TESTIMONIALS.map((t, i) => (
                <div key={t.id || i} className={`testimonial-card${i === activeIndex ? ' active' : ''}`}>
                  {t.sample && <span className="testimonial-badge">Sample</span>}
                  {t.avatar ? (
                    <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                  ) : (
                    <div className="testimonial-avatar-initials">{t.name.charAt(0)}</div>
                  )}
                  <div className="testimonial-quote">
                    <span className="quote-mark">“</span>
                    <p>{t.text}</p>
                  </div>
                  <div className="testimonial-meta">
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.company || 'Global Partner'}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;


