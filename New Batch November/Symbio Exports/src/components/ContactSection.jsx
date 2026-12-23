import InquiryForm from "./InquiryForm";
import WhatsAppIcon from "./WhatsAppIcon";
import { Phone, Mail, MapPin } from "lucide-react";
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
                <WhatsAppIcon size={20} />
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
                <WhatsAppIcon size={20} />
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

