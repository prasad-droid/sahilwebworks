import Reveal, { SectionHeading } from './Reveal'
import Icon from './Icons'

const SERVICES = [
  {
    icon: 'search',
    title: 'Textile Product Sourcing',
    text: 'Connecting buyers with Indian textile products according to their business requirements.',
  },
  {
    icon: 'box',
    title: 'Bulk Order Enquiries',
    text: 'Welcoming bulk purchase enquiries from wholesalers, retailers, distributors and international buyers.',
  },
  {
    icon: 'globe',
    title: 'Export Business Coordination',
    text: 'Facilitating communication and coordination for domestic and international product requirements.',
  },
  {
    icon: 'layers',
    title: 'Product Portfolio Presentation',
    text: 'Showcasing Terry Towels and Ladies Garments through an organised product catalogue.',
  },
  {
    icon: 'handshake',
    title: 'Buyer Relationship Development',
    text: 'Building long-term business relationships with customers and business partners.',
  },
]

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Our Services · सेवा"
          title="Our Business & Export Services"
          text="Professional coordination that helps Indian textile products reach the right buyers, at home and abroad."
        />
        <div className="service-grid">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 100}>
              <article className="service-card">
                <span className="service-icon">
                  <Icon name={s.icon} size={26} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            </Reveal>
          ))}
          <Reveal delay={200}>
            <article className="service-card service-card--cta">
              <h3>Have a requirement in mind?</h3>
              <p>Share your product, quantity and market — we will respond with catalogue details.</p>
              <a className="btn btn-gold btn-sm" href="#contact">
                Start an Enquiry <Icon name="arrow" size={15} />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
