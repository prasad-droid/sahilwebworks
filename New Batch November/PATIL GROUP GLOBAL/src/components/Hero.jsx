import { IMG } from "../images.js";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <img src={IMG.hero} alt="" />
      </div>
      <div className="container">
        <div className="hero-inner">
          <span className="eyebrow">PATIL GROUP GLOBAL · India</span>
          <h1>
            Connecting India <span className="accent">to the World</span>
          </h1>
          <p className="lead">
            PATIL GROUP GLOBAL is an India-based diversified company in export–import and
            professional services — bringing together agricultural products, engineering
            products, handicrafts, yoga &amp; wellness and professional consulting under one
            trusted point of contact.
          </p>
          <div className="hero-actions">
            <a href="#business-divisions" className="btn btn-green">Explore Our Products</a>
            <a href="#professional-consulting" className="btn btn-outline">Explore Our Services</a>
            <a href="#rfq" className="btn btn-gold">Request a Quotation</a>
          </div>
          <ul className="hero-points">
            <li><span className="tick" aria-hidden="true">✓</span> India-based export–import coordination</li>
            <li><span className="tick" aria-hidden="true">✓</span> Five product &amp; service divisions</li>
            <li><span className="tick" aria-hidden="true">✓</span> Enquiry-led, personal follow-up</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
