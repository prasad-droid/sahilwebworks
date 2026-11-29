import { ArrowDown, ArrowUpRight, MoveRight } from 'lucide-react'
import heroImage from '../assets/images/hero-exports.jpg'
import { scrollToSection } from '../utils/scroll.js'

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img
        className="hero-image"
        src={heroImage}
        alt="An arrangement of Indian agricultural produce and regional products ready for export"
        fetchPriority="high"
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content container">
        <p className="hero-eyebrow hero-animate hero-animate-1">
          <span className="eyebrow-line" aria-hidden="true" />
          Indian Origin · Global Vision
        </p>

        <h1 className="hero-title hero-animate hero-animate-2" id="hero-title">
          Inspired by Swarajya,
          <br />
          <em>Driven by Global Excellence.</em>
        </h1>

        <h2 className="hero-subtitle hero-animate hero-animate-3">Connecting Indian Products to the World.</h2>

        <p className="hero-description hero-animate hero-animate-4">
          Discover quality agricultural products, traditional specialties, food products and unique Indian
          products sourced from Konkan, Maharashtra, Gujarat and across India.
        </p>

        <div className="hero-actions hero-animate hero-animate-5">
          <a className="button button-gold" href="#products" onClick={(event) => { event.preventDefault(); scrollToSection('products') }}>
            Explore Our Products <MoveRight size={18} aria-hidden="true" />
          </a>
          <a className="button button-outline-light" href="#partner" onClick={(event) => { event.preventDefault(); scrollToSection('partner') }}>
            Partner With Us <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="hero-footer container hero-animate hero-animate-6">
        <div className="hero-origins">
          <span>Konkan</span>
          <span aria-hidden="true">·</span>
          <span>Maharashtra</span>
          <span aria-hidden="true">·</span>
          <span>Gujarat</span>
          <span aria-hidden="true">·</span>
          <span>Across India</span>
        </div>
        <a className="hero-scroll" href="#about" onClick={(event) => { event.preventDefault(); scrollToSection('about') }}>
          Scroll to explore <ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export default Hero
