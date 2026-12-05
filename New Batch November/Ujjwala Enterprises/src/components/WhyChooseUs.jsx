import {
  ShieldCheck,
  MapPin,
  BadgeCheck,
  PackageCheck,
  Boxes,
  SlidersHorizontal,
  MessagesSquare,
  Handshake,
} from 'lucide-react'
import '../styles/whyChooseUs.css'

const REASONS = [
  {
    icon: ShieldCheck,
    title: 'Quality-Focused Sourcing',
    text: 'Quality and consistency sit at the centre of every sourcing decision.',
  },
  {
    icon: MapPin,
    title: 'Reliable Production & Sourcing Hubs',
    text: 'Connected with dependable production and sourcing regions.',
  },
  {
    icon: BadgeCheck,
    title: 'Consistent Product Quality',
    text: 'Close follow-up on specifications and batch-to-batch consistency.',
  },
  {
    icon: PackageCheck,
    title: 'Export-Suitable Packaging',
    text: 'Packaging and handling prepared for international transport.',
  },
  {
    icon: Boxes,
    title: 'Bulk Order Coordination',
    text: 'Structured coordination for container-scale and repeat bulk orders.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Customized Buyer Solutions',
    text: 'Supply planned around your specifications, volumes and schedules.',
  },
  {
    icon: MessagesSquare,
    title: 'Transparent Business Communication',
    text: 'Straightforward updates and honest timelines at every stage.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Business Relationships',
    text: 'Partnerships built on reliability, fairness and repeat business.',
  },
]

export default function WhyChooseUs() {
  return (
    <section
      className="why section"
      id="why-us"
      aria-labelledby="why-heading"
    >
      <div className="container">
        <header className="section-head section-head--light" data-reveal>
          <p className="eyebrow">Why Choose Us</p>
          <h2 id="why-heading">Why Partner With UJJWALA ENTERPRISES?</h2>
          <p className="section-head__sub">
            We focus on delivering quality products through dependable sourcing,
            export-suitable handling and customer-focused business coordination.
          </p>
        </header>

        <ul className="why__grid">
          {REASONS.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="why__item"
              data-reveal
              style={{ transitionDelay: `${(i % 4) * 90}ms` }}
            >
              <span className="why__icon" aria-hidden="true">
                <Icon size={26} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
