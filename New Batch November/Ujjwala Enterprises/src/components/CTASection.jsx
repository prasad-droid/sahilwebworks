import { ArrowRight, MessageCircle } from 'lucide-react'
import { scrollToSection } from '../utils/scroll.js'
import { whatsappLink } from '../utils/whatsapp.js'
import '../styles/cta.css'

export default function CTASection() {
  return (
    <section className="cta" id="cta" aria-labelledby="cta-heading">
      <div className="cta__media" aria-hidden="true">
        <img
          src="/images/cta-agricultural-harvest.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="container cta__content" data-reveal>
        <p className="eyebrow eyebrow--gold">Let's Talk Trade</p>
        <h2 id="cta-heading">Looking for a Reliable Agricultural Sourcing Partner?</h2>
        <p>
          Connect with UJJWALA ENTERPRISES for agricultural commodities, rice and dehydrated
          onion powder. Share your requirements and let us explore business opportunities
          together.
        </p>
        <div className="cta__actions">
          <button type="button" className="btn btn--gold" onClick={() => scrollToSection('contact')}>
            Request a Quote
            <ArrowRight size={17} aria-hidden="true" />
          </button>
          <a
            className="btn btn--ghost"
            href={whatsappLink(
              'Hello Ujjwala Enterprises, I would like to discuss a bulk sourcing requirement.',
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Contact Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
