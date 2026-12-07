import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import "../styles/hero.css";

const HeroSection = () => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const heroImage = "/images/hero-dehydrated-mix.jpg";

  return (
    <section className="hero" id="home">
      <img
        className={`hero-bg ${revealed ? "hero-zoom" : ""}`}
        src={heroImage}
        alt="Premium dehydrated onion and garlic products composition"
        loading="eager"
        decoding="async"
      />
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-label">INDIA-BASED FOOD EXPORTER</div>
        <div className="hero-highlight">
          <span />
          24×7 Worldwide Trade
        </div>
        <h1>
          Delivering Premium Dehydrated Food Products to the World.
        </h1>
        <p>
          Your trusted Indian export partner for quality dehydrated onion and
          garlic products, serving international markets with a commitment to
          quality and reliable trade.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>
            Explore Our Products <ArrowRight size={20} />
          </button>
          <button className="btn btn-outline" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            Request Bulk Pricing
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

