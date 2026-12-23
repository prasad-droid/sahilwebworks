import { Globe, Box, ShieldCheck, MessageCircle, Users, Handshake } from 'lucide-react';
import '../styles/whychoose.css';

const ICON_MAP = {
  sourcing: Globe,
  portfolio: Box,
  approach: ShieldCheck,
  communication: MessageCircle,
  custom: Users,
  relationships: Handshake,
};

const WhyChooseUs = () => {
  const whyChoosePoints = [
    { id: 1, title: 'Indian Product Sourcing', desc: 'Direct access to quality Indian manufacturers and producers.', icon: 'sourcing' },
    { id: 2, title: 'Diverse Product Portfolio', desc: 'Agricultural and non-agricultural exports under one trusted partner.', icon: 'portfolio' },
    { id: 3, title: 'Professional Business Approach', desc: 'Transparent processes, ethical practices, and reliable delivery.', icon: 'approach' },
    { id: 4, title: 'Transparent Communication', desc: 'Clear, timely updates at every stage of the trade process.', icon: 'communication' },
    { id: 5, title: 'Customized Sourcing Solutions', desc: 'Tailored sourcing to match your specific product and market needs.', icon: 'custom' },
    { id: 6, title: 'Long-Term Business Relationships', desc: 'Built on trust, consistency, and mutual growth.', icon: 'relationships' },
  ];

  return (
    <section id="whychoose" className="section section-white reveal">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Why Choose Us</span>
          <h2>Your Trusted Partner for Global Opportunities.</h2>
          <p>Ridhan EXIM combines Indian quality with professional global trade practices.</p>
        </div>

        <div className="why-grid">
          {whyChoosePoints.map((point) => {
            const Icon = ICON_MAP[point.icon];
            return (
              <div key={point.id} className="why-card">
                <div className="why-icon"><Icon size={24} /></div>
                <h3>{point.title}</h3>
                <p>{point.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
