import Reveal, { SectionHeading } from './Reveal'
import Icon from './Icons'
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from '../data/site'

// ─────────────────────────────────────────────────────────────
// No testimonials are published yet. Add genuine customer
// feedback to the TESTIMONIALS array below and this section
// will render cards automatically (name, company, location).
// Do not add invented reviews, names or ratings.
// ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  // {
  //   quote: '...',
  //   name: 'Verified customer name',
  //   company: 'Verified company name',
  //   location: 'City, Country',
  // },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials · ग्राहक अभिप्राय"
          title="Trusted Relationships, Lasting Partnerships"
          text="We are building long-term relationships with buyers and business partners across domestic and international markets."
        />

        {TESTIMONIALS.length > 0 ? (
          <div className="testimonial-grid">
            {TESTIMONIALS.map((t) => (
              <Reveal key={t.name}>
                <figure className="testimonial-card">
                  <Icon name="quote" size={26} className="quote-icon" />
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    <span>
                      {t.company} · {t.location}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="testimonial-empty">
            <span className="testimonial-empty-icon">
              <Icon name="handshake" size={30} />
            </span>
            <h3>Customer feedback coming soon</h3>
            <p>
              Genuine testimonials from our buyers and partners will be featured here. Until then, we
              invite you to speak with us directly about your Terry Towel or Ladies Garment
              requirement.
            </p>
            <div className="hero-actions testimonial-actions">
              <a
                className="btn btn-teal"
                href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" size={16} /> Chat on WhatsApp
              </a>
              <a className="btn btn-outline" href="#contact">
                Share Your Requirement
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
