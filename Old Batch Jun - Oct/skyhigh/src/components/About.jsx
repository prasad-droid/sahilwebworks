import bathTowel from '../assets/Bath Towel.jpeg';
import bathTowelsColors from '../assets/Bath Towels in different colors.jpeg';
import { useLanguage } from '../context/LanguageContext';
import '../styles/sections.css';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-container">
            <img
              src={bathTowel}
              alt={t('about.imageAlt')}
              className="about-image"
              loading="lazy"
              onError={(e) => {
                e.target.src = bathTowelsColors;
              }}
            />
          </div>
          <div className="about-content">
            <h2>{t('about.title')}</h2>
            <p className="about-tagline">{t('about.tagline')}</p>
            <p>
              {t('about.paragraph1')}
            </p>
            <p>
              {t('about.paragraph2')}
            </p>
            <p className="about-closing">{t('about.closing')}</p>
            <a
              href="#company"
              className="about-link"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#company')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {t('about.exploreGoals')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
