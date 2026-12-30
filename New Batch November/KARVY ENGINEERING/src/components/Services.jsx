const services = [
  {
    title: 'Superior Quality Products',
    description:
      'Delivering quality-focused engineering products to meet customer requirements.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden="true">
        <path d="M12 3l2.9 5.88 6.5.94-4.7 4.58 1.1 6.47L12 17.77 6.2 20.87l1.1-6.47L2.6 9.82l6.5-.94L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'One-Stop Engineering Solutions',
    description:
      'Providing a range of pharmaceutical, industrial, electrical and engineering products.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Market Development',
    description:
      'Working towards building strong domestic and international business relationships.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3.5 12h17M12 3.5c2.5 2.5 4 5.2 4 8.5s-1.5 6-4 8.5c-2.5-2.5-4-5.2-4-8.5s1.5-6 4-8.5z" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    title: 'Customised Solutions',
    description:
      'Focusing on customer satisfaction and solutions based on individual requirements.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden="true">
        <path d="M12 3v3M12 18v3M4.22 7.22l2.12 2.12M17.66 16.66l2.12 2.12M3 12h3M18 12h3M4.22 16.78l2.12-2.12M17.66 7.34l2.12-2.12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
]

function Services() {
  return (
    <section className="section section--muted services" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section__header section__header--center reveal">
          <p className="section__eyebrow section__eyebrow--center">
            <span className="section__eyebrow-line" aria-hidden="true" />
            What We Do
            <span className="section__eyebrow-line" aria-hidden="true" />
          </p>
          <h2 className="section__heading" id="services-heading">
            Engineering Solutions <span className="text-accent">That Work for You</span>
          </h2>
          <p className="section__lead">
            From precision components to complete product supply, we support your business
            with dependable engineering solutions.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => (
            <article className="service-card reveal" key={service.title}>
              <div className="service-card__top">
                <span className="service-card__number">0{index + 1}</span>
                <div className="service-card__icon">{service.icon}</div>
              </div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>
              <div className="service-card__line" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
