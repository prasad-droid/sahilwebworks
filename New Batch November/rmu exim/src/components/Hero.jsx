import './Hero.css';

export default function Hero() {
  const handleNav = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="home" aria-label="RMU EXIM LLP introduction">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg-gradient"></div>
        <svg className="hero-world-map" viewBox="0 0 1200 600" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="dotPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.8" fill="rgba(197,161,90,0.18)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotPattern)" />
          {/* Simplified world map dots/continents suggestion */}
          <g fill="none" stroke="rgba(197,161,90,0.18)" strokeWidth="0.8">
            <ellipse cx="280" cy="220" rx="170" ry="120" />
            <ellipse cx="300" cy="380" rx="90" ry="110" />
            <ellipse cx="600" cy="200" rx="140" ry="110" />
            <ellipse cx="620" cy="380" rx="100" ry="120" />
            <ellipse cx="860" cy="200" rx="180" ry="130" />
            <ellipse cx="980" cy="360" rx="90" ry="80" />
          </g>
          <g stroke="rgba(197,161,90,0.25)" strokeWidth="0.8" fill="none">
            <path d="M620 280 C 500 240, 420 260, 320 240" />
            <path d="M620 280 C 700 240, 800 230, 900 260" />
            <path d="M620 280 C 680 340, 760 380, 860 360" />
            <path d="M620 280 C 540 340, 450 370, 340 390" />
            <circle cx="620" cy="280" r="4" fill="#C5A15A" />
            <circle cx="320" cy="240" r="2.5" fill="rgba(197,161,90,0.7)" />
            <circle cx="900" cy="260" r="2.5" fill="rgba(197,161,90,0.7)" />
            <circle cx="860" cy="360" r="2.5" fill="rgba(197,161,90,0.7)" />
            <circle cx="340" cy="390" r="2.5" fill="rgba(197,161,90,0.7)" />
          </g>
          {/* Arc lines */}
          <g stroke="rgba(197,161,90,0.12)" strokeWidth="1" fill="none">
            <path d="M320 240 Q 470 120 620 280" />
            <path d="M620 280 Q 760 140 900 260" />
            <path d="M620 280 Q 760 420 860 360" />
          </g>
        </svg>
        <div className="hero-glow hero-glow-a"></div>
        <div className="hero-glow hero-glow-b"></div>
      </div>

      <div className="container hero-inner">
        <div className="hero-content">
          <p className="hero-kicker">
            <span className="hero-kicker-line"></span>
            <span>RMU EXIM LLP &bull; India</span>
          </p>
          <h1 className="hero-title">
            Authentic Indian Products.
            <span className="hero-title-gold">Trusted Global Connections.</span>
          </h1>
          <p className="hero-subtitle">Your Partner for Quality Indian Products and Export Solutions.</p>
          <p className="hero-desc">
            RMU EXIM LLP connects authentic and quality Indian products with domestic and international markets.
            We aim to build reliable business relationships by providing product-focused sourcing and export solutions.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#products" onClick={(e) => handleNav(e, 'products')}>
              Explore Our Products
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
            </a>
            <a className="btn btn-outline" href="#contact" onClick={(e) => handleNav(e, 'contact')}>
              Send Business Enquiry
            </a>
          </div>
          <div className="hero-trust">
            <div className="hero-trust-item">
              <span className="hero-trust-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
              </span>
              <span>Domestic &amp; Global Markets</span>
            </div>
            <div className="hero-trust-divider" aria-hidden="true"></div>
            <div className="hero-trust-item">
              <span className="hero-trust-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 8.8l6.5-.9L12 2z"/></svg>
              </span>
              <span>Authentic &amp; Quality Focused</span>
            </div>
            <div className="hero-trust-divider" aria-hidden="true"></div>
            <div className="hero-trust-item">
              <span className="hero-trust-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
              <span>Professional Business Approach</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Indian product showcase">
          <div className="hero-collage">
            <div className="collage-card collage-card-a">
              <img src="/images/product-1.jpg" alt="Indian product showcase from RMU EXIM LLP" loading="eager" />
            </div>
            <div className="collage-card collage-card-b">
              <img src="/images/product-2.jpg" alt="Quality Indian product showcase from RMU EXIM LLP" loading="eager" />
            </div>
            <div className="collage-card collage-card-c">
              <img src="/images/product-4.jpg" alt="Authentic Indian product showcase from RMU EXIM LLP" loading="eager" />
            </div>
            <div className="collage-card collage-card-d">
              <img src="/images/product-3.jpg" alt="Indian export product showcase from RMU EXIM LLP" loading="eager" />
            </div>
            <div className="hero-badge">
              <div className="hero-badge-inner">
                <span className="hero-badge-top">RMU EXIM LLP</span>
                <span className="hero-badge-main">Authentic</span>
                <span className="hero-badge-sub">Indian Products</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#about" onClick={(e) => handleNav(e, 'about')} aria-label="Scroll to About section">
        <span className="hero-scroll-line"></span>
        <span className="hero-scroll-text">Scroll</span>
      </a>
    </section>
  );
}
