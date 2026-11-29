import { ClipboardList, FileText, Handshake, PackageSearch, SearchCheck } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    title: 'Understand Buyer Requirements',
    text: 'We begin by understanding the product, market and requirement details shared by the buyer.',
  },
  {
    icon: SearchCheck,
    title: 'Identify Suitable Products and Suppliers',
    text: 'Relevant products and potential sourcing partners are identified for the enquiry.',
  },
  {
    icon: FileText,
    title: 'Share Product Details and Quotations',
    text: 'Product information and commercial quotations are discussed with the buyer.',
  },
  {
    icon: PackageSearch,
    title: 'Coordinate Sourcing and Order Requirements',
    text: 'Sourcing and order requirements are coordinated with the involved suppliers and partners.',
  },
  {
    icon: Handshake,
    title: 'Build Long-Term Business Partnerships',
    text: 'Our aim is to turn a successful enquiry into a lasting business relationship.',
  },
];

export default function TradeProcess() {
  return (
    <section id="process" className="section section--cream process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">Our Trade Process</p>
          <h2 id="process-title" className="section-title">
            From Indian Farms to Global Opportunities.
          </h2>
        </div>

        <ol className="process__timeline">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li className="process__step" key={title} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
              <div className="process__marker">
                <span className="process__number">0{index + 1}</span>
                <span className="process__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.6} />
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
