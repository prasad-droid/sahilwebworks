import { Award, BadgeCheck, Factory, Layers, MessageCircle, Package, PenTool, ShieldCheck, ShoppingBag, Users } from 'lucide-react';
import { waLink } from '../data/site';

const REASONS = [
  {
    icon: Award,
    title: 'Quality Cotton',
    text: 'Naturally sourced cotton with consistent weight, colour and hand-feel across every batch.',
  },
  {
    icon: PenTool,
    title: 'Customisation Expertise',
    text: 'From size and colour changes to full buyer artwork and private-label production runs.',
  },
  {
    icon: Package,
    title: 'Bulk & Private Label',
    text: 'Reliable support for large-volume orders and dedicated brand collections.',
  },
  {
    icon: ShieldCheck,
    title: 'Consistent Quality',
    text: 'In-house quality checks and repeatable processes across production batches.',
  },
  {
    icon: Factory,
    title: 'Export Manufacturing Strength',
    text: 'Production capability combined with export documentation and logistics support.',
  },
  {
    icon: Users,
    title: 'Responsive Communication',
    text: 'Direct access to the team handling your enquiry, samples and production updates.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section section--offwhite" data-reveal>
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Why Choose Us</span>
          <h2>A Partner Built On Quality And Detail</h2>
          <p className="section-lead">
            Six reasons international buyers and brands keep coming back to us for their cotton bag
            requirements.
          </p>
        </div>
        <div className="why__grid">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <article key={reason.title} className="why-card" data-reveal>
                <span className="why-card__icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="why-card__title">{reason.title}</h3>
                <p className="why-card__text">{reason.text}</p>
              </article>
            );
          })}
        </div>
        <div className="why__cta" data-reveal>
          <a className="btn btn--primary" href={waLink()}>
            <MessageCircle aria-hidden="true" />
            <span>Talk To Our Team</span>
          </a>
        </div>
      </div>
    </section>
  );
}
