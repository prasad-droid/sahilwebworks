import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import heroMain from '../assets/images/hero-main.jpg';
import heroSecondary from '../assets/images/hero-secondary.jpg';
import '../styles/hero.css';

const HIGHLIGHTS = [
  { title: 'Agricultural Product Exports', desc: 'Premium Indian agricultural produce for international wholesale markets.' },
  { title: 'Non-Agricultural Exports', desc: 'Garments, children’s clothing, toys, lifestyle products & customised sourcing.' },
  { title: 'Professional Consultancy', desc: 'Vastu consultancy, Mid-Brain Activation & Quantum Speed Reading services.' },
  { title: 'Global Business Connections', desc: 'Trusted trading links connecting Indian suppliers with buyers worldwide.' },
];

const Hero = () => {
  const [isMounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className={`hero${isMounted ? ' animate' : ''}`}>
      {/* Subtle background decorative animation */}
      <div className="hero-bg"></div>
      <div className="container hero-container">
        {/* Left: content */}
        <div className="hero-content reveal">
          <p className="hero-kicker" style={{ animationDelay: '0.12s' }}>
            Exporting Quality Indian Goods Worldwide
          </p>
          <h1 className="hero-title" style={{ animationDelay: '0.32s' }}>
            Rooted in India.<br /> Reaching the World.
          </h1>
          <p className="hero-subtitle" style={{ animationDelay: '0.52s' }}>
            Connecting global markets with quality Indian products, trusted sourcing, and
            professional services. Your reliable partner for international trade and business opportunities.
          </p>
          <div className="hero-actions" style={{ animationDelay: '0.72s' }}>
            <a
              href="#products"
              className="btn btn-primary btn-lg"
              onClick={(e) => { e.preventDefault(); handleScroll('#products'); }}
            >
              Explore Our Products <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="btn btn-outline-light btn-lg"
              onClick={(e) => { e.preventDefault(); handleScroll('#contact'); }}
            >
              Connect With Us
            </a>
          </div>
          <div className="hero-scroll" onClick={() => handleScroll('#about')} aria-label="Scroll to About Us">
            <div className="hero-scroll-line"></div>
            <span>About Us</span>
            <ChevronDown size={20} />
          </div>
        </div>

        {/* Right: images */}
        <div className="hero-images reveal" style={{ animationDelay: '0.2s' }}>
          <div className="hero-image-wrap hero-image-main-wrap">
            <img src={heroMain} alt="International shipping port with cargo containers and logistics" loading="eager" className="hero-image-main" />
          </div>
          <div className="hero-image-wrap hero-image-secondary-wrap">
            <img src={heroSecondary} alt="Indian agricultural produce and fresh commodities" loading="lazy" className="hero-image-secondary" />
          </div>
        </div>
      </div>

      {/* Business highlights */}
      <div className="highlights reveal">
        <div className="container">
          <div className="highlights-grid">
            {HIGHLIGHTS.map((item, i) => (
              <div key={item.id || item.title} className="highlight-card reveal" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
                <div className="highlight-number">{i + 1}</div>
                <div className="highlight-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative global trade network */}
      <div className="trade-network">
        <svg viewBox="0 0 1000 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="netGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#163d32" stopOpacity="0" />
              <stop offset="50%" stopColor="#c9a45c" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#163d32" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M 50 70 Q 250 20 450 70 T 850 70" stroke="url(#netGrad)" strokeWidth="2.2" fill="none" strokeOpacity="0.6" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
