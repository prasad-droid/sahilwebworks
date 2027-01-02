import Reveal from "./Reveal.jsx";
import { IconQuote, IconWhatsApp } from "./Icons.jsx";
import { WA_LINK } from "../data/site.js";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials" aria-label="Testimonials">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow eyebrow--center eyebrow--green">
              <span className="eyebrow-line" aria-hidden="true" /> Testimonials
              <span className="eyebrow-mr" lang="mr">ग्राहक अभिप्राय</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="section-title">
              Building Long-Term <span className="text-gold">Business Relationships</span>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="testimonial-card">
            <span className="testimonial-quote-icon">
              <IconQuote size={44} />
            </span>
            <blockquote>
              At DIVATE NEXUS, we believe every successful trade relationship begins with trust.
            </blockquote>
            <p className="testimonial-sub">
              We are building our trade partnerships on quality, transparency and dependable
              coordination — and we look forward to sharing genuine feedback from our buyers as
              those relationships grow.
            </p>
            <div className="testimonial-empty" aria-label="Customer stories coming soon">
              <span className="testimonial-empty-title">Customer stories — coming soon</span>
              <span>
                Verified buyer testimonials will be featured here once received from our trade
                partners.
              </span>
            </div>
            <a className="btn btn-gold" href={WA_LINK} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={18} /> Start a Conversation
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
