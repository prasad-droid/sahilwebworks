const highlights = [
  'Pharmaceutical equipment manufacturing',
  'Precision engineering & industrial components',
  'Electrical & electronic product supply',
  'Customized solutions built around your needs',
]

function About() {
  return (
    <section className="section section--light about" id="about" aria-labelledby="about-heading">
      <div className="container about__grid">
        <div className="about__media reveal">
          <div className="about__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80"
              alt="Engineer working on precision industrial machinery in a manufacturing facility"
              className="about__image"
              loading="lazy"
              decoding="async"
            />
            <div className="about__image-frame" aria-hidden="true" />
          </div>
          <div className="about__badge">
            <span className="about__badge-top">KARVY</span>
            <span className="about__badge-main">Infinite</span>
            <span className="about__badge-sub">Solutions</span>
          </div>
        </div>

        <div className="about__content reveal">
          <p className="section__eyebrow">
            <span className="section__eyebrow-line" aria-hidden="true" />
            About Us
          </p>
          <h2 className="section__heading" id="about-heading">
            Precision. Innovation. <span className="text-accent">Reliability.</span>
          </h2>
          <p className="about__lead">
            We are pleased to introduce <strong>KARVY ENGINEERING</strong> as a reliable
            engineering and industrial solutions company based in India, specializing in
            pharmaceutical equipment manufacturing, precision engineering, industrial
            components and the supply of electrical and electronic products.
          </p>
          <p className="about__text">
            We are committed to delivering superior-quality products and becoming a
            one-stop engineering solutions provider for our customers.
          </p>
          <p className="about__text">
            Our focus is on building strong domestic and international markets through
            quality products, customized solutions and customer satisfaction.
          </p>

          <ul className="about__highlights">
            {highlights.map((item) => (
              <li key={item} className="about__highlight">
                <span className="about__highlight-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M8.5 12l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a href="#products" className="btn btn--primary about__cta" onClick={(e) => {
            e.preventDefault()
            document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            Discover Our Capabilities
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
