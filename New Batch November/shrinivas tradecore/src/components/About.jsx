import { Check } from 'lucide-react';

const values = [
  {
    title: 'Quality-Focused Sourcing',
    text: 'Products selected with careful attention to buyer requirements.',
  },
  {
    title: 'Competitive Pricing',
    text: 'Commercial options shaped around the needs of global buyers.',
  },
  {
    title: 'Reliable Partnerships',
    text: 'Long-term relationships built on transparency and consistency.',
  },
];

export default function About() {
  return (
    <section id="about" className="section section--white about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__visual" data-reveal>
          <img
            src="/images/about-processing.webp"
            alt="Workers in a food processing facility handling agricultural produce"
            loading="lazy"
          />
          <div className="about__visual-badge">
            <span>Our foundation</span>
            <strong>Trusted sourcing, dependable partnerships.</strong>
          </div>
          <span className="about__visual-accent" aria-hidden="true" />
        </div>

        <div className="about__content">
          <p className="eyebrow" data-reveal>
            About Us
          </p>
          <h2 id="about-title" className="section-title" data-reveal style={{ '--reveal-delay': '80ms' }}>
            Bringing India&apos;s Agricultural Excellence to Global Markets.
          </h2>

          <div className="about__copy" data-reveal style={{ '--reveal-delay': '140ms' }}>
            <p>
              SRINIVAS TRADECORE is an India-based merchant export company specializing in the sourcing and
              export of quality agricultural products to international markets.
            </p>
            <p>
              Our product portfolio includes dehydrated fruits and vegetables in powder and flake forms,
              pulses, lentils, grains and other agro commodities.
            </p>
            <p>
              We work with trusted farmers, manufacturers, processors and suppliers to source products that
              meet customer specifications and market requirements. With a strong focus on quality,
              competitive pricing, reliable sourcing and customized solutions, we aim to connect India&apos;s
              agricultural potential with global business opportunities.
            </p>
          </div>

          <ul className="about__values">
            {values.map((value, index) => (
              <li key={value.title} data-reveal style={{ '--reveal-delay': `${180 + index * 80}ms` }}>
                <span className="about__value-icon" aria-hidden="true">
                  <Check size={17} strokeWidth={2.4} />
                </span>
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="about__note" data-reveal style={{ '--reveal-delay': '440ms' }}>
            At SRINIVAS TRADECORE, we believe in building lasting partnerships through trust, transparency and
            consistent commitment to quality.
          </p>

          <a className="text-link" href="#products" data-reveal style={{ '--reveal-delay': '500ms' }}>
            Discover our product range
          </a>
        </div>
      </div>
    </section>
  );
}
