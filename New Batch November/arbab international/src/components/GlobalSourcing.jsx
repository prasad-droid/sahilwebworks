import { CATEGORIES, IMAGES, SOURCING_SERVICES } from '../data/siteData.js';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

const STEPS = [
  { no: '1', title: 'Share Your Requirement', text: 'Product, quantity and destination market.' },
  { no: '2', title: 'Sourcing & Coordination', text: 'Suitable Indian suppliers and manufacturers identified.' },
  { no: '3', title: 'Quality-Focused Selection', text: 'Options coordinated against your specification.' },
  { no: '4', title: 'Trade Coordination', text: 'Professional support through to shipment planning.' },
];

export default function GlobalSourcing() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="sourcing-grid">
          <Reveal className="sourcing-visual">
            <figure className="sourcing-photo">
              <img
                src={IMAGES.containerShip}
                alt="Large container ship being loaded at an international port terminal"
                loading="lazy"
                width="1200"
                height="900"
              />
              <figcaption>
                <strong>Global Sourcing &amp; Trading Solutions</strong>
                <small>Strategic sourcing and trading opportunities across industries.</small>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={100}>
            <p className="eyebrow">Vertical 04 · Our Services</p>
            <h2>Global Sourcing &amp; Trading Solutions</h2>
            <p className="sec-lead sec-lead--left">
              Expanding our business through strategic sourcing and trading opportunities across
              different industries — one coordination partner for Indian supply.
            </p>
            <ul className="service-list">
              {SOURCING_SERVICES.map((s) => (
                <li key={s.title}>
                  <span className="service-check"><Icon name="check" size={16} /></span>
                  <div><strong>{s.title}</strong><p>{s.text}</p></div>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => goToEnquiry(CATEGORIES[3], '')}
            >
              Discuss Your Sourcing Requirements
            </button>
          </Reveal>
        </div>

        <Reveal className="steps-row">
          {STEPS.map((s) => (
            <div className="step-card" key={s.no}>
              <span className="step-no">{s.no}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
