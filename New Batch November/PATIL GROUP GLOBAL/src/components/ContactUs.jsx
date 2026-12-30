import Reveal from "./Reveal.jsx";

export default function ContactUs() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">Contact Us</span>
          <h2>Let&apos;s Talk Business</h2>
          <p>
            Based in India and reachable from anywhere — by email, phone or WhatsApp.
            Share your requirement in whichever way is easiest.
          </p>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <article className="contact-card">
              <div className="icon-badge" aria-hidden="true">✉️</div>
              <h3>Email Us</h3>
              <p>For enquiries and business discussions</p>
              <a className="value" href="mailto:rajupatilofficial17@gmail.com">
                rajupatilofficial17@gmail.com
              </a>
            </article>
          </Reveal>

          <Reveal delay={110}>
            <article className="contact-card">
              <div className="icon-badge" aria-hidden="true">📞</div>
              <h3>Call / WhatsApp</h3>
              <p>Phone and WhatsApp — the fastest way to reach us</p>
              <a className="value" href="tel:+919370525079">+91 9370525079</a>
              <p style={{ marginTop: 14 }}>
                <a
                  className="btn btn-green btn-sm"
                  href="https://wa.me/919370525079"
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </p>
            </article>
          </Reveal>

          <Reveal delay={220}>
            <article className="contact-card">
              <div className="icon-badge" aria-hidden="true">📄</div>
              <h3>Request a Quotation</h3>
              <p>Prefer to write it all down first?</p>
              <a className="value" href="#rfq">Open the RFQ Form →</a>
              <p style={{ marginTop: 6, fontSize: "0.88rem" }}>
                Submitting opens your email app with your requirement filled in.
              </p>
            </article>
          </Reveal>
        </div>

        <Reveal>
          <p style={{ textAlign: "center", marginTop: 36, color: "var(--muted)" }}>
            📍 PATIL GROUP GLOBAL · India — serving enquiries from India and abroad.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
