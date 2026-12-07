import { Leaf, ShieldCheck, HandTruck, Handshake, Clock } from "lucide-react";
import "../styles/about.css";

const AboutSection = () => {
  const aboutImage = "/images/about-food-processing.jpg";

  const approachItems = [
    {
      icon: Leaf,
      title: "Quality-focused product sourcing",
      text: "We source premium dehydrated onion and garlic products with attention to quality and consistency.",
    },
    {
      icon: ShieldCheck,
      title: "Understanding international buyer requirements",
      text: "We study the specific needs of importers, wholesalers, and food manufacturers across global markets.",
    },
    {
      icon: HandTruck,
      title: "Professional export coordination",
      text: "Our team handles communication, order processing, and shipment-related requirements with care.",
    },
    {
      icon: Handshake,
      title: "Building long-term business relationships",
      text: "Trust and transparency form the foundation of every partnership we build.",
    },
    {
      icon: Clock,
      title: "Timely communication and delivery",
      text: "We prioritize responsive communication and dependable delivery coordination for every order.",
    },
  ];

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrapper">
            <img
              className="about-image reveal"
              src={aboutImage}
              alt="Dehydrated food processing facility"
              loading="lazy"
              decoding="async"
            />
            <div className="about-image-deco" />
          </div>
          <div className="about-content reveal delay-2">
            <div className="section-header">
              <span className="kicker">About Us</span>
              <h2>Connecting Quality Indian Products with Global Markets.</h2>
              <p>
                Symbio Exportss is an export-focused business committed to
                providing quality dehydrated food products to international
                customers.
              </p>
            </div>
            <p>
              Our focus is on dehydrated onion flakes, dehydrated onion powder,
              dehydrated garlic flakes, and dehydrated garlic powder.
            </p>
            <p>
              We aim to build strong international buyer relationships through
              quality-focused sourcing, professional communication, and
              dependable export coordination.
            </p>
            <p>
              With a vision to expand into international markets, Symbio
              Exportss strives to become a trusted business partner for
              importers, wholesalers, distributors, and food-processing
              companies worldwide.
            </p>
            <div className="about-approach">
              <h3>Our Approach</h3>
              <ul>
                {approachItems.map((item, idx) => (
                  <li key={idx}>
                    <item.icon size={18} strokeWidth={2} />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

