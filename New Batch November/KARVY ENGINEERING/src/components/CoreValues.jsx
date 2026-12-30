const values = [
  {
    title: 'Quality Without Compromise',
    description: 'We hold every product to a high standard of quality and performance.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden="true">
        <path d="M9 12.75 11.25 15 15 9.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 3.5 19 6.5V11c0 4.5-3 7.5-7 9.5-4-2-7-5-7-9.5V6.5l7-3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Integrity and Transparency',
    description: 'We believe in honest communication and trustworthy business relationships.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden="true">
        <path d="M7 10.5 2.5 7 7 3.5M17 10.5 21.5 7 17 3.5M7 3.5h3a4 4 0 0 1 0 8H7M17 3.5h-3a4 4 0 0 0 0 8h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7.5 14.5 10 17 7.5 19.5M16.5 14.5 14 17 16.5 19.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Innovation and Continuous Improvement',
    description: 'We keep improving our solutions to meet evolving customer needs.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden="true">
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.9.7 1.5 1.3 1.5 2.6V17h4v-.5c0-1.3.6-1.9 1.5-2.6A6 6 0 0 0 12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Commitment to Timely Delivery',
    description: 'We value your time and work with a strong commitment to dependable delivery.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

function CoreValues() {
  return (
    <section className="section section--white values" id="values" aria-labelledby="values-heading">
      <div className="container">
        <div className="section__header section__header--center reveal">
          <p className="section__eyebrow section__eyebrow--center">
            <span className="section__eyebrow-line" aria-hidden="true" />
            Core Values
            <span className="section__eyebrow-line" aria-hidden="true" />
          </p>
          <h2 className="section__heading" id="values-heading">
            What <span className="text-accent">Drives Us</span>
          </h2>
          <p className="section__lead">
            Our values guide every product we deliver and every relationship we build.
          </p>
        </div>

        <div className="values__grid">
          {values.map((value, index) => (
            <article className="value-card reveal" key={value.title}>
              <div className="value-card__icon-wrap">
                <span className="value-card__icon">{value.icon}</span>
              </div>
              <span className="value-card__number">0{index + 1}</span>
              <h3 className="value-card__title">{value.title}</h3>
              <p className="value-card__desc">{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CoreValues
