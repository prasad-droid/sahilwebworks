import Reveal from "./Reveal.jsx";
import { IconPin, IconTarget, IconEye } from "./Icons.jsx";

export default function About() {
  return (
    <section id="about" className="section about" aria-label="About Us">
      <div className="container">
        <div className="about-grid">
          <Reveal className="about-media">
            <div className="about-media-main">
              <img
                src="/assets/about-making.jpg"
                alt="Traditional Indian jaggery making — craftsman stirring a large pan of boiling sugarcane juice"
                loading="lazy"
                width="1280"
                height="720"
              />
            </div>
            <div className="about-media-small">
              <img
                src="/assets/about-cubes.jpg"
                alt="Traditional Indian jaggery pieces presented on a plate"
                loading="lazy"
                width="1280"
                height="853"
              />
            </div>
            <div className="about-media-badge">
              <strong>From India,</strong>
              <span>to the World</span>
            </div>
          </Reveal>

          <div className="about-copy">
            <Reveal>
              <p className="eyebrow eyebrow--green">
                <span className="eyebrow-line" aria-hidden="true" /> About Us
                <span className="eyebrow-mr" lang="mr">आमच्याबद्दल</span>
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="section-title">
                About <span className="text-gold">DIVATE NEXUS</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="lead">
                DIVATE NEXUS is an India-based merchant export company committed to connecting the
                rich quality of Indian products with global markets.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p>
                Based in Pune, Maharashtra, India, we specialise in sourcing and exporting
                premium-quality Indian Jaggery Powder, bringing natural sweetness and authentic
                Indian tradition to international customers.
              </p>
              <p>
                We focus on understanding buyer requirements, coordinating with reliable suppliers
                and facilitating professional export solutions for international markets. Our goal
                is to establish long-term business relationships through quality-driven sourcing,
                transparent communication and dependable trade coordination.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p className="about-location">
                <IconPin size={18} /> Based in Pune, Maharashtra, India
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mv-grid">
          <Reveal>
            <article className="mv-card mv-card--mission">
              <span className="mv-icon">
                <IconTarget size={26} />
              </span>
              <h3>Our Mission</h3>
              <p>
                Our mission is to deliver quality-driven Indian products to global markets through
                reliable sourcing, transparent business practices, competitive pricing and
                customer-focused export solutions.
              </p>
            </article>
          </Reveal>
          <Reveal delay={140}>
            <article className="mv-card mv-card--vision">
              <span className="mv-icon">
                <IconEye size={26} />
              </span>
              <h3>Our Vision</h3>
              <p>
                To become a recognised and trusted Indian export partner in international markets
                by promoting quality Indian products, creating lasting business relationships and
                contributing to India&rsquo;s global trade growth.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
