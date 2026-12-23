import { useState } from "react";
import { PRODUCTS } from "../data/catalog";
import { submitEnquiry } from "../api";
import { useSite } from "../store/SiteContext";
import { WHATSAPP_TEL } from "../data/site";
import "../styles/enquiryForm.css";
import "../styles/forms.css";

// ==========================================================================
// ENQUIRY / QUOTATION FORM (#/quote).
// Submissions are stored in the Admin Panel (Enquiries module) via the
// JSON-file backend. If the backend is offline the form shows an error so
// no enquiry is silently lost.
// ==========================================================================

const FIELDS = [
  { name: "fullName", label: "Full Name", type: "text", required: true },
  { name: "company", label: "Company Name", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true },
  { name: "country", label: "Country", type: "text", required: true },
];

const FALLBACK_WHATSAPP = WHATSAPP_TEL;

function emptyItem() {
  return { product: "", quantity: "", packing: "" };
}

export default function EnquiryForm() {
  const [values, setValues] = useState({});
  const [items, setItems] = useState([emptyItem()]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const { settings } = useSite();
  const whatsappNumber = settings?.contact?.whatsapp || FALLBACK_WHATSAPP;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) {
      setErrors((er) => ({ ...er, [name]: "" }));
    }
  };

  const updateItem = (index, field, value) => {
    setItems((prev) => prev.map((it, i) => (i === index ? { ...it, [field]: value } : it)));
    setErrors((er) => ({ ...er, [`item-${index}-${field}`]: "", items: "" }));
  };

  const addItem = () => setItems((prev) => [...prev, emptyItem()]);
  const removeItem = (index) => {
    setItems((prev) => (prev.length === 1 ? prev : prev.filter((_, i) => i !== index)));
  };

  const buildWhatsAppUrl = () => {
    const intro =
      settings?.whatsappIntro ||
      `Hello ${settings?.siteName || "SUGI INTERNATIONAL PRIVATE LIMITED"}, I would like to discuss an agro commodity sourcing requirement.`;
    const parts = [intro];
    if (values.fullName) parts.push(`Name: ${values.fullName}`);
    if (values.company) parts.push(`Company: ${values.company}`);
    items.forEach((it, i) => {
      if (it.product) {
        parts.push(`Product ${i + 1}: ${it.product}`);
        if (it.quantity) parts.push(`Quantity: ${it.quantity}`);
        if (it.packing) parts.push(`Packing Size & Specifications: ${it.packing}`);
      }
    });
    if (values.country) parts.push(`Country: ${values.country}`);
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(parts.join("\n"))}`;
  };

  const validate = () => {
    const next = {};
    if (!values.fullName || !values.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!values.company || !values.company.trim()) next.company = "Please enter your company name.";
    if (!values.email || !/\S+@\S+\.\S+/.test(values.email)) next.email = "Please enter a valid email address.";
    if (!values.phone || !values.phone.trim()) next.phone = "Please enter a phone or WhatsApp number.";
    if (!values.country || !values.country.trim()) next.country = "Please enter your country.";

    const hasAny = items.some((it) => it.product || it.quantity || it.packing);
    if (!hasAny) {
      next.items = "Please add at least one product.";
    }
    items.forEach((it, i) => {
      // if multiple rows, validate rows that are partially/fully used; if single row require it
      const touched = it.product || it.quantity || it.packing || items.length === 1;
      if (!touched) return;
      if (!it.product) next[`item-${i}-product`] = "Select a product.";
      if (!it.quantity || !it.quantity.trim()) next[`item-${i}-quantity`] = "Quantity is required.";
      if (!it.packing || !it.packing.trim()) next[`item-${i}-packing`] = "Packing size & specifications are required.";
    });
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("loading");

    const productSummary = items
      .filter((it) => it.product)
      .map((it, i) => `${i + 1}. ${it.product} | Qty: ${it.quantity} | Packing: ${it.packing}`)
      .join("\n");

    try {
      await submitEnquiry({
        fullName: values.fullName,
        company: values.company,
        email: values.email,
        phone: values.phone,
        country: values.country,
        commodity: items.map((it) => it.product).filter(Boolean).join(", "),
        quantity: items.map((it) => it.quantity).filter(Boolean).join(" | "),
        packaging: items.map((it) => it.packing).filter(Boolean).join(" | "),
        message: [productSummary ? `Product Details:\n${productSummary}` : "", values.message ? `Message: ${values.message}` : ""]
          .filter(Boolean)
          .join("\n\n"),
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="form-success">
        <span className="form-success__icon" aria-hidden="true">&#10003;</span>
        <h3 className="form-success__title">Thank You</h3>
        <p className="form-success__text">
          Your enquiry has been received. Our team will get back to you
          regarding your sourcing requirement.
        </p>
        <button className="btn btn-dark-outline" onClick={() => { setStatus("idle"); setValues({}); setItems([emptyItem()]); }}>
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="enquiry-form__grid">
        {FIELDS.map((field) => (
          <div key={field.name} className="enquiry-form__field">
            <label htmlFor={`enquiry-${field.name}`}>
              {field.label}
              {field.required && <span className="req" aria-hidden="true"> *</span>}
            </label>
            <input
              id={`enquiry-${field.name}`}
              name={field.name}
              type={field.type}
              value={values[field.name] || ""}
              onChange={handleChange}
              required={field.required}
              aria-invalid={!!errors[field.name]}
              aria-describedby={errors[field.name] ? `enquiry-${field.name}-error` : undefined}
            />
            {errors[field.name] && (
              <span id={`enquiry-${field.name}-error`} className="form-error">
                {errors[field.name]}
              </span>
            )}
          </div>
        ))}

        <div className="enquiry-form__field enquiry-form__field--wide">
          <div className="enquiry-products">
            <div className="enquiry-products__head">
              <span className="enquiry-products__title">
                Product Details<span className="req" aria-hidden="true"> *</span>
              </span>
              <span className="enquiry-products__hint">Add one or more products with quantity and packing details.</span>
            </div>

            {items.map((item, index) => (
              <div className="enquiry-product-row" key={index}>
                <div className="enquiry-product-row__field">
                  <label htmlFor={`enquiry-product-${index}`}>
                    Product / Commodity Required<span className="req" aria-hidden="true"> *</span>
                  </label>
                  <select
                    id={`enquiry-product-${index}`}
                    value={item.product}
                    onChange={(e) => updateItem(index, "product", e.target.value)}
                    required
                    aria-invalid={!!errors[`item-${index}-product`]}
                  >
                    <option value="">Select a product</option>
                    {PRODUCTS.map((p) => (
                      <option key={p.slug} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                  {errors[`item-${index}-product`] && <span className="form-error">{errors[`item-${index}-product`]}</span>}
                </div>

                <div className="enquiry-product-row__field">
                  <label htmlFor={`enquiry-qty-${index}`}>
                    Quantity<span className="req" aria-hidden="true"> *</span>
                  </label>
                  <input
                    id={`enquiry-qty-${index}`}
                    type="text"
                    value={item.quantity}
                    onChange={(e) => updateItem(index, "quantity", e.target.value)}
                    placeholder="e.g. 5 MT"
                    required
                    aria-invalid={!!errors[`item-${index}-quantity`]}
                  />
                  {errors[`item-${index}-quantity`] && <span className="form-error">{errors[`item-${index}-quantity`]}</span>}
                </div>

                <div className="enquiry-product-row__field">
                  <label htmlFor={`enquiry-pack-${index}`}>
                    Packing Size &amp; Specifications<span className="req" aria-hidden="true"> *</span>
                  </label>
                  <input
                    id={`enquiry-pack-${index}`}
                    type="text"
                    value={item.packing}
                    onChange={(e) => updateItem(index, "packing", e.target.value)}
                    placeholder="e.g. 10 kg cartons"
                    required
                    aria-invalid={!!errors[`item-${index}-packing`]}
                  />
                  {errors[`item-${index}-packing`] && <span className="form-error">{errors[`item-${index}-packing`]}</span>}
                </div>

                <div className="enquiry-product-row__actions">
                  {items.length > 1 && (
                    <button
                      type="button"
                      className="enquiry-product-row__remove"
                      onClick={() => removeItem(index)}
                      aria-label={`Remove product ${index + 1}`}
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}

            {errors.items && <span className="form-error">{errors.items}</span>}

            <button type="button" className="btn btn-dark-outline enquiry-products__add" onClick={addItem}>
              + Add Another Product
            </button>
          </div>
        </div>

        <div className="enquiry-form__field enquiry-form__field--wide">
          <label htmlFor="enquiry-message">Message</label>
          <textarea
            id="enquiry-message"
            name="message"
            rows="4"
            value={values.message || ""}
            onChange={handleChange}
            placeholder="Tell us more about your requirement"
          />
        </div>
      </div>

      {status === "error" && (
        <p className="form-error form-error--banner" role="alert">
          {Object.keys(errors).length
            ? "Please correct the highlighted fields and try again."
            : "Something went wrong. Please try again or contact us via WhatsApp or email."}
        </p>
      )}

      <div className="enquiry-form__actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Sending..." : "Send Enquiry"}
          {status !== "loading" && (
            <span className="btn-arrow" aria-hidden="true">&rarr;</span>
          )}
        </button>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark-outline"
        >
          WhatsApp Us
        </a>
      </div>
    </form>
  );
}
