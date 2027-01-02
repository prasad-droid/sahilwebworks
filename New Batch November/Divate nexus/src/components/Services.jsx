import Reveal from "./Reveal.jsx";
import { IconSearch, IconHandshake, IconGlobe, IconPackage, IconFileCheck } from "./Icons.jsx";

const SERVICES = [
  {
    icon: <IconSearch size={28} />,
    title: "Product Sourcing",
    text: "Carefully sourcing Indian Jaggery Powder based on customer specifications and market requirements.",
  },
  {
    icon: <IconHandshake size={28} />,
    title: "Supplier Coordination",
    text: "Coordinating with suppliers to support product availability and buyer requirements.",
  },
  {
    icon: <IconGlobe size={28} />,
    title: "Bulk Export Solutions",
    text: "Facilitating bulk sourcing and export enquiries for international importers and business buyers.",
  },
  {
    icon: <IconPackage size={28} />,
    title: "Export Packaging Coordination",
    text: "Offering flexible bulk and export packaging coordination based on customer requirements.",
  },
  {
    icon: <IconFileCheck size={28} />,
    title: "Export Documentation & Shipment Coordination",
    text: "Supporting professional export documentation and shipment coordination as part of the trade process.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section services" aria-label="Export Services">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow eyebrow--center">
              <span className="eyebrow-line" aria-hidden="true" /> What We Do
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="section-title">
              Professional <span className="text-gold">Export Solutions</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="section-sub">
              End-to-end coordination for Indian Jaggery Powder — from sourcing in India to
              documentation and shipment support.
            </p>
          </Reveal>
        </div>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <article className="service-card">
                <span className="service-icon">{s.icon}</span>
                <span className="service-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
