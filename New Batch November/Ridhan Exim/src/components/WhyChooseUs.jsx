import { useState, useEffect } from 'react';
import { whyChoosePoints } from '../data/products';
import { Globe, ShieldCheck, Users, Handshake, Box, MessageCircle } from 'lucide-react';
import '../styles/whychoose.css';

const IconMap = {
  sourcing: Globe,
  portfolio: Box,
  approach: ShieldCheck,
  communication: MessageCircle,
  custom: Users,
  relationships: Handshake,
};

const WhyChooseUs = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <section id="why-choose-us" className={`why-choose section section-alt reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Why Choose Ridhan EXIM?</span>
          <h2>Your Trusted Partner for Global Opportunities.</h2>
        </div>
        <div className="why-grid">
          {whyChoosePoints.map((point, i) => {
            const Icon = IconMap[point.id] || Box;
            return (
              <div key={point.id} className="why-card reveal" style={{ animationDelay: `${0.12 + i * 0.08}s` }}>
                <div className="why-icon"><Icon size={26} /></div>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;


