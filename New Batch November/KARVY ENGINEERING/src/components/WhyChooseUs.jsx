const reasons = [
  {
    title: 'Engineering-Focused Product Portfolio',
    text: 'A practical range of products built around real pharmaceutical and industrial needs.',
  },
  {
    title: 'Pharmaceutical & Industrial Solutions',
    text: 'Supporting machinery manufacturers, industrial buyers, and engineering businesses.',
  },
  {
    title: 'Focus on Quality and Reliability',
    text: 'We prioritize dependable products that help your operations run with confidence.',
  },
  {
    title: 'Customer-Oriented Approach',
    text: 'We listen, understand, and respond with solutions aligned to your requirements.',
  },
  {
    title: 'Cost-Effective Engineering Solutions',
    text: 'Delivering value through smart, reliable, and practical engineering choices.',
  },
  {
    title: 'Commitment to Customised Requirements',
    text: 'Ready to support specific needs with tailored products and solutions.',
  },
]

function WhyChooseUs() {
  return (
    <section className="section section--muted why" id="why-us" aria-labelledby="why-heading">
      <div className="container why__grid">
        <div className="why__media reveal">
          <div className="why__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80"
              alt="Industrial manufacturing environment with precision engineering equipment"
              className="why__image"
              loading="lazy"
              decoding="async"
            />
            <div className="why__image-overlay" aria-hidden="true" />
            <div className="why__stat">
              <span className="why__stat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" width="26" height="26">
                  <path d="M12 3l2.9 5.88 6.5.94-4.7 4.58 1.1 6.47L12 17.77 6.2 20.87l1.1-6.47L2.6 9.82l6.5-.94L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
              </span>
              <div>
                <p className="why__stat-title">Your Trusted Partner</p>
                <p className="why__stat-text">For engineering & industrial solutions</p>
              </div>
            </div>
          </div>
        </div>

        <div className="why__content reveal">
          <p className="section__eyebrow">
            <span className="section__eyebrow-line" aria-hidden="true" />
            Why Choose Us
          </p>
          <h2 className="section__heading" id="why-heading">
            Built for Businesses That Value <span className="text-accent">Quality</span>
          </h2>
          <p className="section__lead why__lead">
            KARVY ENGINEERING brings together product range, practical engineering
            understanding, and a customer-first mindset to support your requirements.
          </p>

          <ul className="why__list">
            {reasons.map((reason) => (
              <li className="why__item" key={reason.title}>
                <span className="why__item-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
                    <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <div>
                  <h3 className="why__item-title">{reason.title}</h3>
                  <p className="why__item-text">{reason.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
