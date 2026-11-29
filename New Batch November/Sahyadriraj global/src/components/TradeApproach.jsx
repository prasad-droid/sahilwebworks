import { FileText, Handshake, MessagesSquare, PackageCheck, Search } from 'lucide-react'
import { approach } from '../data/content.js'

const iconMap = { Search, MessagesSquare, FileText, PackageCheck, Handshake }

function TradeApproach() {
  return (
    <section className="section approach-section" id="approach" aria-labelledby="approach-title">
      <div className="container">
        <div className="section-heading section-heading-center" data-reveal>
          <p className="eyebrow">How We Work</p>
          <h2 id="approach-title" className="section-title">A Structured Approach <em>to Global Trade.</em></h2>
          <p className="section-subtitle">Clear steps, honest communication and careful coordination at every stage.</p>
        </div>

        <ol className="approach-timeline">
          {approach.map((step, index) => {
            const Icon = iconMap[step.icon]
            return (
              <li className="approach-step" key={step.title} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
                <span className="approach-node" aria-hidden="true"><Icon size={21} strokeWidth={1.6} /></span>
                <span className="approach-number">Step {String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default TradeApproach
