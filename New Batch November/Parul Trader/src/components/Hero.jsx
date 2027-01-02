import './Hero.css';

const heroImage =
  'https://images.pexels.com/photos/6187593/pexels-photo-6187593.jpeg?auto=compress&cs=tinysrgb&w=1600';

function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const navHeight = document.querySelector('.navbar')?.offsetHeight || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="home" aria-label="PARUL TRADERS introduction">
      <div className="hero-bg-decor hero-bg-decor-a" aria-hidden="true"></div>
      <div className="hero-bg-decor hero-bg-decor-b" aria-hidden="true"></div>

      <div className="hero-inner container">
        <div className="hero-content">
          <p className="section-label hero-label">
            <span>Trusted Pulses &amp; Cereals Trading</span>
          </p>

          <h1 className="hero-title">
            Quality Pulses.
            <span className="hero-title-accent">Trusted Relationships.</span>
          </h1>

          <p className="hero-supporting">
            PARUL TRADERS <span className="hero-supporting-divider">–</span> Your Trusted Partner in Pulses and Cereals.
          </p>

          <p className="hero-description">
            With 30 years of trading experience, we supply quality pulses and cereals while building lasting relationships
            with our customers through trust, consistency and reasonable pricing.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#products" onClick={(e) => handleScroll(e, '#products')}>
              Explore Our Products
            </a>
            <a className="btn btn-outline-green hero-btn-secondary" href="#contact" onClick={(e) => handleScroll(e, '#contact')}>
              Contact Us
            </a>
          </div>

          <div className="hero-trust">
            <div className="hero-trust-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l2.9 5.88 6.5.95-4.7 4.58 1.1 6.47L12 16.9 6.2 19.88l1.1-6.47L2.6 8.83l6.5-.95L12 2z" />
              </svg>
            </div>
            <div className="hero-trust-text">
              <span className="hero-trust-number">30 Years</span>
              <span className="hero-trust-label">of Trading Experience</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <div className="hero-image-inner">
              <img
                src={heroImage}
                alt="Variety of Indian pulses, lentils, chickpeas and grains displayed for trading"
                className="hero-image"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="hero-image-note">
              <span className="hero-image-note-top">Pulses &amp; Cereals</span>
              <span className="hero-image-note-bottom">Quality you can rely on</span>
            </div>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#about" onClick={(e) => handleScroll(e, '#about')} aria-label="Scroll to About section">
        <span className="hero-scroll-line" aria-hidden="true"></span>
        <span className="hero-scroll-text">Scroll</span>
      </a>
    </section>
  );
}

export default Hero;
