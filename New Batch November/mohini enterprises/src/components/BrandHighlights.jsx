import Reveal from './Reveal';
import '../styles/highlights.css';

const HIGHLIGHTS = [
  {
    title: 'Quality-Focused Products',
    description: 'Every product is selected and prepared with a strong focus on quality.',
  },
  {
    title: 'Natural Food Selection',
    description: 'Natural food choices that bring goodness and wellness to everyday meals.',
  },
  {
    title: 'Customer Satisfaction',
    description: 'We build lasting relationships through customer-focused service.',
  },
  {
    title: 'Trusted Business Approach',
    description: 'A dependable approach to business, communication, and fair dealing.',
  },
];

export default function BrandHighlights() {
  return (
    <section className="highlights section" aria-label="Brand highlights">
      <div className="container">
        <div className="highlights__grid">
          {HIGHLIGHTS.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1} className="highlight-reveal">
              <article className="highlight-card">
                <div className="highlight-card__icon">
                  <svg
                    width="30"
                    height="30"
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
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
