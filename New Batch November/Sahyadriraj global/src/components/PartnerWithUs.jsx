import { ArrowUpRight, Globe2, Handshake, Store } from 'lucide-react'
import { scrollToSection } from '../utils/scroll.js'

const cards = [
  {
    icon: Globe2,
    title: 'For International Buyers',
    description: 'Discover Indian products, regional specialties and sourcing support for your market.',
    points: ['Product information & quotations', 'Bulk supply coordination'],
  },
  {
    icon: Store,
    title: 'For Domestic Buyers',
    description: 'Connect with producers and products from across India for your business needs.',
    points: ['Wholesale & distribution', 'Regional product sourcing'],
  },
  {
    icon: Handshake,
    title: 'For Suppliers & Business Partners',
    description: 'Bring your products and capabilities to a wider network of trade opportunities.',
    points: ['Supplier relationships', 'Long-term collaboration'],
  },
]

function PartnerWithUs() {
  return (
    <section className="section partner-section" id="partner" aria-labelledby="partner-title">
      <div className="container">
        <div className="section-heading section-heading-center" data-reveal>
          <p className="eyebrow">Partner With Us</p>
          <h2 id="partner-title" className="section-title">Let&apos;s Build Global <em>Business Connections.</em></h2>
          <p className="section-subtitle">
            We welcome farmers, manufacturers, suppliers, exporters, importers, wholesalers, distributors,
            retailers and international buyers to connect with SAHYADRIRAJ GLOBAL.
          </p>
        </div>

        <div className="partner-grid">
          {cards.map((card, index) => {
            const Icon = card.icon
            return (
              <article className="partner-card" key={card.title} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
                <span className="partner-icon" aria-hidden="true"><Icon size={27} strokeWidth={1.5} /></span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <ul>
                  {card.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            )
          })}
        </div>

        <div className="partner-cta" data-reveal>
          <a className="button button-gold" href="#contact" onClick={(event) => { event.preventDefault(); scrollToSection('contact') }}>
            Start a Partnership <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default PartnerWithUs
