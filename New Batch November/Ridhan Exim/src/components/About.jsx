import { COMPANY } from '../data/site';
import { founders } from '../data/products';
import '../styles/about.css';

const About = () => {
  return (
    <section id="about" className="section section-white reveal">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="eyebrow">About Us</span>
            <h2>Building Global Connections Through Trust.</h2>
            <div className="about-story">
              <p>
                After spending over a decade in the IT industry and earning an MBA in Computer Management,
                I embarked on a new entrepreneurial journey driven by a vision to connect India with global
                opportunities.
              </p>
              <p>
                Today, I am the Founder & Director of Ridhan EXIM Pvt. Ltd., an international trade company
                committed to building trusted business relationships across borders through quality products,
                professional services, and ethical business practices.
              </p>
              <p>
                At Ridhan EXIM, our mission is simple: <strong>Connect • Trade • Deliver • Grow</strong>. We believe
                international business is built on trust, long-term partnerships, and creating value for
                everyone involved.
              </p>
            </div>

            <div className="about-mission">
              <span className="about-mission-label">Our Mission</span>
              <span className="about-mission-values">Connect • Trade • Deliver • Grow</span>
            </div>

            <div className="about-features">
              <div className="feature-item">
                <span className="feature-title">Our Mission</span>
                <p>To connect reliable Indian manufacturers, suppliers, and service providers with international markets through quality, transparency, and professional business relationships.</p>
              </div>
              <div className="feature-item">
                <span className="feature-title">Our Vision</span>
                <p>To establish Ridhan EXIM as a trusted global business partner, creating meaningful opportunities between India and international markets.</p>
              </div>
            </div>

            <div className="values">
              <div className="values-grid">
                {['Quality', 'Transparency', 'Integrity', 'Partnerships'].map((value, i) => (
                  <div key={value} className="value-card reveal">
                    <div className="value-badge">{i + 1}</div>
                    <h3>{value}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="about-image">
            <div className="about-avatar">
              <div className="avatar-letter">RB</div>
              <div className="avatar-subtitle">Ridhan EXIM</div>
            </div>
          </div>
        </div>

        <div className="founders-grid">
          {founders.map((founder) => (
            <div key={founder.name} className="founder-card reveal">
              <div className="founder-avatar">{founder.initials}</div>
              <div className="founder-info">
                <h3>{founder.name}</h3>
                <div className="founder-role">{founder.role}</div>
                <p className="founder-bio">{founder.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
