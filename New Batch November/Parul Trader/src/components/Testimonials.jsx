import './Testimonials.css';

function Testimonials() {
  return (
    <section className="testimonials section" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="testimonials-header reveal">
          <p className="section-label">
            <span>Testimonials</span>
          </p>
          <h2 className="section-heading" id="testimonials-heading">
            Trusted Relationships,
            <span className="heading-accent"> Satisfied Customers</span>
          </h2>
          <p className="section-intro testimonials-intro">
            The trust of our customers is at the heart of our trading business.
          </p>
        </div>

        <div className="testimonials-layout reveal reveal-delay-1">
          <article className="testimonial-card">
            <div className="testimonial-quote-mark" aria-hidden="true">
              <svg viewBox="0 0 48 48" width="44" height="44" fill="currentColor">
                <path d="M14.4 10.2c-4.8 0-8.4 3.8-8.4 9.1 0 4.8 3.3 8.2 7.8 8.2 1 0 1.9-.1 2.6-.4-.5 3.1-2.8 6.1-6.7 8.4l3.2 4.1c7.2-4.1 11.1-10 11.1-17 0-7.4-3.8-12.4-9.6-12.4zm19.2 0c-4.8 0-8.4 3.8-8.4 9.1 0 4.8 3.3 8.2 7.8 8.2 1 0 1.9-.1 2.6-.4-.5 3.1-2.8 6.1-6.7 8.4l3.2 4.1c7.2-4.1 11.1-10 11.1-17 0-7.4-3.8-12.4-9.6-12.4z" />
              </svg>
            </div>
            <blockquote className="testimonial-quote">
              <p>Good quality products provided at reasonable rate.</p>
            </blockquote>
            <footer className="testimonial-footer">
              <span className="testimonial-line" aria-hidden="true"></span>
              <div className="testimonial-meta">
                <p className="testimonial-source">Customer Feedback</p>
                <p className="testimonial-business">For PARUL TRADERS</p>
              </div>
            </footer>
          </article>

          <div className="testimonials-note">
            <div className="testimonials-note-inner">
              <p className="testimonials-note-label">Built on Trust</p>
              <p className="testimonials-note-text">
                We value every relationship and continue to serve our customers with the same
                commitment to quality and fair dealing.
              </p>
              <div className="testimonials-note-signature">
                <span className="testimonials-note-name">PARUL TRADERS</span>
                <span className="testimonials-note-tagline">Quality and Trust</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
