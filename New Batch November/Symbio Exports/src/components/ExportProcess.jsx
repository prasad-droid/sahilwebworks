import "../styles/process.css";

const ExportProcess = () => {
  const steps = [
    {
      number: "01",
      title: "Buyer Inquiry",
      description: "International buyers share their product requirements.",
    },
    {
      number: "02",
      title: "Requirement Discussion",
      description:
        "Discuss product selection, quantity, packaging, and destination.",
    },
    {
      number: "03",
      title: "Quotation",
      description:
        "Share pricing and order-related details based on the buyer's requirements.",
    },
    {
      number: "04",
      title: "Order Confirmation",
      description: "Confirm agreed commercial terms and order details.",
    },
    {
      number: "05",
      title: "Export Coordination",
      description: "Coordinate the order and shipment-related process.",
    },
    {
      number: "06",
      title: "Delivery Coordination",
      description:
        "Provide communication and updates throughout the delivery process.",
    },
  ];

  return (
    <section className="export-process section" id="process">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Export Journey</span>
          <h2>A Simple and Professional Export Journey</h2>
        </div>
        <div className="process-timeline">
          {steps.map((step, idx) => (
            <div
              key={step.title}
              className="process-step reveal"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="step-marker">
                <span className="step-number">{step.number}</span>
              </div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExportProcess;
