import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

export default function MissionVision() {
  return (
    <section className="section section--grey mission-vision">
      <div className="container mv-grid">
        <Reveal>
          <article className="mv-card">
            <span className="exp-icon exp-icon--gold"><Icon name="target" size={30} /></span>
            <h2>Our Mission</h2>
            <p>
              To establish reliable connections between Indian suppliers and international buyers by
              delivering quality products, transparent business practices and dependable
              export–import solutions.
            </p>
            <p>
              We are committed to simplifying global trade through responsible sourcing, efficient
              coordination, competitive value and lasting business partnerships.
            </p>
          </article>
        </Reveal>

        <Reveal delay={120}>
          <article className="mv-card mv-card--dark">
            <span className="exp-icon"><Icon name="eye" size={30} /></span>
            <h2>Our Vision</h2>
            <p>
              To become a trusted and recognised name in the international trading industry by
              connecting India&rsquo;s diverse product capabilities with global market opportunities.
            </p>
            <p>
              We aspire to build a sustainable, diversified and globally competitive enterprise
              driven by integrity, operational excellence, innovation and customer satisfaction.
            </p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
