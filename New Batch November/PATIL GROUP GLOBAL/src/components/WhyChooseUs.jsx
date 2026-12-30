import Reveal from "./Reveal.jsx";

const POINTS = [
  {
    icon: "🤝",
    title: "One Point of Contact",
    text: "Products or services — you deal with one team from first enquiry to follow-up, with no running between suppliers yourself."
  },
  {
    icon: "🇮🇳",
    title: "Rooted in India",
    text: "Based in India, we coordinate directly with producers, manufacturers, artisans and service professionals at the source."
  },
  {
    icon: "🧭",
    title: "Requirement-First Approach",
    text: "We start by understanding exactly what you need, then coordinate product and supplier options around that requirement."
  },
  {
    icon: "💬",
    title: "Clear Communication",
    text: "Straightforward, responsive communication throughout — you always know where your enquiry stands and what happens next."
  },
  {
    icon: "🔍",
    title: "Quality & Trust Focus",
    text: "Every discussion centres on quality and trust — specifications are talked through openly before any commitment."
  },
  {
    icon: "🌍",
    title: "Open to the World",
    text: "Whether you are in India or abroad, enquiries are welcome in every division — by RFQ form, email, phone or WhatsApp."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section alt" id="why-choose-us">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">Why PATIL GROUP GLOBAL</span>
          <h2>Why Choose Us</h2>
          <p>Reasons businesses and buyers start their India enquiries with us.</p>
        </Reveal>
        <div className="grid-3">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 110}>
              <article className="why-card">
                <div className="icon-badge" aria-hidden="true">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
