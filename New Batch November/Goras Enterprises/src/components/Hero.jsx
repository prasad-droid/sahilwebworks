import { useEffect, useRef } from 'react';
import { ASSETS } from '../data/assets.js';
import { heroContent } from '../data/sections.js';
import { navigateTo } from '../utils/scroll.js';
import useReveal from '../hooks/useReveal.js';
import { CheckCircle2 } from 'lucide-react';
import '../styles/Hero.css';

export default function Hero() {
  const ref = useReveal();
  const bgRef = useRef(null);

  // Subtle parallax drift on the hero artwork (disabled under reduced motion).
  useEffect(() => {
    const node = bgRef.current;
    if (!node) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        node.style.transform = `translate3d(0, ${y * 0.12}px, 0) scale(1.06)`;
        raf = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="home" className="hero" ref={ref}>
      <img
        ref={bgRef}
        src={ASSETS.hero}
        alt="Industrial weaving machinery with rolls of premium cotton grey fabric at an Indian textile mill"
        className="hero__bg"
        width="1600"
        height="1200"
        fetchpriority="high"
        decoding="async"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__inner">
          <div data-reveal>
            <span className="hero__eyebrow">{heroContent.eyebrow}</span>

            <h1 className="hero__title">
              Connecting Global Buyers with <em>India’s</em> Finest Manufacturing.
            </h1>

            <p className="hero__lead">{heroContent.lead}</p>

            <div className="hero__cta">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => navigateTo('products')}
              >
                {heroContent.primaryCta}
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => navigateTo('contact')}
              >
                {heroContent.secondaryCta}
              </button>
            </div>

            <ul className="hero__facts">
              {heroContent.facts.map((fact) => (
                <li key={fact}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
