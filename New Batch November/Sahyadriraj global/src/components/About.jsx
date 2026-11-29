import { Globe2, MapPin, Sprout } from 'lucide-react'
import aboutImage from '../assets/images/about-agriculture.jpg'

const highlights = [
  {
    icon: Sprout,
    title: 'Indian Heritage',
    description: 'Rooted in the richness of Indian land and tradition.',
  },
  {
    icon: MapPin,
    title: 'Regional Excellence',
    description: 'Showcasing products with a distinct local identity.',
  },
  {
    icon: Globe2,
    title: 'Global Trade',
    description: 'Building bridges between India and world markets.',
  },
]

function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-visual" data-reveal>
          <div className="about-image-frame">
            <img
              src={aboutImage}
              alt="Fresh leafy vegetables grown on an Indian farm, representing regional sourcing"
              loading="lazy"
              width="1200"
              height="800"
            />
          </div>
          <div className="about-seal" aria-hidden="true">
            <span>From the Roots</span>
            <strong>of India</strong>
          </div>
          <span className="about-corner" aria-hidden="true" />
        </div>

        <div className="about-content">
          <p className="eyebrow" data-reveal>Who We Are</p>
          <h2 id="about-title" className="section-title" data-reveal>
            Bringing India&apos;s Finest Products <em>to the World.</em>
          </h2>

          <p className="about-lead" data-reveal>
            SAHYADRIRAJ GLOBAL is an emerging global trading and import-export company dedicated to promoting,
            sourcing and delivering quality products from Konkan, Maharashtra, Gujarat and across India to
            domestic and international markets.
          </p>
          <p className="about-text" data-reveal>
            We believe that every region of India has something unique to offer the world. Our focus is on
            discovering exceptional regional products, supporting local producers and connecting Indian
            businesses with global opportunities.
          </p>

          <div className="about-highlights">
            {highlights.map(({ icon: Icon, title, description }, index) => (
              <div className="highlight-item" key={title} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
                <span className="highlight-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.6} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
