import { ArrowRight, ChevronDown } from 'lucide-react'
import { scrollToSection } from '../utils/scroll.js'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="hero__media">
        <img
          src="/images/hero-rice-grains.webp"
          alt="Close-up of premium white rice grains, representing quality agricultural commodities for export"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__overlay" aria-hidden="true" />
      </div>

      <div className="container hero__content">
        <p className="hero__eyebrow">Agricultural Commodities &amp; Merchant Export Trading</p>
        <h1 className="hero__title">
          Sourcing Quality. <span>Delivering Trust.</span>
        </h1>
        <p className="hero__subtitle">
          Your Trusted Partner for Agricultural Products and Global Trade.
        </p>
        <p className="hero__desc">
          UJJWALA ENTERPRISES specializes in sourcing and supplying quality agricultural
          commodities, rice and dehydrated onion powder for international markets.
        </p>
        <div className="hero__actions">
          <button
            type="button"
            className="btn btn--gold"
            onClick={() => scrollToSection('products')}
          >
            Explore Our Products
            <ArrowRight size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => scrollToSection('contact')}
          >
            Request a Quote
          </button>
        </div>
      </div>

      <button
        type="button"
        className="hero__scroll"
        aria-label="Scroll to About Us"
        onClick={() => scrollToSection('about')}
      >
        <ChevronDown size={22} aria-hidden="true" />
      </button>
    </section>
  )
}
