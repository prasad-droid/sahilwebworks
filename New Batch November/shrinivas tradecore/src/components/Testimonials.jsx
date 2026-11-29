import { MessageSquareQuote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section--grey testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">Testimonials</p>
          <h2 id="testimonials-title" className="section-title">
            Partner Feedback
          </h2>
        </div>

        <div className="testimonials__placeholder" data-reveal>
          <span className="testimonials__icon" aria-hidden="true">
            <MessageSquareQuote size={30} strokeWidth={1.4} />
          </span>
          <h3>Verified customer reviews will appear here.</h3>
          <p>
            We believe in sharing only genuine feedback. Once testimonials are provided and confirmed by our
            partners, they will be published in this space.
          </p>
        </div>
      </div>
    </section>
  );
}
