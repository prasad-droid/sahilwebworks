import { MessageSquareQuote, ArrowRight } from 'lucide-react';
import '../styles/testimonials.css';

/**
 * No customer testimonials have been supplied, so this section shows an
 * invitation to connect with ARMA EXIM instead of fabricated reviews.
 * Replace this component with a real carousel once genuine reviews exist.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <header className="section-header" data-reveal>
          <span className="eyebrow">Testimonials</span>
          <h2 id="testimonials-title" className="section-title">
            What Our Clients Say
          </h2>
        </header>

        <div className="testimonials__invite" data-reveal>
          <span className="testimonials__icon" aria-hidden="true">
            <MessageSquareQuote size={30} strokeWidth={1.6} />
          </span>
          <div className="testimonials__body">
            <h3>Client experiences are coming soon</h3>
            <p>
              We are gathering genuine feedback from our business partners. In the meantime, we would
              be glad to connect you directly with ARMA EXIM to discuss your requirements.
            </p>
          </div>
          <a href="#contact" className="btn btn--navy">
            Connect With Us <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
