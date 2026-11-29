import { CheckCircle2 } from 'lucide-react';

const commitments = [
  'Responsible Product Sourcing',
  'Customer Specifications',
  'Consistent Quality Focus',
  'Reliable Supplier Relationships',
  'Transparent Communication',
  'Customer Satisfaction',
];

export default function QualityCommitment() {
  return (
    <section id="quality" className="section section--white quality" aria-labelledby="quality-title">
      <div className="container quality__grid">
        <div className="quality__visual" data-reveal>
          <img
            src="/images/quality-sourcing.webp"
            alt="Agricultural workers tending to crops in a field in India"
            loading="lazy"
          />
          <div className="quality__visual-caption">
            <span>Our commitment</span>
            <p>Quality begins at the source.</p>
          </div>
        </div>

        <div className="quality__content">
          <p className="eyebrow" data-reveal>
            Our Commitment to Quality
          </p>
          <h2 id="quality-title" className="section-title" data-reveal style={{ '--reveal-delay': '80ms' }}>
            Quality is the Foundation of Every Partnership.
          </h2>

          <div data-reveal style={{ '--reveal-delay': '140ms' }}>
            <p>
              At SRINIVAS TRADECORE, we understand the importance of quality and consistency in international
              agricultural trade.
            </p>
            <p>
              We focus on sourcing products according to customer requirements and maintaining reliable
              relationships with farmers, manufacturers, processors and suppliers.
            </p>
          </div>

          <ul className="quality__list">
            {commitments.map((item, index) => (
              <li key={item} data-reveal style={{ '--reveal-delay': `${180 + index * 55}ms` }}>
                <CheckCircle2 size={19} strokeWidth={1.7} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="quality__note" data-reveal style={{ '--reveal-delay': '520ms' }}>
            Every enquiry is discussed on its own requirements, so buyers can make informed decisions for their
            market.
          </p>
        </div>
      </div>
    </section>
  );
}
