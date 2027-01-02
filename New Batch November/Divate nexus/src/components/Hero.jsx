import Reveal from "./Reveal.jsx";
import { IconArrow, IconPin, IconGlobe, IconPackage, IconSparkle } from "./Icons.jsx";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Home">
      <div className="hero-glow hero-glow--one" aria-hidden="true" />
      <div className="hero-glow hero-glow--two" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Merchant Export Company · Pune, India
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="hero-title">
              Quality <em>Beyond Borders</em>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="hero-subheading">Premium Indian Jaggery Powder for Global Markets</p>
          </Reveal>
          <Reveal delay={260}>
            <p className="hero-desc">
              DIVATE NEXUS connects the natural richness of Indian Jaggery Powder with international
              markets through quality-focused sourcing, reliable coordination and professional export
              solutions.
            </p>
          </Reveal>
          <Reveal delay={340}>
            <div className="hero-ctas">
              <a className="btn btn-gold" href="#products">
                Explore Our Product <IconArrow size={18} />
              </a>
              <a className="btn btn-outline" href="#contact">
                Request Bulk Enquiry
              </a>
            </div>
          </Reveal>
          <Reveal delay={420}>
            <ul className="hero-chips" aria-label="Highlights">
              <li>
                <IconSparkle size={16} /> Indian-Origin Sourcing
              </li>
              <li>
                <IconPackage size={16} /> Bulk Export Enquiries
              </li>
              <li>
                <IconGlobe size={16} /> Focus on African Markets
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={220} className="hero-visual-wrap">
          <div className="hero-visual">
            <div className="hero-arch">
              <img
                src="/assets/hero-powder.jpg"
                alt="Close-up of golden-brown Indian jaggery powder"
                width="1280"
                height="960"
                fetchpriority="high"
              />
            </div>
            <div className="hero-badge hero-badge--origin">
              <span className="hero-badge-icon">
                <IconPin size={20} />
              </span>
              <span>
                <strong>Sourced in India</strong>
                <small>Pune, Maharashtra</small>
              </span>
            </div>
            <div className="hero-badge hero-badge--product">
              <span className="hero-badge-icon hero-badge-icon--gold">
                <IconPackage size={20} />
              </span>
              <span>
                <strong>Indian Jaggery Powder</strong>
                <small>Bulk export enquiries welcome</small>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path
            d="M0,40 C240,80 480,0 720,30 C960,60 1200,10 1440,40 L1440,70 L0,70 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
