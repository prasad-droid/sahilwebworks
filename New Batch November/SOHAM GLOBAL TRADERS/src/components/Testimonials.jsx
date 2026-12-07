import { MessageCircle } from 'lucide-react';
import { waLink } from '../data/site';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section--offwhite">
      <div className="container">
        <div className="testimonials__invite" data-reveal>
          <span className="eyebrow">Testimonials</span>
          <h2>Buyers We Are Proud To Work With</h2>
          <p className="section-lead">
            Every successful order begins with a conversation. If you are a retailer, boutique or
            gifting brand planning a cotton bag range, we would love to hear about your requirements.
          </p>
          <a className="btn btn--primary" href={waLink()} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" />
            <span>Start The Conversation</span>
          </a>
        </div>
      </div>
    </section>
  );
}
