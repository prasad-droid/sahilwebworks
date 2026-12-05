import { ASSETS } from '../data/assets.js';
import { featuredProduct } from '../data/products.js';
import { navigateTo } from '../utils/scroll.js';
import useReveal from '../hooks/useReveal.js';
import '../styles/Hero.css';

function Paw({ className, size = 34 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
    >
      <ellipse cx="20" cy="18" rx="7" ry="9" />
      <ellipse cx="34" cy="13" rx="7" ry="9" />
      <ellipse cx="47" cy="21" rx="7" ry="9" />
      <ellipse cx="52" cy="37" rx="6.5" ry="8" />
      <path d="M32 30c9 0 17 7 17 15s-7 11-17 11-17-3-17-11 8-15 17-15Z" />
    </svg>
  );
}

export default function Hero() {
  const ref = useReveal();

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
        <Paw className="paw-print hero__paw hero__paw--1" size={46} />
        <Paw className="paw-print hero__paw hero__paw--2" size={32} />
        <Paw className="paw-print hero__paw hero__paw--3" size={38} />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy" data-reveal>
          <span className="eyebrow">Kitty-fy Cat Litter</span>

          <h1 className="hero__title">
            A Cleaner, Happier Space{' '}
            <span className="hero__accent">
              for Your Cat
              <svg viewBox="0 0 220 16" className="hero__underline" aria-hidden="true">
                <path
                  d="M4 11c46-8 122-10 212-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>{'.'}
          </h1>

          <p className="hero__text">
            Discover Kitty-fy Cat Litter, designed for everyday cat-care needs. Make your cat&apos;s
            space more comfortable while keeping your home fresh and clean.
          </p>

          <div className="hero__cta">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => navigateTo('products')}
            >
              Shop Kitty-fy
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => navigateTo('product-info')}
            >
              Explore More
            </button>
          </div>

          <ul className="hero__facts">
            <li>
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="m5 13 4 4L19 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Pet-focused products
            </li>
            <li>
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="m5 13 4 4L19 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Online ordering across India
            </li>
          </ul>
        </div>

        <div className="hero__visual" data-reveal style={{ '--reveal-delay': '0.14s' }}>
          <div className="hero__frame">
            <img
              src={ASSETS.heroCat}
              alt="A happy cat at home — Kitty-fy Cat Litter by Infynext Global Solutions"
              className="hero__photo"
              width="760"
              height="950"
              fetchpriority="high"
              decoding="async"
            />
            <span className="hero__ring" aria-hidden="true" />
          </div>

          {/* Product shot sitting alongside the cat */}
          <div className="hero__product">
            <img
              src={featuredProduct.image}
              alt={featuredProduct.imageAlt}
              width="240"
              height="280"
              decoding="async"
            />
          </div>

          <div className="hero__chip hero__chip--top">
            <span className="hero__chip-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  d="M12 21s-7-4.5-7-10a7 7 0 0 1 14 0c0 5.5-7 10-7 10Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <circle cx="12" cy="11" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
            <span>
              <strong>Orders across India</strong>
              <small>Shop online from anywhere</small>
            </span>
          </div>

          <div className="hero__chip hero__chip--bottom">
            <span className="hero__chip-icon hero__chip-icon--amber" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3.6 14.3 9l5.7.5-4.3 3.8 1.3 5.6L12 16l-5 2.9 1.3-5.6L4 9.5 9.7 9 12 3.6Z" />
              </svg>
            </span>
            <span>
              <strong>Kitty-fy Cat Litter</strong>
              <small>Our featured cat-care product</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
