import '../styles/businessApproach.css'

const STEPS = [
  {
    title: 'Understand Buyer Requirements',
    text: 'Products, volumes, quality expectations and timelines.',
  },
  {
    title: 'Identify Suitable Products',
    text: 'Options matched to your specifications and use case.',
  },
  {
    title: 'Coordinate Sourcing & Quality Verification',
    text: 'Sourcing with verification for batch consistency.',
  },
  {
    title: 'Discuss Packaging & Bulk Requirements',
    text: 'Packaging formats and volumes agreed upfront.',
  },
  {
    title: 'Coordinate Supply & Build Long-Term Partnerships',
    text: 'Reliable follow-through and continued partnership.',
  },
]

export default function BusinessApproach() {
  return (
    <section className="approach section" id="approach" aria-labelledby="approach-heading">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Our Business Approach</p>
          <h2 id="approach-heading">From Sourcing to Global Supply.</h2>
        </header>

        <ol className="approach__timeline">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="approach__step"
              data-reveal
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              <span className="approach__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="approach__dot" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
