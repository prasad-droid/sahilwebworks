import Reveal from "./Reveal.jsx";

export default function InternationalBuyers() {
  return (
    <section className="section" id="international-buyers">
      <div className="container">
        <Reveal>
          <div className="buyer-band">
            <div>
              <span className="eyebrow" style={{ color: "#C5A15A" }}>For International Buyers</span>
              <h2>Buying from India? Start With a Conversation.</h2>
              <p>
                If you are a trader, distributor, retailer or business outside India looking for
                Indian agricultural products, engineering products or handicrafts — or wellness
                and consulting services — share your requirement and we will coordinate the
                product and supplier discussion with you, step by step.
              </p>
              <p style={{ marginTop: 12 }}>
                Tell us the product, the quantity you have in mind and any specifications that
                matter to you. We will respond to discuss suitability and next steps.
              </p>
            </div>
            <div className="buyer-actions">
              <a href="#rfq" className="btn btn-gold">Request a Quotation</a>
              <a
                href="https://wa.me/919370525079"
                className="btn btn-outline"
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
              <a href="mailto:rajupatilofficial17@gmail.com" className="btn btn-outline">
                Email Us
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
