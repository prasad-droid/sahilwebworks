import InquiryForm from "./InquiryForm";
import { Send } from "lucide-react";
import "../styles/contact.css";

const ContactSection = () => {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info reveal">
            <div className="section-header" style={{ textAlign: "left", marginBottom: 0 }}>
              <span className="kicker">Get in Touch</span>
              <h2>Let's Start Your Global Trade Journey</h2>
              <p>
                Looking for quality dehydrated onion and garlic products?
                Contact us with your bulk requirements.
              </p>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon">
                <Phone size={20} strokeWidth={2} />
              </div>
              <div className="contact-info-detail">
                <h3>Phone</h3>
                <p>+91 9076397946</p>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon" style={{ backgroundColor: "#25D366" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 6c0-1.1-.5-2-1.5-2.7C19.6 2.6 18.3 2 17 2c-1.1 0-2 .5-2.7 1.5l-7 7c-1 1-1.5 2.2-1.5 3.5 0 .4.1.8.2 1.2v7c0 .4.1.8.2 1.2C2.6 23 3.5 24 4.5 24c1 0 2-.1 2.8-.2l7-7c.4-.5.7-1.1.8-1.7h7c.4 0 .8-.1 1.2-.2.8-.8 1.3-2 1.5-3.1.1-1.2-.2-2.5-.7-3.6M2 19c0-.1.1-.3.1-.4l7-7c.2-.2.5-.3.8-.3s.6 0 .8.3l3.5 3.5c.2.2.3.5.3.8s0 .6-.3.8l-7 7c-.1.1-.2.1-.4.1-.2 0-.4-.1-.5-.2-.1-.1-.2-.4-.2-.5v-7c0-.2 0-.5.1-.7z"/>
                </svg>
              </div>
              <div className="contact-info-detail">
                <h3>WhatsApp</h3>
                <p>+91 9076397946</p>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon">
                <Mail size={20} strokeWidth={2} />
              </div>
              <div className="contact-info-detail">
                <h3>Email</h3>
                <p>symbioexportss@gmail.com</p>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon">
                <MapPin size={20} strokeWidth={2} />
              </div>
              <div className="contact-info-detail">
                <h3>Office Location</h3>
                <p>Sangmeshwer, Konkan, India.</p>
              </div>
            </div>
            <div style={{ marginTop: 24 }}>
              <a
                href="https://wa.me/919076397946?text=Hello%20Symbio%20Exportss%2C%20I%20am%20interested%20in%20your%20dehydrated%20onion%20and%20garlic%20products.%20Please%20share%20your%20product%20details%20and%20export%20quotation."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-full"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: 8 }}>
                  <path d="M22 6c0-1.1-.5-2-1.5-2.7C19.6 2.6 18.3 2 17 2c-1.1 0-2 .5-2.7 1.5l-7 7c-1 1-1.5 2.2-1.5 3.5 0 .4.1.8.2 1.2v7c0 .4.1.8.2 1.2C2.6 23 3.5 24 4.5 24c1 0 2-.1 2.8-.2l7-7c.4-.5.7-1.1.8-1.7h7c.4 0 .8-.1 1.2-.2.8-.8 1.3-2 1.5-3.1.1-1.2-.2-2.5-.7-3.6M2 19c0-.1.1-.3.1-.4l7-7c.2-.2.5-.3.8-.3s.6 0 .8.3l3.5 3.5c.2.2.3.5.3.8s0 .6-.3.8l-7 7c-.1.1-.2.1-.4.1-.2 0-.4-.1-.5-.2-.1-.1-.2-.4-.2-.5v-7c0-.2 0-.5.1-.7z"/>
                </svg>
                Contact Us on WhatsApp
              </a>
            </div>
          </div>
          <div className="reveal delay-1">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

