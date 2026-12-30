import Reveal from "./Reveal.jsx";

export default function MissionVision() {
  return (
    <section className="section" id="mission-vision">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">Purpose</span>
          <h2>Our Mission &amp; Vision</h2>
          <p>Two simple commitments guide every enquiry, every discussion and every relationship.</p>
        </Reveal>
        <div className="grid-2">
          <Reveal>
            <article className="mv-card">
              <h3>🎯 Our Mission</h3>
              <p>
                To connect Indian products and professional services with buyers and partners
                across the world through honest communication, quality-focused coordination and
                dependable follow-up — making trade enquiries simpler, clearer and more personal.
              </p>
            </article>
          </Reveal>
          <Reveal delay={130}>
            <article className="mv-card green">
              <h3>🔭 Our Vision</h3>
              <p>
                To be a trusted bridge between India and the world — a name businesses reach for
                when they want Indian agricultural products, engineering products, handicrafts,
                wellness services and professional consulting, delivered with the same values of
                quality and trust.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
