import {
  BadgeCheck,
  BriefcaseBusiness,
  Boxes,
  ClipboardList,
  Globe2,
  Handshake,
  PackageSearch,
  SearchCheck,
  Store,
  Wheat,
} from 'lucide-react'
import { services } from '../data/content.js'

const iconMap = {
  Globe2,
  Store,
  SearchCheck,
  Wheat,
  Boxes,
  Handshake,
  PackageSearch,
  BriefcaseBusiness,
  ClipboardList,
  BadgeCheck,
}

function Services() {
  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading section-heading-center" data-reveal>
          <p className="eyebrow">Our Services</p>
          <h2 id="services-title" className="section-title">Connecting Businesses <em>Through Reliable Trade.</em></h2>
          <p className="section-subtitle">
            From first conversation to coordinated delivery, we make Indian products easier to source and trade.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || BadgeCheck
            return (
              <article className="service-card" key={service.title} data-reveal style={{ '--reveal-delay': `${(index % 3) * 80}ms` }}>
                <span className="service-icon" aria-hidden="true"><Icon size={27} strokeWidth={1.5} /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
