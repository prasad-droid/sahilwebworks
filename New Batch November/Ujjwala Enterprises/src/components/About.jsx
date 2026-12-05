import { BadgeCheck, Truck, Handshake } from 'lucide-react'
import '../styles/about.css'

const VALUES = [
  {
    icon: BadgeCheck,
    title: 'Quality Sourcing',
    text: 'Products selected with close attention to grade, cleanliness and consistency.',
  },
  {
    icon: Truck,
    title: 'Reliable Supply Coordination',
    text: 'Coordinated sourcing and dispatch planning for dependable bulk supply.',
  },
  {
    icon: Handshake,
    title: 'Customer-Focused Service',
    text: 'Requirements first — clear communication and long-term business relationships.',
  },
]

export default function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-heading">
      <div className="container about__grid">
        <figure className="about__media" data-reveal>
          <img
            src="/images/about-indian-farmers.webp"
            alt="Indian farmers gathering harvested grain, reflecting dependable agricultural sourcing"
            loading="lazy"
            decoding="async"
            width="700"
            height="560"
          />
          <figcaption className="about__badge">
            <strong>Global Trade</strong>
            <span>Indian sourcing strength</span>
          </figcaption>
        </figure>

        <div className="about__body" data-reveal style={{ transitionDelay: '120ms' }}>
          <p className="eyebrow">About Us</p>
          <h2 id="about-heading">Building Global Connections Through Quality Sourcing.</h2>
          <p>
            UJJWALA ENTERPRISES is an export-focused merchant trading company dedicated to
            sourcing and supplying quality agricultural commodities, rice and dehydrated onion
            powder for international markets.
          </p>
          <p>
            We work with reliable production and sourcing hubs to deliver consistent quality,
            export-grade packaging and dependable supply coordination for global B2B buyers.
          </p>
          <p>
            Our focus is on understanding buyer requirements, maintaining quality standards and
            building long-term business relationships through trust, transparency and reliable
            service.
          </p>

          <ul className="about__values">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="about__value-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
