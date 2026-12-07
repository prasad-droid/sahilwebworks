import { Layers, Globe2, MessagesSquare, PackageSearch, Handshake, Sunrise } from 'lucide-react';
import '../styles/why-choose-us.css';

const FEATURES = [
  {
    icon: Layers,
    title: 'Diverse Product Portfolio',
    text: 'Multiple product categories for different international market requirements.',
  },
  {
    icon: Globe2,
    title: 'International Market Focus',
    text: 'A business approach centered on connecting products with global buyers.',
  },
  {
    icon: MessagesSquare,
    title: 'Customer-Focused Communication',
    text: 'Clear communication to understand buyer requirements.',
  },
  {
    icon: PackageSearch,
    title: 'Multiple Product Categories',
    text: 'Agricultural, textile, packaging, healthcare supply, and food products.',
  },
  {
    icon: Handshake,
    title: 'Business Opportunities',
    text: 'Focus on building connections between buyers and suppliers.',
  },
  {
    icon: Sunrise,
    title: 'Future-Focused Vision',
    text: 'Working towards a better tomorrow through global trade.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section why" aria-labelledby="why-title">
      <div className="container">
        <header className="section-header" data-reveal>
          <span className="eyebrow">Why ARMA EXIM</span>
          <h2 id="why-title" className="section-title">
            Why Connect With ARMA EXIM?
          </h2>
          <p className="section-subtitle">
            A trading partner focused on product variety, clear communication, and buyer
            relationships.
          </p>
        </header>

        <ul className="why__grid">
          {FEATURES.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className="why__card"
              data-reveal
              style={{ '--reveal-delay': `${index * 80}ms` }}
            >
              <span className="why__icon" aria-hidden="true">
                <Icon size={26} strokeWidth={1.7} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
