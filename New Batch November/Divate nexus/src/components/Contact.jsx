import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { IconPin, IconPhone, IconMail, IconWhatsApp, IconArrow } from "./Icons.jsx";
import { EMAIL, LOCATION, PHONE_DISPLAY, PHONE_TEL, WA_LINK, WA_NUMBER } from "../data/site.js";

const INITIAL = {
  name: "",
  company: "",
  country: "",
  email: "",
  phone: "",
  product: "Indian Jaggery Powder",
  quantity: "",
  packaging: "To be discussed",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
    setSent(false);
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Please enter your full name.";
    if (!form.country.trim()) er.country = "Please enter your country.";
    if (!form.email.trim()) er.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      er.email = "Please enter a valid email address.";
    if (!form.phone.trim()) er.phone = "Please enter your contact number / WhatsApp number.";
    else if (form.phone.replace(/\D/g, "").length < 7)
      er.phone = "Please enter a valid contact number.";
    return er;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    if (Object.keys(er).length) {
      setErrors(er);
      document.querySelector(".form-error-summary")?.focus?.();
      return;
    }
    const lines = [
      "Hello DIVATE NEXUS, I would like to submit an export enquiry.",
      "",
      `Name: ${form.name.trim()}`,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      `Country: ${form.country.trim()}`,
      `Email: ${form.email.trim()}`,
      `Contact / WhatsApp: ${form.phone.trim()}`,
      `Product Interested In: ${form.product}`,
      form.quantity.trim() ? `Required Quantity: ${form.quantity.trim()}` : null,
      `Packaging Requirements: ${form.packaging}`,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ].filter(Boolean);
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const fieldError = (key) =>
    errors[key] ? (
      <span className="field-error" role="alert">
        {errors[key]}
      </span>
    ) : null;

  return (
    <section id="contact" className="section contact" aria-label="Contact Us">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <Reveal>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-line" aria-hidden="true" /> Contact Us
                <span className="eyebrow-mr" lang="mr">संपर्क करा</span>
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="section-title section-title--light">Let&rsquo;s Connect Globally!</h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="contact-lead">
                Whether you are an importer, wholesaler, distributor, food manufacturer or bulk
                buyer, we look forward to exploring business opportunities with you.
              </p>
              <p className="contact-lead">
                Connect with DIVATE NEXUS to discuss your Indian Jaggery Powder sourcing and export
                requirements.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <ul className="contact-list">
                <li>
                  <span className="contact-list-icon">
                    <IconPin size={20} />
                  </span>
                  <span>
                    <small>Location</small>
                    <strong>Pune, Maharashtra, India</strong>
                  </span>
                </li>
                <li>
                  <a href={PHONE_TEL} className="contact-list-link">
                    <span className="contact-list-icon">
                      <IconPhone size={20} />
                    </span>
                    <span>
                      <small>WhatsApp / Phone</small>
                      <strong>{PHONE_DISPLAY}</strong>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="contact-list-link">
                    <span className="contact-list-icon">
                      <IconMail size={20} />
                    </span>
                    <span>
                      <small>Email</small>
                      <strong>{EMAIL}</strong>
                    </span>
                  </a>
                </li>
              </ul>
            </Reveal>
            <Reveal delay={320}>
              <a className="btn btn-whatsapp" href={WA_LINK} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp size={19} /> Chat on WhatsApp
              </a>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <form className="enquiry-form" onSubmit={onSubmit} noValidate aria-label="Export enquiry form">
              <h3 className="form-title">Submit an Export Enquiry</h3>
              <p className="form-subtitle">
                Tell us your requirement — submitting opens WhatsApp with your details pre-filled,
                ready to send to {PHONE_DISPLAY}.
              </p>

              {Object.keys(errors).length > 0 && (
                <p className="form-error-summary" tabIndex="-1" role="alert">
                  Please complete the highlighted fields and try again.
                </p>
              )}

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="f-name">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="f-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={set("name")}
                    aria-invalid={Boolean(errors.name)}
                    required
                  />
                  {fieldError("name")}
                </div>
                <div className="form-field">
                  <label htmlFor="f-company">Company Name</label>
                  <input
                    id="f-company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company / business name"
                    value={form.company}
                    onChange={set("company")}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="f-country">
                    Country <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="f-country"
                    type="text"
                    autoComplete="country-name"
                    placeholder="Your country"
                    value={form.country}
                    onChange={set("country")}
                    aria-invalid={Boolean(errors.country)}
                    required
                  />
                  {fieldError("country")}
                </div>
                <div className="form-field">
                  <label htmlFor="f-email">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="f-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={set("email")}
                    aria-invalid={Boolean(errors.email)}
                    required
                  />
                  {fieldError("email")}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="f-phone">
                    Contact Number / WhatsApp <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="f-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+___ ___ ___ ___"
                    value={form.phone}
                    onChange={set("phone")}
                    aria-invalid={Boolean(errors.phone)}
                    required
                  />
                  {fieldError("phone")}
                </div>
                <div className="form-field">
                  <label htmlFor="f-quantity">Required Quantity</label>
                  <input
                    id="f-quantity"
                    type="text"
                    placeholder="e.g. quantity you are looking for"
                    value={form.quantity}
                    onChange={set("quantity")}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="f-product">Product Interested In</label>
                  <select id="f-product" value={form.product} onChange={set("product")}>
                    <option>Indian Jaggery Powder</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="f-packaging">Packaging Requirements</label>
                  <select id="f-packaging" value={form.packaging} onChange={set("packaging")}>
                    <option>To be discussed</option>
                    <option>Flexible — buyer specified</option>
                    <option>Bulk packaging</option>
                    <option>Export packaging</option>
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="f-message">Message / Additional Requirements</label>
                <textarea
                  id="f-message"
                  rows="4"
                  placeholder="Tell us about your requirement, target market, preferred packaging, timelines…"
                  value={form.message}
                  onChange={set("message")}
                />
              </div>

              <button className="btn btn-gold btn-block" type="submit">
                Submit Export Enquiry <IconArrow size={18} />
              </button>
              {sent && (
                <p className="form-success" role="status">
                  Opening WhatsApp with your enquiry details — just press send there to complete
                  your enquiry. Prefer email? Write to{" "}
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              )}
              <p className="form-fineprint">
                Your details are sent only when you press send in WhatsApp. No data is stored on
                this website.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
