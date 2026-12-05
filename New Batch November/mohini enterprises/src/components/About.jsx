import Reveal from './Reveal';
import MissionVision from './MissionVision';
import aboutImage from '../assets/images/about.jpg';
import '../styles/about.css';

export default function About() {
  return (
    <section id="about" className="about section" aria-label="About us">
      <div className="container">
        <div className="about__grid">
          <Reveal className="about__content">
            <span className="section__eyebrow">About Us</span>
            <h2>Bringing Natural Goodness to Every Home.</h2>
            <div className="about__story">
              <p>
                Mohini Enterprises is committed to providing natural, quality-focused food
                products that bring goodness and satisfaction to customers.
              </p>
              <p>
                With a focus on Desi Cow Ghee and Organic Honey, we aim to build a trusted food
                brand that values product quality, authenticity, and customer relationships.
              </p>
              <p>
                Our vision is to establish Mohini Enterprises as a recognized natural food
                products brand across India and international markets.
              </p>
            </div>
            <MissionVision />
          </Reveal>

          <Reveal className="about__media" delay={0.15}>
            <img
              className="about__image"
              src={aboutImage}
              alt="Premium organic honey from Mohini Enterprises"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
