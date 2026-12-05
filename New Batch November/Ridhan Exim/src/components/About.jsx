import { useState, useEffect } from 'react';
import { founders } from '../data/products';
import '../styles/about.css';

const MISSION = {
  title: 'Our Mission',
  text: 'To connect reliable Indian manufacturers, suppliers, and service providers with international markets through quality, transparency, and professional business relationships.',
};

const VISION = {
  title: 'Our Vision',
  text: 'To establish Ridhan EXIM as a trusted global business partner, creating meaningful opportunities between India and international markets.',
};

const VALUES = [
  'Quality & Reliability',
  'Transparency',
  'Professional Integrity',
  'Long-Term Partnerships',
];

const About = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about" className={`about section section-white reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container">
        <div className="about-grid">
          <div className="about-content reveal">
            <div className="section-header">
              <span className="eyebrow">About Us</span>
              <h2>Building Global Connections Through Trust.</h2>
            </div>

            <div className="about-story">
              <p>
                After spending over a decade in the IT industry and earning an MBA in Computer Management, I
                embarked on a new entrepreneurial journey driven by a vision to connect India with global opportunities.
              </p>
              <p>
                Today, I am the Founder &amp; Director of Ridhan EXIM Pvt. Ltd., an international trade company committed
                to building trusted business relationships across borders through quality products, professional services,
                and ethical business practices.
              </p>
              <div className="about-mission">
                <span className="about-mission-label">Our mission is simple:</span>
                <span className="about-mission-values">Connect &nbsp;•&nbsp; Trade &nbsp;•&nbsp; Deliver &nbsp;•&nbsp; Grow</span>
              </div>
              <p>
                We believe international business is built on trust, long-term partnerships, and creating value for
                everyone involved.
              </p>
            </div>

            <div className="about-features" style={{ marginTop: '30px' }}>
              <div className="feature-row">
                <div className="feature-item">
                  <h4 className="feature-title">{MISSION.title}</h4>
                  <p>{MISSION.text}</p>
                </div>
                <div className="feature-item">
                  <h4 className="feature-title">{VISION.title}</h4>
                  <p>{VISION.text}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="values reveal">
          <div className="section-header">
            <span className="eyebrow">Our Core Values</span>
            <h2>The Principles We Stand By</h2>
          </div>
          <div className="values-grid">
            {VALUES.map((value, i) => (
              <div key={value} className="value-card reveal" style={{ animationDelay: `${0.15 + i * 0.08}s` }}>
                <div className="value-badge">{i + 1}</div>
                <h3>{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FoundersSection />
    </section>
  );
};

const FoundersSection = () => {
  return (
    <section id="founders" className="founders section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Founders</span>
          <h2>Led by Vision. Guided by Experience.</h2>
        </div>
        <div className="founders-grid">
          {founders.map((founder) => (
            <article key={founder.id} className="founder-card reveal">
              <div className="founder-avatar">{founder.initials}</div>
              <div className="founder-info">
                <h3>{founder.name}</h3>
                <p className="founder-role">{founder.role}</p>
              </div>
              <p className="founder-bio">{founder.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;


