import './About.css';

export default function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-heading">
      <div className="container about-inner">
        <div className="about-visual reveal">
          <div className="about-visual-frame">
            <div className="about-visual-panel">
              <div className="about-visual-map" aria-hidden="true">
                <svg viewBox="0 0 600 700" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <pattern id="aboutDots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="0.9" fill="rgba(197,161,90,0.16)" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="#162f4a" />
                  <rect width="100%" height="100%" fill="url(#aboutDots)" />
                  <g fill="none" stroke="rgba(197,161,90,0.2)" strokeWidth="1">
                    <ellipse cx="170" cy="260" rx="120" ry="85" />
                    <ellipse cx="170" cy="420" rx="70" ry="90" />
                    <ellipse cx="380" cy="240" rx="110" ry="90" />
                    <ellipse cx="400" cy="430" rx="80" ry="95" />
                    <ellipse cx="520" cy="300" rx="60" ry="55" />
                  </g>
                  <g stroke="rgba(197,161,90,0.45)" strokeWidth="1" fill="none">
                    <path d="M340 310 C 280 280, 230 290, 180 270" />
                    <path d="M340 310 C 400 270, 450 280, 500 300" />
                    <path d="M340 310 C 380 380, 420 410, 430 440" />
                    <path d="M340 310 C 280 370, 230 400, 190 430" />
                    <circle cx="340" cy="310" r="5" fill="#C5A15A" />
                    <circle cx="340" cy="310" r="12" fill="none" stroke="#C5A15A" strokeWidth="0.8" opacity="0.6" />
                    <circle cx="340" cy="310" r="22" fill="none" stroke="#C5A15A" strokeWidth="0.6" opacity="0.3" />
                  </g>
                  <g fill="rgba(197,161,90,0.55)">
                    <circle cx="180" cy="270" r="3" />
                    <circle cx="500" cy="300" r="3" />
                    <circle cx="430" cy="440" r="3" />
                    <circle cx="190" cy="430" r="3" />
                  </g>
                  <text x="340" y="350" textAnchor="middle" fontFamily="Georgia,serif" fontSize="18" fill="rgba(255,255,255,0.5)" letterSpacing="6">INDIA</text>
                </svg>
              </div>
              <div className="about-visual-overlay">
                <div className="about-visual-brand">
                  <img src="/images/logo.jpg" alt="RMU EXIM LLP" className="about-visual-logo" />
                </div>
                <div className="about-visual-caption">
                  <p className="about-visual-caption-top">From India</p>
                  <p className="about-visual-caption-main">To Global Markets</p>
                  <span className="about-visual-line"></span>
                </div>
              </div>
            </div>
            <div className="about-experience-note">
              <span className="about-note-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V7l-8-4-8 4v5c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-5"/></svg>
              </span>
              <div>
                <p className="about-note-title">Quality &amp; Trust</p>
                <p className="about-note-text">Committed to authentic Indian products and professional export solutions.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-content reveal reveal-delay-1">
          <p className="section-label">About Us</p>
          <h2 className="section-heading" id="about-heading">
            Building Trusted Connections for <span className="gold">Indian Products</span>
          </h2>
          <p className="about-lead">
            RMU EXIM LLP is an export-focused business committed to promoting authentic and quality Indian products
            across domestic and international markets.
          </p>
          <p className="about-text">
            Our focus is on connecting customers and business partners with Indian products through professional export
            services, customer-oriented business practices and a commitment to quality.
          </p>
          <p className="about-text">
            We aim to establish long-term business relationships by understanding customer requirements and exploring
            opportunities in domestic and global markets.
          </p>

          <div className="about-mv">
            <div className="mv-card">
              <div className="mv-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>
                </svg>
              </div>
              <div>
                <h3 className="mv-title">Our Mission</h3>
                <p className="mv-text">
                  To connect authentic and quality Indian products with customers across the world through dependable
                  business relationships and professional export solutions.
                </p>
              </div>
            </div>
            <div className="mv-card">
              <div className="mv-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.8"/>
                </svg>
              </div>
              <div>
                <h3 className="mv-title">Our Vision</h3>
                <p className="mv-text">
                  To establish RMU EXIM LLP as a recognised and trusted Indian export brand in domestic and
                  international markets.
                </p>
              </div>
            </div>
          </div>

          <p className="about-note-muted">
            <span className="about-note-muted-dot" aria-hidden="true"></span>
            Company profile details will be updated as RMU EXIM LLP shares additional information.
          </p>
        </div>
      </div>
    </section>
  );
}
