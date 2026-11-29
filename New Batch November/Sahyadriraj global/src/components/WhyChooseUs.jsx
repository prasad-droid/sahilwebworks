import {
  BadgeCheck,
  Eye,
  GitCommit,
  Globe2,
  Handshake,
  MapPinned,
  Sprout,
  UsersRound,
} from 'lucide-react'
import { reasons } from '../data/content.js'

const iconMap = { MapPinned, BadgeCheck, Handshake, Eye, UsersRound, Globe2, Sprout, GitCommit }

function WhyChooseUs() {
  return (
    <section className="section why-section" id="why-us" aria-labelledby="why-title">
      <div className="container">
        <div className="section-heading section-heading-center light" data-reveal>
          <p className="eyebrow">The SAHYADRIRAJ Difference</p>
          <h2 id="why-title" className="section-title">Why Partner With <em>SAHYADRIRAJ GLOBAL?</em></h2>
          <p className="section-subtitle">
            We combine regional knowledge, careful sourcing and a genuine long-term approach to trade.
          </p>
        </div>

        <div className="reasons-grid">
          {reasons.map((reason, index) => {
            const Icon = iconMap[reason.icon]
            return (
              <article className="reason-item" key={reason.title} data-reveal style={{ '--reveal-delay': `${(index % 4) * 70}ms` }}>
                <span className="reason-icon" aria-hidden="true"><Icon size={25} strokeWidth={1.5} /></span>
                <h3>{reason.title}</h3>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
