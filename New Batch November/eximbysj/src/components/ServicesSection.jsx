/* ========================================
   Services Section Component
   ======================================== */

import { Ship, Package, Users, Box, FileText, Truck, Handshake, Mail } from 'lucide-react';
import { services } from '../data/services';

const iconMap = {
  Ship: <Ship size={24} />,
  Package: <Package size={24} />,
  Users: <Users size={24} />,
  Box: <Box size={24} />,
  FileText: <FileText size={24} />,
  Truck: <Truck size={24} />,
  Handshake: <Handshake size={24} />,
  Mail: <Mail size={24} />,
};

const ServicesSection = () => {
  return (
    <section id="services" className="services section-padding" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="services-heading">Complete Sourcing &amp; Export Solutions</h2>
          <p>Professional end-to-end services for international trade and product sourcing.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || <Package size={24} />;
            return (
              <article key={service.id} className="service-card">
                <div className="service-icon">{Icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;