import { WHY_US } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

export default function WhyChooseUs() {
  return (
    <section className="section why">
      <div className="container">
        <SectionHeading
          eyebrow="Why Arbab International?"
          title="Why Partner With Arbab International?"
          lead="An emerging trade enterprise with an established operational foundation — here is what that means for your buying experience."
        />
        <div className="why-grid">
          {WHY_US.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 90}>
              <article className="why-card">
                <span className="value-icon"><Icon name={w.icon} size={27} /></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </article>
            </Reveal>
          ))}
          <Reveal delay={180}>
            <article className="why-card why-card--cta">
              <Icon name="globe" size={36} />
              <h3>Start with a Conversation</h3>
              <p>Share your requirement and destination market — we will respond with suitable sourcing options.</p>
              <button type="button" className="btn btn-gold" onClick={() => goToEnquiry('', '')}>
                Send an Enquiry
              </button>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
