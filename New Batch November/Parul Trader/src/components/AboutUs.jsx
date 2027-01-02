import './AboutUs.css';

const aboutImage =
  'https://images.pexels.com/photos/4224269/pexels-photo-4224269.jpeg?auto=compress&cs=tinysrgb&w=1200';

const highlights = [
  {
    title: '30 Years of Trading Experience',
    description: 'Three decades of understanding pulses and cereals trade.',
  },
  {
    title: 'Quality-Focused Products',
    description: 'Careful selection to meet everyday retail requirements.',
  },
  {
    title: 'Reasonable Rates',
    description: 'Fair pricing with a consistent quality approach.',
  },
  {
    title: 'Trusted Customer Relationships',
    description: 'Long-term partnerships built on reliability and trust.',
  },
];

function AboutUs() {
  return (
    <section className="about section" id="about" aria-labelledby="about-heading">
      <div className="container about-inner">
        <div className="about-visual reveal">
          <div className="about-image-wrap">
            <div className="about-image-frame">
              <img
                src={aboutImage}
                alt="Assorted pulses, lentils and grains arranged in bowls representing quality trading products"
                className="about-image"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-experience-badge" aria-label="30 years of trading experience">
              <span className="about-experience-number">30</span>
              <span className="about-experience-text">Years of
                <br />
                Trading Experience
              </span>
            </div>
          </div>
        </div>

        <div className="about-content reveal reveal-delay-1">
          <p className="section-label">
            <span>About Us</span>
          </p>
          <h2 className="section-heading" id="about-heading">
            Three Decades of
            <span className="heading-accent"> Quality and Trust</span>
          </h2>

          <div className="about-text">
            <p>
              <strong>PARUL TRADERS</strong> is an established trading business with 30 years of experience in all kinds of
              pulses and cereals.
            </p>
            <p>
              We are committed to providing quality products at reasonable rates and believe in building trusted, long-term
              relationships with our customers.
            </p>
            <p>
              Our business focuses on supplying different varieties of pulses to retail outlets, helping retailers meet
              their customers&apos; everyday requirements with dependable products and service.
            </p>
            <p>
              With our experience in the pulses and cereals trading industry, we understand the importance of quality,
              consistency and customer satisfaction.
            </p>
          </div>

          <div className="about-highlights">
            {highlights.map((item) => (
              <div className="about-highlight" key={item.title}>
                <span className="about-highlight-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                <div className="about-highlight-body">
                  <h3 className="about-highlight-title">{item.title}</h3>
                  <p className="about-highlight-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
