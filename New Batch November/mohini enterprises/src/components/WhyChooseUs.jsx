import Reveal from './Reveal';
import '../styles/features.css';

const FEATURES = [
  {
    title: 'Quality Commitment',
    description: 'A strong focus on providing quality food products.',
  },
  {
    title: 'Natural Product Selection',
    description: 'Products selected for customers who appreciate natural food choices.',
  },
  {
    title: 'Customer Satisfaction',
    description: 'Building lasting relationships through customer-focused service.',
  },
  {
    title: 'Authentic Food Products',
    description: 'Bringing traditional Indian food products to modern consumers.',
  },
  {
    title: 'Reliable Business Approach',
    description: 'Committed to professional communication and dependable customer service.',
  },
  {
    title: 'Growing Market Reach',
    description: 'Building connections with customers and business partners across India and international markets.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="why section section--forest" aria-label="Why choose us">
      <div className="container">
        <Reveal className="section-heading">
          <span className="section__eyebrow">Why Choose Us</span>
          <h2 className="section__title">Why Choose Mohini Enterprises?</h2>
          <p className="section__subtitle">
            Quality, authenticity, and customer satisfaction — the foundation of everything we
            do.
          </p>
        </Reveal>

        <div className="why__grid">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={(index % 3) * 0.12} className="why-reveal">
              <article className="why-card">
                <div className="why-card__icon">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
