import { ArrowRight, ChevronDown } from 'lucide-react';
import '../styles/hero.css';

export default function HeroSection() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <img
        className="hero__bg"
        src="/images/hero.jpg"
        alt="Container cranes loading cargo ships at an international shipping terminal at sunset"
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      {/* Subtle global-trade inspired decorations */}
      <div className="hero__orbit hero__orbit--one" aria-hidden="true" />
      <div className="hero__orbit hero__orbit--two" aria-hidden="true" />
      <svg className="hero__globe" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" />
        <ellipse cx="100" cy="100" rx="46" ry="96" />
        <ellipse cx="100" cy="100" rx="86" ry="96" />
        <line x1="4" y1="100" x2="196" y2="100" />
        <path d="M16 52 H184" />
        <path d="M16 148 H184" />
      </svg>

      <div className="hero__content container">
        <p className="hero__tagline">
          <span className="hero__tagline-dot" aria-hidden="true" />
          Global Trade Better Tomorrow
        </p>

        <h1 id="hero-title" className="hero__title">
          Connecting Quality Products to <span className="hero__title-accent">Global Markets</span>
        </h1>

        <p className="hero__subtitle">
          Your trading partner for a diverse range of products, connecting businesses with
          international opportunities through reliable import-export solutions.
        </p>

        <div className="hero__actions">
          <a href="#products" className="btn btn--gold">
            Explore Our Products <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#contact" className="btn btn--outline-light">
            Contact Us
          </a>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to the About section">
        <ChevronDown size={22} aria-hidden="true" />
      </a>
    </section>
  );
}
