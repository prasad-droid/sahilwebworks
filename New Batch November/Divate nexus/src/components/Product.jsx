import Reveal from "./Reveal.jsx";
import { IconCheck, IconArrow, IconWhatsApp } from "./Icons.jsx";
import { WA_LINK } from "../data/site.js";

const HIGHLIGHTS = [
  "Premium-quality Indian Jaggery Powder",
  "Indian-origin product sourcing",
  "Bulk export enquiries",
  "Flexible bulk and export packaging options",
  "Buyer-oriented sourcing and coordination",
];

export default function Product() {
  return (
    <section id="products" className="section product" aria-label="Our Product">
      <div className="container">
        <div className="product-grid">
          <div className="product-copy">
            <Reveal>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-line" aria-hidden="true" /> Services / Products
                <span className="eyebrow-mr" lang="mr">सेवा / उत्पादने</span>
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="section-title section-title--light">Our Premium Product</h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="product-name">Indian Jaggery Powder</p>
            </Reveal>
            <Reveal delay={210}>
              <p className="product-desc">
                Indian Jaggery Powder is a traditional sweetening product valued for its
                distinctive natural character and versatility in food applications.
              </p>
              <p className="product-desc">
                DIVATE NEXUS focuses on sourcing Indian Jaggery Powder according to buyer
                specifications and market requirements, with an emphasis on quality-focused
                handling and professional export coordination.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <ul className="product-list">
                {HIGHLIGHTS.map((h) => (
                  <li key={h}>
                    <span className="check-icon">
                      <IconCheck size={15} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={350}>
              <div className="product-ctas">
                <a className="btn btn-gold" href="#contact">
                  Enquire About This Product <IconArrow size={18} />
                </a>
                <a className="btn btn-ghost-light" href={WA_LINK} target="_blank" rel="noopener noreferrer">
                  <IconWhatsApp size={18} /> Ask on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180} className="product-media">
            <div className="product-media-main">
              <img
                className="product-media-crop"
                src="/assets/hero-powder.jpg"
                alt="Golden-brown Indian jaggery powder texture shown in close-up"
                loading="lazy"
                width="1280"
                height="960"
              />
              <span className="product-tag">Indian Jaggery Powder</span>
            </div>
            <div className="product-media-inset">
              <img
                src="/assets/product-bulk.jpg"
                alt="Bulk Indian jaggery supply gathered for trade, with a measuring vessel"
                loading="lazy"
                width="1280"
                height="853"
              />
              <span>Bulk supply, sourced in India</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
