import { EXPERIENCE_PILLARS } from '../data/siteData.js';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section section--dark experience">
      <div className="container">
        <div className="experience-head">
          <Reveal className="experience-big">
            <span className="experience-30" aria-hidden="true">30</span>
            <span className="experience-years">Years of<br />Experience</span>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow eyebrow--gold">Our Experience &amp; Operational Foundation</p>
            <h2>30 Years of Industry Experience. A New Chapter in Global Trade.</h2>
            <p>
              Our journey into international trade is strengthened by approximately three decades of
              practical experience in logistics and supply chain operations — spanning transportation
              coordination, inventory control and warehouse management.
            </p>
          </Reveal>
        </div>

        <div className="experience-grid">
          {EXPERIENCE_PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 110}>
              <article className="experience-card">
                <span className="exp-icon"><Icon name={p.icon} size={30} /></span>
                <h3>{p.title}</h3>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}><Icon name="check" size={16} /> {pt}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="experience-note">
          <p>
            This operational foundation gives us a valuable understanding of the processes that support
            efficient and reliable trade. We are now bringing this experience into the Export–Import
            industry, combining established operational knowledge with new market opportunities and
            international business relationships.
          </p>
          <p className="experience-clarify">
            <Icon name="shield" size={17} />
            <span>To be clear: the ~30 years relate to <strong>logistics, inventory management and warehousing</strong> — our Export–Import vertical is the new chapter built on that foundation.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
