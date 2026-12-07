import { ClipboardCheck, Factory, Globe, Layers, Package, PenTool, Ship, ShoppingBag, Truck, Warehouse } from 'lucide-react';

const SERVICES = [
  {
    icon: ShoppingBag,
    title: 'B2B Sourcing',
    text: 'Carefully selected cotton bag collections matched to your target market and customer base.',
  },
  {
    icon: Factory,
    title: 'Private Label Manufacturing',
    text: 'Buyer-designed or house-designed collections produced under your brand for retail and wholesale.',
  },
  {
    icon: Package,
    title: 'Custom Packaging',
    text: 'Packaging design and protection solutions aligned with your branding and shipping needs.',
  },
  {
    icon: PenTool,
    title: 'Branding & Label Artwork',
    text: 'Artwork adaptation, logo placement and multi-colour printing on natural cotton surfaces.',
  },
  {
    icon: ClipboardCheck,
    title: 'Compliance Support',
    text: 'Documentation support for international shipments, labelling and buyer requirements.',
  },
  {
    icon: Factory,
    title: 'Quality Inspection',
    text: 'Production oversight with quality checks before batches move to packing and dispatch.',
  },
  {
    icon: Truck,
    title: 'Export Logistics',
    text: 'Freight coordination and shipment handling for international delivery destinations.',
  },
  {
    icon: Warehouse,
    title: 'Warehousing & Distribution',
    text: 'Consolidation and distribution support for recurring bulk buyer programmes.',
  },
  {
    icon: Globe,
    title: 'Market & Compliance Guidance',
    text: 'Support for buyers entering or expanding in new markets with cotton bag products.',
  },
  {
    icon: Layers,
    title: 'Design Collaboration',
    text: 'Collaborative design support for campaigns, gifting sets and seasonal collections.',
  },
];

export default function ExportServices() {
  return (
    <section id="services" className="section section--beige">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Export Services</span>
          <h2>Complete Solutions For Global Buyers</h2>
          <p className="section-lead">
            From sourcing and custom manufacturing to packaging, quality control and international
            shipping — the services we layer around our cotton bag production.
          </p>
        </div>
        <div className="services__grid">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="service-card" data-reveal>
                <span className="service-card__icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__text">{service.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
