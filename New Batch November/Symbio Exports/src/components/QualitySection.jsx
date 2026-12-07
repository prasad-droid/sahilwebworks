import { qualityPillars } from "../data/countries";
import { Leaf, ShieldCheck, Package, CheckCircle } from "lucide-react";
import "../styles/services.css";

const QualitySection = () => {
  const pillarIcons = [Leaf, ShieldCheck, Package, CheckCircle];

  return (
    <section className="quality" style={{ backgroundColor: "#F8F7F0", padding: "100px 0" }} id="quality">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Quality Commitment</span>
          <h2>Quality Matters in Every Product We Export</h2>
          <p>
            At Symbio Exportss, our focus is on understanding buyer
            expectations and maintaining attention to product quality
            throughout the export process.
          </p>
        </div>
        <div className="services-grid">
          {qualityPillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <div
                key={pillar.title}
                className={`service-card reveal delay-${idx % 3 + 1}`}
              >
                <div className="service-icon">
                  <Icon size={28} strokeWidth={2} />
                </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QualitySection;

