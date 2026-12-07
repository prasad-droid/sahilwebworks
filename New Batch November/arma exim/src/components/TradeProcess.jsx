import { ClipboardList, PackageSearch, MessagesSquare, Handshake, Network } from 'lucide-react';
import '../styles/trade-process.css';

const STEPS = [
  {
    icon: ClipboardList,
    title: 'Understand Requirements',
    text: 'Understand buyer needs, product categories, and specifications.',
  },
  {
    icon: PackageSearch,
    title: 'Product Selection',
    text: 'Identify the relevant product category and requirements.',
  },
  {
    icon: MessagesSquare,
    title: 'Inquiry & Coordination',
    text: 'Coordinate communication and product-related discussions.',
  },
  {
    icon: Handshake,
    title: 'Order Discussion',
    text: 'Discuss order requirements, quantities, and commercial details.',
  },
  {
    icon: Network,
    title: 'Build Business Connections',
    text: 'Focus on establishing long-term international business relationships.',
  },
];

export default function TradeProcess() {
  return (
    <section id="approach" className="section section--light approach" aria-labelledby="approach-title">
      <div className="container">
        <header className="section-header" data-reveal>
          <span className="eyebrow">Our Approach</span>
          <h2 id="approach-title" className="section-title">
            A Simple Approach to Global Trade
          </h2>
          <p className="section-subtitle">
            A clear, five-step process that keeps every buyer conversation straightforward.
          </p>
        </header>

        <ol className="approach__track">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className="approach__step"
              data-reveal
              style={{ '--reveal-delay': `${index * 110}ms` }}
            >
              <div className="approach__marker">
                <span className="approach__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="approach__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.7} />
                </span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
