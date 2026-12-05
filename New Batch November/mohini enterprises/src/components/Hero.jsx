import gheeImage from '../assets/images/ghee.jpg';
import '../styles/hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__eyebrow">Natural Food Essentials</span>
          <h1 className="hero__title">Pure Goodness. Natural Quality. Trusted Taste.</h1>
          <p className="hero__text">
            Discover the goodness of carefully selected natural food products from Mohini
            Enterprises. Bringing quality Desi Cow Ghee and Organic Honey to your home with a
            commitment to authenticity and customer satisfaction.
          </p>
          <div className="hero__actions">
            <a href="#products" className="btn btn--primary">
              Explore Our Products
            </a>
            <a href="#contact" className="btn btn--outline">
              Contact Us
            </a>
          </div>
        </div>

        <div className="hero__media">
          <img
            className="hero__image"
            src={gheeImage}
            alt="Traditional bowl of golden Desi Cow Ghee prepared by Mohini Enterprises"
          />
          <div className="hero__badge">
            <span className="hero__badge-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </span>
            <div>
              <strong>Pure Desi Ghee</strong>
              <small>Traditional recipe</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
