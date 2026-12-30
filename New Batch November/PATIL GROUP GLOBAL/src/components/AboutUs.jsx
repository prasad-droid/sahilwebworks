import Reveal from "./Reveal.jsx";
import { IMG } from "../images.js";

export default function AboutUs() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="split">
          <Reveal className="split-media">
            <img
              src={IMG.about}
              alt="Business professionals shaking hands across a desk with a laptop"
              loading="lazy"
            />
          </Reveal>
          <div className="split-content">
            <Reveal>
              <span className="eyebrow">About Us</span>
              <h2>Building Global Connections Through Quality and Trust</h2>
              <p>
                PATIL GROUP GLOBAL is an India-based diversified business company engaged in
                export–import activities and professional services. We work across agricultural
                products, engineering products, handicrafts, yoga &amp; wellness and professional
                consulting — helping connect Indian products and services with buyers and partners
                who value quality, clarity and dependable communication.
              </p>
              <p>
                Every enquiry begins with a conversation: understanding what you need, coordinating
                on product and supplier details, and following up until the business discussion is
                clear. Straightforward communication is at the heart of how we work.
              </p>
              <ul className="check-list">
                <li><span className="tick" aria-hidden="true">✓</span> One point of contact across products and services</li>
                <li><span className="tick" aria-hidden="true">✓</span> Requirement-first approach — share, discuss, then proceed</li>
                <li><span className="tick" aria-hidden="true">✓</span> Rooted in India, open to enquiries from anywhere</li>
              </ul>
              <a href="#rfq" className="btn btn-green">Start a Conversation</a>
            </Reveal>
          </div>
        </div>

        <div className="about-points">
          <Reveal>
            <div className="about-point">
              <h3>Diversified Divisions</h3>
              <p>Products and services across agriculture, engineering, handicrafts, wellness and consulting.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="about-point">
              <h3>Quality &amp; Trust</h3>
              <p>Clear communication and honest coordination in every business discussion.</p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="about-point">
              <h3>Global Outlook</h3>
              <p>An India-based company welcoming trade and service enquiries from across the world.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
