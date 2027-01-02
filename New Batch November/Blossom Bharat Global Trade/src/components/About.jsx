import React from 'react';
import Reveal from './Reveal';
import { IMAGES } from '../data/content';

const KEYWORDS = ['Indian Products', 'Global Markets', 'Quality', 'Trust'];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <Reveal className="about-media">
          <div className="about-image-frame">
            <img
              src={IMAGES.about}
              alt="Colourful fresh produce and food products at an Indian market"
              loading="lazy"
            />
          </div>
          <div className="about-badge">
            <strong>Merchant Exporter</strong>
            <span>Pune, Maharashtra · India</span>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" /> About Us
            </p>
            <h2>Bringing Indian Products to the World</h2>
          </Reveal>

          <Reveal delay={90}>
            <p>
              <strong>Blossom Bharat Global Trade</strong> is an India-based merchant export company
              focused on trading and supplying spices, dehydrated food products and traditional
              Indian items to domestic and international markets.
            </p>
            <p>
              Our business focuses on connecting quality Indian products with retailers, food
              manufacturers, pharmaceutical companies, ready-to-cook industries and other bulk
              buyers.
            </p>
            <p>
              With a diverse product portfolio and a commitment to professional trade practices, we
              aim to build dependable business relationships and create opportunities for Indian
              products in international markets.
            </p>
            <p>
              Our approach is based on quality-conscious sourcing, transparent communication and
              understanding the requirements of different industries.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <ul className="keyword-chips" aria-label="What we stand for">
              {KEYWORDS.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
            <a href="#products" className="text-link">
              See what we trade <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
