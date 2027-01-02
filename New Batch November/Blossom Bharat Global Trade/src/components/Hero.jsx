import React from 'react';
import { COMPANY, IMAGES } from '../data/content';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Blossom Bharat Global Trade">
      <div className="hero-bg" aria-hidden="true">
        <img src={IMAGES.hero} alt="" />
        <div className="hero-overlay" />
      </div>

      <div className="container hero-content">
        <p className="hero-eyebrow hero-in" style={{ animationDelay: '0.05s' }}>
          <span className="eyebrow-line" aria-hidden="true" />
          {COMPANY.name} · Pune, India
        </p>

        <h1 className="hero-in" style={{ animationDelay: '0.18s' }}>
          Connecting India&rsquo;s Finest Products to <em>Global Markets.</em>
        </h1>

        <p className="hero-tagline hero-in" style={{ animationDelay: '0.3s' }}>
          {COMPANY.tagline}
        </p>

        <p className="hero-desc hero-in" style={{ animationDelay: '0.42s' }}>
          Bringing Indian spices, dehydrated food products and traditional products to domestic and
          international markets through reliable sourcing and professional merchant export services.
        </p>

        <div className="hero-ctas hero-in" style={{ animationDelay: '0.54s' }}>
          <a href="#products" className="btn btn-gold">
            Explore Our Products
          </a>
          <a href="#contact" className="btn btn-outline-light">
            Become Our Business Partner
          </a>
        </div>

        <ul className="hero-highlights hero-in" style={{ animationDelay: '0.66s' }}>
          <li>Indian Spices</li>
          <li aria-hidden="true">·</li>
          <li>Dehydrated Onion &amp; Garlic Flakes</li>
          <li aria-hidden="true">·</li>
          <li>Traditional Indian Items</li>
          <li aria-hidden="true">·</li>
          <li>Merchant Exporter</li>
        </ul>
      </div>

      <a href="#about" className="hero-scroll" aria-label="Scroll down to About Us">
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
