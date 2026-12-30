/* ========================================
   Hero Section Component
   ======================================== */

import { ArrowRight, Globe, Send, MapPin } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';

const HeroSection = () => {
  return (
    <section id="home" className="hero" aria-label="Hero section">
      <div className="hero-background">
        <img
          src="/src/assets/images/about-image.svg"
          alt="International cargo shipping and global trade"
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="hero-overlay" />

      {/* Subtle global connectivity graphics */}
      <div className="hero-globe small" aria-hidden="true">
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="100" cy="100" r="90" stroke="#C7A15A" strokeWidth="1" opacity="0.3" />
          <circle cx="100" cy="100" r="50" stroke="#C7A15A" strokeWidth="1" opacity="0.2" />
          <path
            d="M100 10 Q140 10 140 50 Q140 90 100 90 Q60 90 60 50 Q60 10 100 10"
            stroke="#C7A15A"
            strokeWidth="1"
            opacity="0.2"
          />
          <path
            d="M10 100 Q50 100 90 100 Q130 100 190 100"
            stroke="#C7A15A"
            strokeWidth="1"
            opacity="0.2"
          />
        </svg>
      </div>
      <div className="hero-globe large" aria-hidden="true">
        <svg
          width="400"
          height="400"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="200" cy="200" r="180" stroke="#C7A15A" strokeWidth="1" opacity="0.15" />
          <path
            d="M200 20 Q280 20 280 120 Q280 220 200 220 Q120 220 120 120 Q120 20 200 20"
            stroke="#C7A15A"
            strokeWidth="1"
            opacity="0.15"
          />
        </svg>
      </div>

      <div className="hero-content">
        <span className="hero-label">
          Your Indian B2B Sourcing &amp; Export Partner
        </span>
        <h1>Indian Products.<br />Global Opportunities.</h1>
        <div className="hero-tagline">A Bond of Trust, Trade Worldwide.</div>
        <p className="hero-description">
          Connecting global buyers with quality Indian products through reliable sourcing,
          competitive solutions, and professional international trade services.
        </p>

        <div className="hero-cta">
          <a href="#products" className="btn btn-outline btn-lg">
            Explore Our Products <ArrowRight size={20} />
          </a>
          <a href="#contact" className="btn btn-primary btn-lg">
            Request a Quotation
          </a>
        </div>

        <div className="hero-whatsapp">
          <WhatsAppButton label="Chat on WhatsApp" variant="outline" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;