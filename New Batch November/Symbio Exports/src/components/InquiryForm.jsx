import { useState, useEffect } from "react";
import { Send } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import "../styles/contact.css";

const productOptions = [
  "Dehydrated Onion Flakes",
  "Dehydrated Onion Powder",
  "Dehydrated Garlic Flakes",
  "Dehydrated Garlic Powder",
  "Multiple Products",
];

const InquiryForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    country: "",
    phone: "",
    product: "",
    quantity: "",
    packaging: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!formData.companyName.trim()) newErrors.companyName = "Company name is required.";
    if (!formData.email.trim()) newErrors.email = "Business email is required.";
    else if (!validateEmail(formData.email)) newErrors.email = "Please enter a valid email address.";
    if (!formData.country.trim()) newErrors.country = "Country is required.";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!formData.product) newErrors.product = "Please select a product.";
    if (!formData.quantity.trim()) newErrors.quantity = "Required quantity is required.";
    if (!formData.packaging.trim()) newErrors.packaging = "Packaging requirements are required.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const backendUrl = import.meta.env.VITE_FORM_BACKEND_URL;

      if (onSubmit) {
        await onSubmit(formData);
        setSubmitStatus("success");
      } else if (backendUrl) {
        const response = await fetch(backendUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!response.ok) throw new Error("Submission failed");
        setSubmitStatus("success");
      } else {
        // No backend configured: open a pre-filled email draft. This is not a
        // confirmed submission, so we show a "send the email" state — never a
        // fake success message.
        const subject = encodeURIComponent(
          `Export Inquiry: ${formData.product} - ${formData.companyName}`
        );
        const body = encodeURIComponent(
          `Name: ${formData.fullName}\nCompany: ${formData.companyName}\nEmail: ${formData.email}\nCountry: ${formData.country}\nPhone: ${formData.phone}\nProduct: ${formData.product}\nQuantity: ${formData.quantity}\nPackaging: ${formData.packaging}\nMessage: ${formData.message}`
        );
        window.location.href = `mailto:symbioexportss@gmail.com?subject=${subject}&body=${body}`;
        setSubmitStatus("manual");
        return;
      }

      setFormData({
        fullName: "", companyName: "", email: "", country: "", phone: "",
        product: "", quantity: "", packaging: "", message: "",
      });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (submitStatus === "success") {
      const timer = setTimeout(() => setSubmitStatus(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [submitStatus]);

  if (submitStatus === "success") {
    return (
      <div className="form-success">
        <div className="form-success-icon">
          <Send size={32} strokeWidth={2} />
        </div>
        <h3>Inquiry Submitted Successfully</h3>
        <p>
          Thank you for your interest. Our export team will review your
          requirements and get back to you shortly.
        </p>
      </div>
    );
  }

  if (submitStatus === "manual") {
    const waText = encodeURIComponent(
      `Hello Symbio Exportss, I am interested in ${
        formData.product || "your dehydrated onion and garlic products"
      }. Quantity: ${
        formData.quantity || "to be discussed"
      }. Please share your export quotation.`
    );
    return (
      <div className="form-success form-manual">
        <div className="form-success-icon">
          <Send size={32} strokeWidth={2} />
        </div>
        <h3>Almost There — Send Your Inquiry</h3>
        <p>
          We've opened a pre-filled email draft in your mail app. Please review
          and send it to{" "}
          <a href="mailto:symbioexportss@gmail.com">symbioexportss@gmail.com</a>{" "}
          to complete your inquiry. Prefer a faster reply? Message us on
          WhatsApp.
        </p>
        <div className="form-manual-actions">
          <a
            className="btn btn-whatsapp"
            href={`https://wa.me/919076397946?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} /> Chat on WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setSubmitStatus(null)}
          >
            Back to Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      {submitStatus === "error" && (
        <div className="form-alert" role="alert">
          Something went wrong while sending your inquiry. Please try again, or
          contact us directly on WhatsApp.
        </div>
      )}
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Full Name <span style={{ color: "#e53e3e" }}>*</span></label>
          <input
            className={`form-input ${errors.fullName ? "error" : ""}`}
            type="text"
            value={formData.fullName}
            onChange={handleChange("fullName")}
            placeholder="John Doe"
          />
          {errors.fullName && <span className="form-error">{errors.fullName}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Company Name <span style={{ color: "#e53e3e" }}>*</span></label>
          <input
            className={`form-input ${errors.companyName ? "error" : ""}`}
            type="text"
            value={formData.companyName}
            onChange={handleChange("companyName")}
            placeholder="ABC Foods LLC"
          />
          {errors.companyName && <span className="form-error">{errors.companyName}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Business Email <span style={{ color: "#e53e3e" }}>*</span></label>
          <input
            className={`form-input ${errors.email ? "error" : ""}`}
            type="email"
            value={formData.email}
            onChange={handleChange("email")}
            placeholder="you@company.com"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Country <span style={{ color: "#e53e3e" }}>*</span></label>
          <input
            className={`form-input ${errors.country ? "error" : ""}`}
            type="text"
            value={formData.country}
            onChange={handleChange("country")}
            placeholder="United Arab Emirates"
          />
          {errors.country && <span className="form-error">{errors.country}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Phone Number <span style={{ color: "#e53e3e" }}>*</span></label>
          <input
            className={`form-input ${errors.phone ? "error" : ""}`}
            type="tel"
            value={formData.phone}
            onChange={handleChange("phone")}
            placeholder="+971 50 123 4567"
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Product Interested In <span style={{ color: "#e53e3e" }}>*</span></label>
          <select
            className={`form-select ${errors.product ? "error" : ""}`}
            value={formData.product}
            onChange={handleChange("product")}
          >
            <option value="">Select a product</option>
            {productOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          {errors.product && <span className="form-error">{errors.product}</span>}
        </div>
        <div className="form-group" style={{ gridColumn: "1 / -1" }}>
          <label className="form-label">Required Quantity <span style={{ color: "#e53e3e" }}>*</span></label>
          <input
            className={`form-input ${errors.quantity ? "error" : ""}`}
            type="text"
            value={formData.quantity}
            onChange={handleChange("quantity")}
            placeholder="e.g. 5000 kg / 20 FCL"
          />
          {errors.quantity && <span className="form-error">{errors.quantity}</span>}
        </div>
        <div className="form-group" style={{ gridColumn: "1 / -1" }}>
          <label className="form-label">Packaging Requirements <span style={{ color: "#e53e3e" }}>*</span></label>
          <input
            className={`form-input ${errors.packaging ? "error" : ""}`}
            type="text"
            value={formData.packaging}
            onChange={handleChange("packaging")}
            placeholder="e.g. 25 kg PP bags, palletized"
          />
          {errors.packaging && <span className="form-error">{errors.packaging}</span>}
        </div>
        <div className="form-group" style={{ gridColumn: "1 / -1" }}>
          <label className="form-label">Message / Additional Requirements <span style={{ color: "#e53e3e" }}>*</span></label>
          <textarea
            className={`form-textarea ${errors.message ? "error" : ""}`}
            value={formData.message}
            onChange={handleChange("message")}
            placeholder="Any additional details about your requirements..."
          />
          {errors.message && <span className="form-error">{errors.message}</span>}
        </div>
      </div>
      <div className="form-submit" style={{ gridColumn: "1 / -1", marginTop: 8 }}>
        <button
          type="submit"
          className="btn btn-primary btn-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span style={{ marginRight: 8 }}>Submitting...</span>
            </>
          ) : (
            <>
              <Send size={18} style={{ marginRight: 8 }} />
              Submit Export Inquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default InquiryForm;

