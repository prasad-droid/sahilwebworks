import Reveal from "./Reveal.jsx";

const STEPS = [
  {
    n: "01",
    title: "Share Your Requirement",
    text: "Tell us what you are looking for — the product or service, quantities and any details that matter. Use the RFQ form, email or WhatsApp."
  },
  {
    n: "02",
    title: "Product and Supplier Coordination",
    text: "We coordinate on the product and supplier side in India, matching suitable options against the requirement you shared."
  },
  {
    n: "03",
    title: "Business Discussion",
    text: "The details are discussed openly with you — specifications, suitability and next steps — before anything is finalised."
  },
  {
    n: "04",
    title: "Trade Enquiry and Follow-up",
    text: "We follow up on the trade enquiry and keep the discussion moving until you have the clarity you need to decide."
  }
];

export default function ExportImport() {
  return (
    <section className="section navy" id="export-import">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow" style={{ color: "#C5A15A" }}>Export &amp; Import</span>
          <h2>How Export–Import Enquiries Work</h2>
          <p>
            A simple, transparent process from first message to business discussion. Four steps,
            one point of contact.
          </p>
        </Reveal>
        <div className="steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <article className="step-card">
                <div className="step-num" aria-hidden="true">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div style={{ textAlign: "center", marginTop: 44 }}>
            <a href="#rfq" className="btn btn-gold">Share Your Requirement</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
