import { ArrowRight, Clock, Home, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import './HeroSection.css';

export default function HeroSection() {
  const { t, lang } = useLanguage();

  const go = (id) => (event) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      {/* Soft background shapes */}
      <span className="hero__blob hero__blob--1" aria-hidden="true" />
      <span className="hero__blob hero__blob--2" aria-hidden="true" />
      <span className="hero__leaf hero__leaf--1" aria-hidden="true" />
      <span className="hero__leaf hero__leaf--2" aria-hidden="true" />

      <div className="hero__inner container">
        <div className="hero__content">
          <p className="hero__badge hero-anim hero-anim--1">
            <Sparkles size={15} aria-hidden="true" />
            {t.hero.badge}
          </p>

          <h1 id="hero-heading" className="hero__title hero-anim hero-anim--2">
            {t.hero.heading}
          </h1>

          <p className="hero__tagline hero-anim hero-anim--3">
            <span className="hero__tagline-mark" aria-hidden="true">
              “
            </span>
            {t.hero.tagline}
          </p>

          <p className="hero__sub hero-anim hero-anim--4">{t.hero.sub}</p>

          <div className="hero__cta hero-anim hero-anim--5">
            <a className="btn btn--primary btn--lg" href="#products" onClick={go('products')}>
              {t.hero.ctaPrimary}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--outline btn--lg" href="#contact" onClick={go('contact')}>
              {t.hero.ctaSecondary}
            </a>
          </div>

          <p className="hero__alt-tagline hero-anim hero-anim--6">{t.hero.taglineAlt}</p>

          <ul className="hero__stats hero-anim hero-anim--6">
            <li className="hero__stat">
              <Sparkles size={19} aria-hidden="true" />
              <span>{t.hero.statProducts}</span>
            </li>
            <li className="hero__stat">
              <Home size={19} aria-hidden="true" />
              <span>{t.hero.statHomely}</span>
            </li>
            <li className="hero__stat">
              <Clock size={19} aria-hidden="true" />
              <span>{t.hero.statQuick}</span>
            </li>
          </ul>
        </div>

        {/* Food photography composition */}
        <div className="hero__visual hero-anim hero-anim--3" aria-hidden="false">
          <figure className="hero__frame hero__frame--main">
            <img
              src="/images/hero-thali.jpg"
              alt={
                lang === 'mr'
                  ? 'दक्षिण भारतीय थाळी – इडली, डोसा आणि चटण्यांसह पौष्टिक नाश्ता'
                  : 'A South Indian thali with idli, dosa and chutneys'
              }
              width="1920"
              height="1184"
              fetchpriority="high"
              decoding="async"
            />
          </figure>
          <figure className="hero__frame hero__frame--top">
            <img
              src="/images/hero-sweets.jpg"
              alt={
                lang === 'mr' ? 'पारंपरिक भारतीय मिठाईःंची थाळी' : 'A plate of traditional Indian sweets'
              }
              width="1920"
              height="886"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className="hero__frame hero__frame--bottom">
            <img
              src="/images/hero-filter-coffee.jpg"
              alt={
                lang === 'mr' ? 'काचेच्या पिशव्यात गरम फिल्टर कॉफी' : 'Hot filter coffee served in steel tumblers'
              }
              width="1920"
              height="2517"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <span className="hero__chip hero__chip--1" aria-hidden="true">
            इडली · डोसा
          </span>
          <span className="hero__chip hero__chip--2" aria-hidden="true">
            गुलाबजाम · जिलेबी
          </span>
        </div>
      </div>

      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            d="M0,56 C240,96 480,16 720,40 C960,64 1200,96 1440,48 L1440,90 L0,90 Z"
            fill="var(--color-cream)"
          />
        </svg>
      </div>
    </section>
  );
}
