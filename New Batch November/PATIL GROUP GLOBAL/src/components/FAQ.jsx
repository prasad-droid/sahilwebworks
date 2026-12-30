import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal.jsx";

const FAQS = [
  {
    q: "How do I request a quotation?",
    a: "Fill in the Request a Quotation form on this page with your name, country, contact details, the division you are interested in and the product or service you require. Submitting opens your email app addressed to rajupatilofficial17@gmail.com — or simply message us on WhatsApp at +91 9370525079. We will coordinate the details and follow up with you."
  },
  {
    q: "What information should I share in my enquiry?",
    a: "As much as you comfortably can: the product or service you need, any specifications that matter, and the quantity or scope you have in mind (in the Quantity / Requirement Details field). The more context you share, the more accurately we can coordinate suppliers and respond."
  },
  {
    q: "Which products and services do you deal in?",
    a: "We work across five divisions — Agricultural Products, Engineering Products, Handicrafts, Yoga & Wellness and Professional Consulting — along with export–import coordination. If your requirement falls outside these, choose 'Other' in the form and tell us what you need."
  },
  {
    q: "I am a buyer outside India. Can I enquire?",
    a: "Yes — international buyers are welcome to enquire in every division. Share your requirement through the RFQ form, email or WhatsApp, and we will coordinate the product and supplier discussion with you step by step, starting with verifying suitability against your specifications."
  },
  {
    q: "How does the export–import process work?",
    a: "It follows four steps: you share your requirement; we coordinate on the product and supplier side in India; the details are discussed openly with you; and we follow up on the trade enquiry until you have the clarity you need to decide."
  },
  {
    q: "Do you have a product catalogue I can download?",
    a: "We coordinate requirement by requirement rather than from a fixed catalogue, so availability and specifications are confirmed during discussion. Tell us what you are looking for using the RFQ form and we will work on suitable options for you."
  },
  {
    q: "What is the fastest way to reach you?",
    a: "WhatsApp at +91 9370525079 is usually the quickest for a first conversation. You can also email rajupatilofficial17@gmail.com or submit the RFQ form — whichever suits you best."
  }
];

function FaqItem({ faq, open, onToggle }) {
  const bodyRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (open && bodyRef.current) {
      setHeight(bodyRef.current.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [open]);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button
        type="button"
        className="faq-q"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{faq.q}</span>
        <span className="chev" aria-hidden="true">▾</span>
      </button>
      <div
        className="faq-a"
        ref={bodyRef}
        style={{ maxHeight: `${height}px` }}
      >
        <p>{faq.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section alt" id="faq">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">FAQ</span>
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know before sending your first enquiry. Still unsure? Message us on WhatsApp at +91 9370525079.</p>
        </Reveal>
        <div className="faq-list">
          {FAQS.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 60}>
              <FaqItem
                faq={faq}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
