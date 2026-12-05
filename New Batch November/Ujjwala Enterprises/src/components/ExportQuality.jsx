import { ClipboardCheck, PackageCheck, MapPinned, Boxes } from 'lucide-react'
import '../styles/quality.css'

const FOCUS_AREAS = [
  {
    icon: ClipboardCheck,
    title: 'Quality Verification',
    text: 'Product quality verification and batch consistency checks coordinated through every order.',
  },
  {
    icon: PackageCheck,
    title: 'Export-Suitable Packaging',
    text: 'Packaging and handling selected to protect product integrity through international transit.',
  },
  {
    icon: MapPinned,
    title: 'Reliable Sourcing',
    text: 'We work with dependable production and sourcing hubs to support consistent supply.',
  },
  {
    icon: Boxes,
    title: 'Bulk Order Coordination',
    text: 'Dedicated support for buyer enquiries and structured coordination of bulk orders.',
  },
]

export default function ExportQuality() {
  return (
    <section className="quality section" id="quality" aria-labelledby="quality-heading">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Quality &amp; Export Focus</p>
          <h2 id="quality-heading">Committed to Quality. Prepared for Global Markets.</h2>
          <p className="section-head__sub">
            At UJJWALA ENTERPRISES, we understand the importance of quality and dependable
            supply in international agricultural trade.
          </p>
        </header>

        <div className="quality__grid">
          {FOCUS_AREAS.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              className="quality__card"
              data-reveal
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="quality__icon" aria-hidden="true">
                <Icon size={28} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
