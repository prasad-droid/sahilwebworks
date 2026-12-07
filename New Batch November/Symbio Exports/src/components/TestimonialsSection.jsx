import "../styles/contact.css";

const TestimonialsSection = () => {
  return (
    <section className="testimonials" style={{ backgroundColor: "#F8F7F0", padding: "100px 0" }} id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Testimonials</span>
          <h2>Building Trust Through Global Relationships</h2>
          <p>
            We value every relationship with our international buyers. Genuine
            testimonials will be displayed here as they become available.
          </p>
        </div>
        <div className="testimonial-empty" style={{ textAlign: "center", padding: "80px 20px" }}>
          <div style={{
            width: 80,
            height: 80,
            backgroundColor: "#EDE9DC",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px",
            color: "#4D8155",
            fontSize: 40,
          }}>
            🤝
          </div>
          <h3 style={{ fontSize: 22, marginBottom: 12, color: "#173D2C" }}>Testimonials Coming Soon</h3>
          <p style={{ color: "#252B27", maxWidth: 400, margin: "0 auto" }}>
            We are building trust through global relationships. Share your
            experience working with Symbio Exportss.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

