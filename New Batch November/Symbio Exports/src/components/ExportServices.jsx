import { Zap, Package, Users, Ship } from "lucide-react";
import "../styles/services.css";

const ExportServices = () => {
  const services = [
    {
      number: "01",
      title: "Product Sourcing",
      icon: Zap,
      description:
        "Focus on sourcing dehydrated onion and garlic products based on buyer requirements.",
    },
    {
      number: "02",
      title: "Bulk Export Supply",
      icon: Package,
      description:
        "Support international buyers looking for commercial and bulk product quantities.",
    },
    {
      number: "03",
      title: "Buyer Requirement Coordination",
      icon: Users,
      description:
        "Understand product preferences, quantity requirements, packaging expectations, and destination market needs.",
    },
    {
      number: "04",
      title: "Export Coordination",
      icon: Ship,
      description:
        "Coordinate communication, order processing, documentation, and shipment-related requirements.",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Our Services</span>
          <h2>Your Partner in Global Food Trade</h2>
          <p>
            Supporting international buyers through professional export
            coordination.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className={`service-card reveal delay-${idx % 3 + 1}`}
            >
              <div className="service-number">{service.number}</div>
              <div className="service-icon">
                <service.icon size={24} strokeWidth={2} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExportServices;

