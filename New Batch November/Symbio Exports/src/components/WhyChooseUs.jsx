import { ShieldCheck, Globe, Leaf, Users, MessageCircle, Handshake } from "lucide-react";
import "../styles/services.css";

const WhyChooseUs = () => {
  const highlights = [
    {
      number: "01",
      title: "Quality-Focused Approach",
      icon: ShieldCheck,
      text: "We prioritize product quality and buyer requirements.",
    },
    {
      number: "02",
      title: "International Market Focus",
      icon: Globe,
      text: "A business vision focused on serving buyers across multiple countries.",
    },
    {
      number: "03",
      title: "Product Specialization",
      icon: Leaf,
      text: "Focused product portfolio covering dehydrated onion and garlic.",
    },
    {
      number: "04",
      title: "Buyer-Centric Communication",
      icon: MessageCircle,
      text: "Professional communication and attention to buyer requirements.",
    },
    {
      number: "05",
      title: "Bulk Inquiry Support",
      icon: Users,
      text: "A dedicated inquiry process for international wholesalers and importers.",
    },
    {
      number: "06",
      title: "Long-Term Partnerships",
      icon: Handshake,
      text: "Building lasting business relationships through trust and transparency.",
    },
  ];

  return (
    <section className="why-choose-us" style={{ backgroundColor: "#F8F7F0", padding: "100px 0" }} id="why-us">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Why Us</span>
          <h2>Why Partner With Symbio Exportss?</h2>
        </div>
        <div className="services-grid">
          {highlights.map((item, idx) => (
            <div
              key={item.title}
              className={`service-card reveal delay-${idx % 3 + 1}`}
            >
              <div className="service-number">{item.number}</div>
              <div className="service-icon">
                <item.icon size={24} strokeWidth={2} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

