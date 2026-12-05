import Reveal from './Reveal';
import '../styles/our-values.css';

const VALUES = [
  { title: 'Quality', description: 'Quality builds trust, and we never compromise on it.' },
  { title: 'Trust', description: 'Honest products, honest sourcing, honest dealings.' },
  { title: 'Authenticity', description: 'Traditional methods and authentic taste in every product.' },
  { title: 'Customer Satisfaction', description: 'Long-lasting relationships through focused service.' },
];

export default function OurValues() {
  return (
    <section className="values section section--white" aria-label="Our values">
      <div className="container">
        <Reveal className="section-heading">
          <span className="section__eyebrow">What We Stand For</span>
          <h2 className="section__title">Our Values</h2>
        </Reveal>

        <div className="values__grid">
          {VALUES.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.1} className="value-reveal">
              <article className="value-card">
                <div className="value-card__icon">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
