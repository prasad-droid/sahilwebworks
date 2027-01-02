import React from 'react';
import Reveal from './Reveal';
import { COMPANY, whatsappLink } from '../data/content';

/* No customer testimonials are shown until genuine feedback is supplied by the business.
   This section carries a professional brand statement instead of invented reviews. */
export default function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow-line" aria-hidden="true" /> Testimonials
          </p>
          <h2>Building Relationships Through Trust</h2>
        </Reveal>

        <Reveal>
          <figure className="brand-quote">
            <blockquote>
              <p>
                &ldquo;Blossom Bharat Global Trade is built on quality-conscious sourcing, transparent
                communication and dependable relationships. We are establishing our presence with
                domestic and international buyers — and we invite you to be among our first
                partners.&rdquo;
              </p>
            </blockquote>
            <figcaption>
              <strong>{COMPANY.name}</strong>
              <span>{COMPANY.tagline}</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={120}>
          <div className="testimonial-cta">
            <p>Start a conversation about your sourcing requirement today.</p>
            <a
              className="btn btn-terracotta"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
