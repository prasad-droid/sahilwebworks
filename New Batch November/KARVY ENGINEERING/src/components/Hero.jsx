function Hero() {
  const handleScroll = (e, target) => {
    e.preventDefault()
    const el = document.getElementById(target)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero" id="home" aria-label="KARVY ENGINEERING hero">
      <div className="hero__bg" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=80"
          alt=""
          className="hero__bg-image"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__overlay" />
        <div className="hero__overlay hero__overlay--bottom" />
      </div>

      <div className="container hero__content">
        <p className="hero__eyebrow">
          <span className="hero__eyebrow-line" aria-hidden="true" />
          KARVY ENGINEERING &nbsp;|&nbsp; Infinite Solutions
        </p>

        <h1 className="hero__title">
          Engineering Precision.
          <span className="hero__title-accent">Delivering Infinite Solutions.</span>
        </h1>

        <p className="hero__subtitle">
          Your trusted partner for pharmaceutical engineering, precision-engineered
          components, industrial equipment and electrical and electronic supplies.
        </p>

        <div className="hero__actions">
          <a
            href="#products"
            className="btn btn--primary"
            onClick={(e) => handleScroll(e, 'products')}
          >
            Explore Our Products
            <svg className="btn__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="#contact"
            className="btn btn--outline-light"
            onClick={(e) => handleScroll(e, 'contact')}
          >
            Contact Us
          </a>
        </div>

        <div className="hero__trust">
          <div className="hero__trust-item">
            <span className="hero__trust-value">Precision</span>
            <span className="hero__trust-label">Engineered Quality</span>
          </div>
          <div className="hero__trust-divider" aria-hidden="true" />
          <div className="hero__trust-item">
            <span className="hero__trust-value">Reliable</span>
            <span className="hero__trust-label">Industrial Solutions</span>
          </div>
          <div className="hero__trust-divider" aria-hidden="true" />
          <div className="hero__trust-item">
            <span className="hero__trust-value">Customer-Focused</span>
            <span className="hero__trust-label">Tailored to Your Needs</span>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hero__scroll"
        aria-label="Scroll to About section"
        onClick={(e) => handleScroll(e, 'about')}
      >
        <span className="hero__scroll-mouse">
          <span className="hero__scroll-wheel" />
        </span>
        <span className="hero__scroll-text">Scroll</span>
      </a>
    </section>
  )
}

export default Hero
