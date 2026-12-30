/* ========================================
   About Section Component
   ======================================== */

import { Shield, Truck, Globe } from 'lucide-react';

const AboutSection = () => {
  const highlights = [
    {
      icon: <Shield size={24} />,
      title: 'Quality-Focused Sourcing',
      description: 'We ensure every product meets appropriate specifications and quality requirements.',
    },
    {
      icon: <Truck size={24} />,
      title: 'Reliable Business Relationships',
      description: 'Building long-term partnerships with international importers, wholesalers, and distributors.',
    },
    {
      icon: <Globe size={24} />,
      title: 'Global Opportunities',
      description: 'Connecting Indian products with international markets across multiple continents.',
    },
  ];

  return (
    <section id="about" className="about section-padding" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 id="about-heading">Building Global Connections Through Indian Products</h2>
            <p>
              EXIMBYSJ is an India-based export-import business focused on connecting Indian products
              with international markets.
            </p>
            <p>
              Our objective is to provide reliable product sourcing, quality-focused solutions,
              competitive pricing, and transparent business practices to global buyers.
            </p>
            <p>
              We aim to build long-term relationships with international importers, wholesalers,
              distributors, manufacturers, and business partners.
            </p>
            <p>
              With a focus on quality, dependable sourcing, and customer-focused communication,
              we work towards making Indian products accessible to buyers across international markets.
            </p>

            <div className="about-highlights">
              {highlights.map((item, idx) => (
                <div key={idx} className="highlight-item">
                  <div className="highlight-icon">{item.icon}</div>
                  <div className="highlight-text">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-badge">
              <h3>Quality &amp; Trust</h3>
              <p>Every product is sourced with care, verified for quality, and delivered with transparency.</p>
            </div>
          </div>

          <div className="about-image">
            <div className="about-image-wrapper">
              <img
                src="/src/assets/images/about-image.svg"
                alt="Indian products and global trade"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;