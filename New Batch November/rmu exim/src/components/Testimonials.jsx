import './Testimonials.css';

const testimonials = [
  // Add genuine testimonials here when available.
  // {
  //   quote: "Verified customer feedback...",
  //   name: "Customer Name",
  //   company: "Company Name",
  //   location: "City, Country",
  // }
];

export default function Testimonials() {
  return (
    <section className="testimonials section" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="section-header center reveal">
          <p className="section-label">Testimonials</p>
          <h2 className="section-heading" id="testimonials-heading">
            What Our <span className="gold">Customers Say</span>
          </h2>
          <p className="section-desc">
            We value genuine feedback from customers and business partners. Verified testimonials will be featured here
            as they are shared with RMU EXIM LLP.
          </p>
        </div>

        {testimonials.length > 0 ? (
          <div className="testimonials-grid">
            {testimonials.map((item, index) => (
              <article className="testimonial-card reveal" key={index}>
                <div className="testimonial-quote-mark" aria-hidden="true">“</div>
                <p className="testimonial-quote">{item.quote}</p>
                <div className="testimonial-author">
                  <p className="testimonial-name">{item.name}</p>
                  <p className="testimonial-meta">
                    {[item.company, item.location].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="testimonial-placeholder reveal">
            <div className="testimonial-placeholder-inner">
              <div className="testimonial-quote-mark" aria-hidden="true">“</div>
              <p className="testimonial-placeholder-title">Genuine testimonials coming soon</p>
              <p className="testimonial-placeholder-text">
                RMU EXIM LLP will publish verified customer feedback in this space. We do not display fabricated reviews
                or ratings.
              </p>
              <div className="testimonial-placeholder-lines" aria-hidden="true">
                <span></span>
                <span></span>
              </div>
              <div className="testimonial-placeholder-author">
                <span className="testimonial-placeholder-avatar"></span>
                <div className="testimonial-placeholder-author-lines">
                  <span className="line-name"></span>
                  <span className="line-meta"></span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
