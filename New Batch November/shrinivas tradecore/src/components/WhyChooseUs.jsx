import {
  BadgePercent,
  Globe2,
  Handshake,
  Network,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UsersRound,
} from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Quality-Focused Products',
    text: 'Sourcing decisions guided by buyer expectations and product requirements.',
  },
  {
    icon: BadgePercent,
    title: 'Competitive Pricing',
    text: 'Commercial discussions focused on value for international business partners.',
  },
  {
    icon: Network,
    title: 'Reliable Sourcing Network',
    text: 'Working with farmers, manufacturers, processors and trusted suppliers.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Customized Solutions',
    text: 'Product discussions shaped around the specific needs of each enquiry.',
  },
  {
    icon: UsersRound,
    title: 'Customer-Centric Approach',
    text: 'Clear communication and attention to every buyer requirement.',
  },
  {
    icon: Sparkles,
    title: 'Transparent Business Relationships',
    text: 'Honest, straightforward dealings built on clarity and trust.',
  },
  {
    icon: Globe2,
    title: 'Global Market Focus',
    text: 'An outlook centered on international buyers and market opportunities.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Business Partnerships',
    text: 'Focused on relationships that grow beyond a single transaction.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section section--forest why" aria-labelledby="why-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">Why Choose Us</p>
          <h2 id="why-title" className="section-title">
            Why Choose SRINIVAS TRADECORE?
          </h2>
          <p className="section-subtitle">
            We focus on delivering quality agricultural products through reliable sourcing, competitive pricing
            and customer-focused export solutions.
          </p>
        </div>

        <div className="why__grid">
          {reasons.map(({ icon: Icon, title, text }, index) => (
            <article
              className="why-card"
              key={title}
              data-reveal
              style={{ '--reveal-delay': `${Math.min(index, 6) * 60}ms` }}
            >
              <span className="why-card__icon" aria-hidden="true">
                <Icon size={26} strokeWidth={1.5} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
