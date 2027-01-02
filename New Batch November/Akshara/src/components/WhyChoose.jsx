import Reveal, { SectionHeading } from './Reveal'
import Icon from './Icons'

const POINTS = [
  {
    icon: 'shield',
    title: 'Quality-Focused Products',
    text: 'A focus on quality textile products for domestic and international buyers.',
  },
  {
    icon: 'tag',
    title: 'Competitive Pricing',
    text: 'Working towards competitive pricing for customer requirements.',
  },
  {
    icon: 'handshake',
    title: 'Trusted Partnerships',
    text: 'Building dependable business relationships with buyers and business partners.',
  },
  {
    icon: 'users',
    title: 'Multiple Buyer Segments',
    text: 'Welcoming importers, wholesalers, distributors, retailers, hotels and garment businesses.',
  },
  {
    icon: 'pin',
    title: 'Indian Textile Sourcing',
    text: 'Connecting Indian manufacturers with domestic and international customers.',
  },
  {
    icon: 'heart',
    title: 'Customer-Focused Approach',
    text: 'Understanding buyer requirements and facilitating business enquiries.',
  },
]

export default function WhyChoose() {
  return (
    <section className="section section--navy why-section">
      <div className="container">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Your Trusted Textile Business Partner"
          text="Why buyers choose AKSHARA NOVAA EXIM for Terry Towels and Ladies Garments."
        />
        <div className="why-grid">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 100}>
              <article className="why-card">
                <span className="why-icon">
                  <Icon name={p.icon} size={24} />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
