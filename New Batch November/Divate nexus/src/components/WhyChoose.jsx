import Reveal from "./Reveal.jsx";
import { IconShield, IconHandshake, IconGlobe, IconEye, IconHeart, IconTag } from "./Icons.jsx";

const ITEMS = [
  {
    icon: <IconShield size={28} />,
    title: "Quality Commitment",
    text: "Focus on product quality and consistency through quality-oriented sourcing.",
  },
  {
    icon: <IconHandshake size={28} />,
    title: "Trusted Partnerships",
    text: "Building strong relationships with suppliers and international buyers.",
  },
  {
    icon: <IconGlobe size={28} />,
    title: "Global Business Approach",
    text: "Connecting Indian products with international business opportunities.",
  },
  {
    icon: <IconEye size={28} />,
    title: "Transparency",
    text: "Maintaining ethical, transparent and professional business practices.",
  },
  {
    icon: <IconHeart size={28} />,
    title: "Customer Satisfaction",
    text: "Understanding buyer requirements and providing dependable service.",
  },
  {
    icon: <IconTag size={28} />,
    title: "Competitive Pricing",
    text: "Working towards competitive sourcing and customer-focused commercial solutions.",
  },
];

export default function WhyChoose() {
  return (
    <section id="why" className="section why" aria-label="Why Choose DIVATE NEXUS">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow eyebrow--center eyebrow--light">
              <span className="eyebrow-line" aria-hidden="true" /> Why Choose Us
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="section-title section-title--light">
              Building Trust Through <span className="text-gold-light">Quality and Commitment</span>
            </h2>
          </Reveal>
        </div>
        <div className="why-grid">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 100}>
              <article className="why-card">
                <span className="why-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
