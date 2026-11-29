import { Compass, Sprout } from 'lucide-react'
import missionImage from '../assets/images/mission-local.jpg'
import visionImage from '../assets/images/vision-market.jpg'

function MissionVision() {
  return (
    <section className="section mission-section" id="mission" aria-labelledby="mission-title">
      <div className="container">
        <div className="section-heading section-heading-center" data-reveal>
          <p className="eyebrow">Purpose & Direction</p>
          <h2 id="mission-title" className="section-title">What Drives <em>SAHYADRIRAJ GLOBAL.</em></h2>
        </div>

        <div className="mission-grid">
          <article className="mission-card mission-card-dark" data-reveal>
            <div className="mission-card-top">
              <span className="mission-icon" aria-hidden="true"><Sprout size={26} strokeWidth={1.5} /></span>
              <span className="mission-label">Our Mission</span>
            </div>
            <p>
              To promote Indian products, support local farmers, manufacturers and artisans, connect regional
              producers with global buyers and build long-term business relationships through quality, trust
              and transparency.
            </p>
            <img src={missionImage} alt="Mango pickle, an example of a regional Indian product made by local producers" loading="lazy" width="1200" height="800" />
            <span className="mission-watermark" aria-hidden="true">01</span>
          </article>

          <article className="mission-card mission-card-light" data-reveal style={{ '--reveal-delay': '120ms' }}>
            <div className="mission-card-top">
              <span className="mission-icon" aria-hidden="true"><Compass size={26} strokeWidth={1.5} /></span>
              <span className="mission-label">Our Vision</span>
            </div>
            <p>
              To bring the pride, heritage, culture and unique products of Konkan, Maharashtra, Gujarat and India
              to the global marketplace while creating opportunities for local producers and strengthening
              India&apos;s global presence.
            </p>
            <img src={visionImage} alt="Ready-to-cook Indian dhokla mix representing Indian products reaching new markets" loading="lazy" width="1200" height="800" />
            <span className="mission-watermark" aria-hidden="true">02</span>
          </article>
        </div>
      </div>
    </section>
  )
}

export default MissionVision
