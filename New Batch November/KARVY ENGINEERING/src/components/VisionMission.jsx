function VisionMission() {
  return (
    <section className="section vision-mission" id="vision-mission" aria-labelledby="vision-mission-heading">
      <div className="vision-mission__bg" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1800&q=80"
          alt=""
          className="vision-mission__bg-image"
          loading="lazy"
          decoding="async"
        />
        <div className="vision-mission__overlay" />
      </div>

      <div className="container vision-mission__inner">
        <div className="section__header section__header--center reveal">
          <p className="section__eyebrow section__eyebrow--center section__eyebrow--light">
            <span className="section__eyebrow-line" aria-hidden="true" />
            Our Direction
            <span className="section__eyebrow-line" aria-hidden="true" />
          </p>
          <h2 className="section__heading section__heading--light" id="vision-mission-heading">
            Built on Purpose. <span className="text-accent">Driven by Quality.</span>
          </h2>
        </div>

        <div className="vision-mission__grid">
          <article className="vision-mission__card reveal">
            <div className="vision-mission__icon">
              <svg viewBox="0 0 24 24" fill="none" width="30" height="30" aria-hidden="true">
                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="12" cy="12" r="2.8" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </div>
            <p className="vision-mission__label">Our Vision</p>
            <h3 className="vision-mission__title">A Global Engineering Partner</h3>
            <p className="vision-mission__text">
              To become a globally recognised Engineering Solutions Company.
            </p>
            <div className="vision-mission__card-line" aria-hidden="true" />
          </article>

          <article className="vision-mission__card reveal">
            <div className="vision-mission__icon">
              <svg viewBox="0 0 24 24" fill="none" width="30" height="30" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
              </svg>
            </div>
            <p className="vision-mission__label">Our Mission</p>
            <h3 className="vision-mission__title">Reliable Solutions, Real Value</h3>
            <p className="vision-mission__text">
              To deliver reliable, cost-effective and high-quality pharmaceutical machinery
              components and engineering solutions.
            </p>
            <div className="vision-mission__card-line" aria-hidden="true" />
          </article>
        </div>
      </div>
    </section>
  )
}

export default VisionMission
