import { ClipboardCheck, Factory, Globe, Package, Ship, Truck } from 'lucide-react';
import { waLink } from '../data/site';

const STEPS = [
  {
    icon: Package,
    title: 'Inquiry & Requirements',
    text: 'Buyer shares product interest, quantity, target market and customisation needs.',
  },
  {
    icon: Factory,
    title: 'Design & Quotation',
    text: 'Initial design, samples and quotation prepared around your specifications.',
  },
  {
    icon: Package,
    title: 'Sampling & Approval',
    text: 'Sample review and feedback loop before full production begins.',
  },
  {
    icon: ClipboardCheck,
    title: 'Production & Quality Check',
    text: 'Manufacturing with quality inspection before packing and dispatch.',
  },
  {
    icon: Ship,
    title: 'Shipping & Documentation',
    text: 'Packing, export documentation and freight coordination to destination port.',
  },
];

export default function ExportProcess() {
  return (
    <section className="section section--white">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Export Process</span>
          <h2>Five Steps To Your Cotton Bags</h2>
          <p className="section-lead">
            A straightforward export workflow from first enquiry to delivered shipment.
          </p>
        </div>
        <ol className="process__timeline">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="process-step" data-reveal={`right`}>
                <span className="process-step__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="process-step__icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__text">{step.text}</p>
              </li>
            );
          })}
        </ol>
        <div className="process__cta" data-reveal>
          <a className="btn btn--outline" href={waLink()} target="_blank" rel="noopener noreferrer">
            <Truck aria-hidden="true" />
            <span>Start With An Enquiry</span>
          </a>
        </div>
      </div>
    </section>
  );
}
