import Reveal from "./Reveal.jsx";
import { IconMail, IconSearch, IconMessage, IconFileCheck, IconShip } from "./Icons.jsx";

const STEPS = [
  {
    icon: <IconMail size={24} />,
    title: "Buyer Enquiry",
    text: "Understand the customer's product and business requirements.",
  },
  {
    icon: <IconSearch size={24} />,
    title: "Product Sourcing",
    text: "Coordinate product sourcing according to the requirements.",
  },
  {
    icon: <IconMessage size={24} />,
    title: "Requirement Coordination",
    text: "Discuss product and packaging preferences.",
  },
  {
    icon: <IconFileCheck size={24} />,
    title: "Export Documentation",
    text: "Coordinate the required export documentation.",
  },
  {
    icon: <IconShip size={24} />,
    title: "Shipment Coordination",
    text: "Support shipment coordination for the agreed order.",
  },
];

export default function Process() {
  return (
    <section id="process" className="section process" aria-label="Business Process">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow eyebrow--center">
              <span className="eyebrow-line" aria-hidden="true" /> How We Work
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="section-title">
              From Indian Sourcing to <span className="text-gold">Global Opportunities</span>
            </h2>
          </Reveal>
        </div>

        <ol className="process-timeline">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} as="li" delay={i * 110} className="process-step">
              <span className="process-node">{s.icon}</span>
              <span className="process-step-num" aria-hidden="true">
                Step {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={200}>
          <p className="process-note">
            Every engagement is tailored to the buyer agreement — steps are coordinated as mutually
            agreed for each order.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
