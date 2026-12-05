import { ArrowRight, ChevronDown } from 'lucide-react';
import bathTowelsColors from '../assets/Bath Towels in different colors.jpeg';
import bathTowel from '../assets/Bath Towel.jpeg';
import bathSheet from '../assets/Bath Sheet.jpeg';
import handTowels from '../assets/Hand Towels.jpeg';
import { useLanguage } from '../context/LanguageContext';
import '../styles/hero.css';

const Hero = () => {
  const { t } = useLanguage();

  const handleScroll = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-tagline">{t('hero.tagline')}</p>
          <h1 className="hero-title">
            {t('hero.title')}
          </h1>
          <p className="hero-subtitle">
            {t('hero.subtitle')}
          </p>
          <p className="hero-trust">
            {t('hero.trust')}
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => handleScroll('#inquiry')}
            >
              {t('hero.requestQuote')} <ArrowRight size={20} />
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => handleScroll('#products')}
            >
              {t('hero.exploreProducts')}
            </button>
          </div>
          <div className="hero-scroll" onClick={() => handleScroll('#trust')} style={{ cursor: 'pointer' }}>
            <div className="hero-scroll-line"></div>
            <span>{t('hero.scrollToDiscover')}</span>
            <ChevronDown size={18} />
          </div>
        </div>
        <div className="hero-images">
          <img
            src={bathTowelsColors}
            alt={t('hero.mainImageAlt')}
            className="hero-image-main"
            loading="eager"
            onError={(e) => {
              e.target.src = bathTowel;
            }}
          />
          <img
            src={bathSheet}
            alt={t('hero.secondaryImageAlt')}
            className="hero-image-secondary"
            loading="eager"
            onError={(e) => {
              e.target.src = handTowels;
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
