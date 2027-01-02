import Reveal from './Reveal.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

export default function Commitment() {
  return (
    <section id="commitment" className="commitment">
      <img
        src="/media/decor-lotus-tealights-dark.jpg"
        alt=""
        aria-hidden="true"
        className="commitment-bg"
        loading="lazy"
        width="1200"
        height="700"
      />
      <div className="commitment-overlay" aria-hidden="true" />
      <div className="container commitment-inner">
        <Reveal>
          <p className="eyebrow eyebrow--gold">Our Commitment</p>
          <h2>Building Trust Beyond Borders</h2>
          <p>
            At Arbab International, we see international trade as an opportunity to connect businesses,
            build relationships and create sustainable value. While our journey in Export–Import is a
            new chapter, our operational foundation comes from decades of industry experience.
          </p>
          <p>
            We are committed to growing responsibly, understanding global buyer requirements and
            establishing Arbab International as a dependable partner in international trade.
          </p>
          <p className="commitment-highlight">From Operational Experience to Global Trade Excellence.</p>
          <p className="commitment-support">Connecting Quality. Delivering Trust. Building Global Partnerships.</p>
          <div className="hero-ctas commitment-ctas">
            <button type="button" className="btn btn-gold btn-lg" onClick={() => goToEnquiry('', '')}>
              Start the Conversation
            </button>
            <a href="#products" className="btn btn-outline-light btn-lg">View Our Portfolio</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
