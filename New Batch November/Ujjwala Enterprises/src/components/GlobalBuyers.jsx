import { Globe, Warehouse, Factory, Sprout, ArrowRight } from 'lucide-react'
import { scrollToSection } from '../utils/scroll.js'
import '../styles/globalBuyers.css'

const BUYER_TYPES = [
  {
    icon: Globe,
    title: 'International Importers',
    text: 'Importers seeking consistent Indian agricultural products for their home markets.',
  },
  {
    icon: Warehouse,
    title: 'Bulk Distributors & Wholesalers',
    text: 'Volume buyers looking for dependable supply and trade-ready coordination.',
  },
  {
    icon: Factory,
    title: 'Food Processing Companies',
    text: 'Processors sourcing raw material and ingredient-grade commodities in bulk.',
  },
  {
    icon: Sprout,
    title: 'Global Agricultural Product Buyers',
    text: 'Buyers worldwide exploring reliable sourcing partnerships from India.',
  },
]

export default function GlobalBuyers() {
  return (
    <section className="buyers section" id="buyers" aria-labelledby="buyers-heading">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Who We Serve</p>
          <h2 id="buyers-heading">Connecting with Buyers Across Global Markets.</h2>
          <p className="section-head__sub">
            We aim to serve international businesses seeking reliable sourcing partners for
            agricultural commodities, rice and dehydrated onion powder.
          </p>
        </header>

        <div className="buyers__grid">
          {BUYER_TYPES.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              className="buyers__card"
              data-reveal
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="buyers__icon" aria-hidden="true">
                <Icon size={26} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="buyers__cta" data-reveal>
          <button type="button" className="btn btn--green" onClick={() => scrollToSection('contact')}>
            Discuss Your Requirements
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
