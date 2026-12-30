import { useEffect, useState } from "react";
import Reveal from "./Reveal.jsx";

const DIVISION_OPTIONS = [
  "Agricultural Products",
  "Engineering Products",
  "Handicrafts",
  "Yoga & Wellness",
  "Professional Consulting",
  "Export & Import Services",
  "Other"
];

const EMAIL = "rajupatilofficial17@gmail.com";
const INITIAL = {
  fullName: "",
  companyName: "",
  country: "",
  email: "",
  phone: "",
  division: "",
  product: "",
  quantity: "",
  message: ""
};

export default function RFQForm() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const applyPreselect = () => {
      try {
        const saved = localStorage.getItem("pgg-division");
        if (saved && DIVISION_OPTIONS.includes(saved)) {
          setForm((f) => (f.division === saved ? f : { ...f, division: saved }));
        }
      } catch (e) { /* ignore */ }
    };
    applyPreselect();
    window.addEventListener("pgg-division", applyPreselect);
    window.addEventListener("hashchange", applyPreselect);
    return () => {
      window.removeEventListener("pgg-division", applyPreselect);
      window.removeEventListener("hashchange", applyPreselect);
    };
  }, []);

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    if (errors[key]) setErrors({ ...errors, [key]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = "Please enter your full name.";
    if (!form.country.trim()) errs.country = "Please enter your country.";
    if (!form.email.trim()) errs.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      errs.email = "Please enter a valid email address.";
    const digits = form.phone.replace(/\D/g, "");
    if (!form.phone.trim()) errs.phone = "Please enter your contact number / WhatsApp.";
    else if (digits.length < 10 || digits.length > 15)
      errs.phone = "Please enter a valid contact number (10–15 digits).";
    if (!form.division) errs.division = "Please select a business division.";
    if (!form.product.trim()) errs.product = "Please tell us the product or service you require.";
    return errs;
  };

  const buildBody = () =>
    [
      `Full Name: ${form.fullName}`,
      `Company Name: ${form.companyName || "-"}`,
      `Country: ${form.country}`,
      `Email Address: ${form.email}`,
      `Contact Number / WhatsApp: ${form.phone}`,
      `Business Division: ${form.division}`,
      `Product or Service Required: ${form.product}`,
      `Quantity / Requirement Details: ${form.quantity || "-"}`,
      `Additional Message: ${form.message || "-"}`
    ].join("\n");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError("");
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setSubmitError("Please fix the highlighted fields and try again.");
      document.querySelector(".field.error input, .field.error select, .field.error textarea")?.focus();
      return;
    }
    const subject = encodeURIComponent(
      `RFQ Enquiry — ${form.division} — ${form.fullName}`
    );
    const body = encodeURIComponent(buildBody());
    setSubmitted(true);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const whatsappText = encodeURIComponent(
    `Hello PATIL GROUP GLOBAL, I would like to enquire about ${form.product || "your products/services"} (${form.division || "general enquiry"}). ${form.quantity ? `Requirement: ${form.quantity}.` : ""} — ${form.fullName}, ${form.companyName || ""} ${form.country}`.trim()
  );

  const fieldClass = (key) => `field ${errors[key] ? "error" : ""}`;

  return (
    <section className="section alt" id="rfq">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">Request a Quotation</span>
          <h2>Tell Us What You Need</h2>
          <p>
            Share your requirement below and we will coordinate the product or service discussion
            and follow up with you. Prefer to chat? WhatsApp us at{" "}
            <a href="https://wa.me/919370525079" target="_blank" rel="noreferrer" style={{ color: "var(--green)", fontWeight: 600 }}>
              +91 9370525079
            </a>
            .
          </p>
        </Reveal>

        <Reveal>
          <div className="rfq-wrap">
            {submitted && (
              <div className="alert alert-success" role="status">
                <span aria-hidden="true">✅</span>
                <span>
                  <strong>Thank you — your enquiry is ready to send.</strong> Your email app should
                  have opened with your requirement addressed to {EMAIL}. If it did not open, please
                  email the same details to us, or{" "}
                  <a href={`https://wa.me/919370525079?text=${whatsappText}`} target="_blank" rel="noreferrer" style={{ fontWeight: 700, textDecoration: "underline" }}>
                    send it via WhatsApp
                  </a>
                  .
                </span>
              </div>
            )}
            {submitError && (
              <div className="alert alert-error" role="alert">
                <span aria-hidden="true">⚠️</span>
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className={fieldClass("fullName")}>
                  <label htmlFor="rfq-fullName">Full Name <span className="req">*</span></label>
                  <input id="rfq-fullName" type="text" placeholder="Your full name" value={form.fullName} onChange={set("fullName")} autoComplete="name" />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>

                <div className="field">
                  <label htmlFor="rfq-companyName">Company Name</label>
                  <input id="rfq-companyName" type="text" placeholder="Your company (if any)" value={form.companyName} onChange={set("companyName")} autoComplete="organization" />
                </div>

                <div className={fieldClass("country")}>
                  <label htmlFor="rfq-country">Country <span className="req">*</span></label>
                  <input id="rfq-country" type="text" placeholder="Country you are enquiring from" value={form.country} onChange={set("country")} autoComplete="country-name" />
                  {errors.country && <span className="field-error">{errors.country}</span>}
                </div>

                <div className={fieldClass("email")}>
                  <label htmlFor="rfq-email">Email Address <span className="req">*</span></label>
                  <input id="rfq-email" type="email" placeholder="you@company.com" value={form.email} onChange={set("email")} autoComplete="email" />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className={fieldClass("phone")}>
                  <label htmlFor="rfq-phone">Contact Number / WhatsApp <span className="req">*</span></label>
                  <input id="rfq-phone" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={set("phone")} autoComplete="tel" />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                <div className={fieldClass("division")}>
                  <label htmlFor="rfq-division">Business Division <span className="req">*</span></label>
                  <select id="rfq-division" value={form.division} onChange={set("division")}>
                    <option value="">Select a division…</option>
                    {DIVISION_OPTIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                  {errors.division && <span className="field-error">{errors.division}</span>}
                </div>

                <div className={`${fieldClass("product")} full`}>
                  <label htmlFor="rfq-product">Product or Service Required <span className="req">*</span></label>
                  <input id="rfq-product" type="text" placeholder="e.g. Basmati rice, industrial machinery, handmade décor…" value={form.product} onChange={set("product")} />
                  {errors.product && <span className="field-error">{errors.product}</span>}
                </div>

                <div className="field full">
                  <label htmlFor="rfq-quantity">Quantity / Requirement Details</label>
                  <input id="rfq-quantity" type="text" placeholder="Quantity, specifications or any detail that matters to you" value={form.quantity} onChange={set("quantity")} />
                </div>

                <div className="field full">
                  <label htmlFor="rfq-message">Additional Message</label>
                  <textarea id="rfq-message" placeholder="Anything else we should know about your requirement?" value={form.message} onChange={set("message")} />
                </div>
              </div>

              <div className="submit-row">
                <button type="submit" className="btn btn-green">Submit Enquiry →</button>
                <p className="form-note">
                  Submitting opens your email app with this requirement addressed to {EMAIL}.<br />
                  Or reach us directly on WhatsApp at +91 9370525079.
                </p>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
