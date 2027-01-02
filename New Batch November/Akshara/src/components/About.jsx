import Reveal, { SectionHeading } from './Reveal'
import Icon from './Icons'

export default function About() {
  return (
    <section id="about" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow="About Us · आमच्याबद्दल"
          title="About AKSHARA NOVAA EXIM"
          text="An export-oriented Indian textile business built on quality, competitive pricing and trusted partnerships."
        />

        <div className="about-grid">
          <Reveal className="about-media">
            <img
              src="/assets/terry-white-folded.jpg"
              alt="Neatly folded white terry towels ready for business buyers"
              width="1000"
              height="720"
              loading="lazy"
            />
            <div className="about-badge">
              <strong>India</strong>
              <span>Textile origin · Global outlook</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="about-welcome">Welcome to AKSHARA NOVAA EXIM!</h3>
            <p>
              We are an export-oriented company dealing in quality textile products, including Terry
              Towels, Ladies Garments and other products.
            </p>
            <p>
              Our focus is on quality, competitive pricing and reliable business relationships. We aim
              to connect Indian manufacturers with domestic and international buyers through professional
              business coordination and customer-focused services.
            </p>
            <p>
              We welcome bulk orders, wholesalers, importers, distributors, retailers and international
              buyers looking for quality textile products from India.
            </p>
            <p>
              At AKSHARA NOVAA EXIM, we believe in building trusted partnerships and creating long-term
              business opportunities.
            </p>

            <div className="about-cards">
              <article className="mini-card">
                <span className="mini-card-icon">
                  <Icon name="search" size={22} />
                </span>
                <h4>Our Mission</h4>
                <p>
                  To connect quality Indian textile products with domestic and international markets
                  through dependable business relationships, competitive pricing and customer-focused
                  service.
                </p>
              </article>
              <article className="mini-card">
                <span className="mini-card-icon">
                  <Icon name="globe" size={22} />
                </span>
                <h4>Our Vision</h4>
                <p>
                  To establish AKSHARA NOVAA EXIM as a trusted textile export brand recognised for
                  quality products, professional business relationships and global market opportunities.
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
