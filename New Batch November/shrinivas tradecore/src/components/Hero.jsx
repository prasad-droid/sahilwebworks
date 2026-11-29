import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <img
        className="hero__background"
        src="/images/hero-market.webp"
        alt="Colourful Indian spices and dried agricultural produce displayed at a market"
        loading="eager"
        fetchpriority="high"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__inner">
        <p className="hero__eyebrow">India-Based Merchant Export Company</p>

        <h1 id="hero-title" className="hero__title">
          Global Reach, <span>Local Trust.</span>
        </h1>

        <h2 className="hero__subheading">
          Connecting India&apos;s Agricultural Excellence with the World.
        </h2>

        <p className="hero__description">
          Your trusted sourcing partner for premium dehydrated fruits and vegetables, pulses, lentils, grains
          and agricultural commodities from India.
        </p>

        <div className="hero__actions">
          <a className="btn btn--gold" href="#products">
            Explore Our Products <ArrowRight size={17} />
          </a>
          <a className="btn btn--outline" href="#contact">
            Get a Quote <ArrowUpRight size={17} />
          </a>
        </div>

        <ul className="hero__tags" aria-label="Product focus areas">
          <li>Dehydrated Fruits &amp; Vegetables</li>
          <li>Pulses &amp; Lentils</li>
          <li>Grains &amp; Agro Commodities</li>
        </ul>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to about section">
        <span>Scroll to explore</span>
        <ArrowDown size={17} />
      </a>
    </section>
  );
}
