import "../styles/contact.css";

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
    <section className="export-process" style={{ backgroundColor: "#FFFFFF", padding: "100px 0" }} id="process">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Export Journey</span>
          <h2>A Simple and Professional Export Journey</h2>
        </div>
        <div className="process-timeline" style={{ position: "relative", maxWidth: 900, margin: "60px auto 0" }}>
          {steps.map((step, idx) => {
            const isLast = idx === steps.length - 1;
            return (
              <div
                key={step.title}
                className="process-step reveal"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  marginBottom: 48,
                  animationDelay: `${idx * 0.15}s`,
                }}
              >
                <div
                  className="step-number"
                  style={{
                    width: 56,
                    height: 56,
                    backgroundColor: "#173D2C",
                    color: "#FFFFFF",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    fontWeight: 800,
                    flexShrink: 0,
                    marginRight: 24,
                  }}
                >
                  {step.number}
                </div>
                {!isLast && (
                  <div
                    className="step-line"
                    style={{
                      width: 2,
                      height: "100%",
                      backgroundColor: "#EDE9DC",
                      marginRight: 24,
                      marginTop: 20,
                    }}
                  />
                )}
                <div className="step-content">
                  <h3 style={{ fontSize: 18, marginBottom: 6, color: "#173D2C" }}>{step.title}</h3>
                  <p style={{ color: "#252B27", fontSize: 15 }}>{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExportProcess;

