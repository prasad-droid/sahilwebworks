import Reveal from "./Reveal.jsx";

export default function PrivacyPolicy() {
  return (
    <section className="section alt" id="privacy-policy">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">Privacy Policy</span>
          <h2>Your Privacy Matters</h2>
          <p>How we handle the information you share when you enquire with PATIL GROUP GLOBAL.</p>
        </Reveal>

        <Reveal>
          <div className="privacy-box">
            <h3>Information We Collect</h3>
            <p>
              When you submit our Request a Quotation form, email us or message us on WhatsApp,
              we receive the details you choose to share:
            </p>
            <ul>
              <li>Your name, company name (if any) and country</li>
              <li>Your email address and contact / WhatsApp number</li>
              <li>The business division and the product or service you are enquiring about</li>
              <li>Quantity, requirement details and any additional message you include</li>
            </ul>

            <h3>How We Use It</h3>
            <p>
              We use your information for one purpose: to respond to your enquiry and carry the
              business discussion forward — including coordinating product and supplier details
              relevant to your requirement and following up with you. We do not sell your personal
              information to third parties.
            </p>

            <h3>Sharing of Information</h3>
            <p>
              Where your enquiry involves a product or service, relevant requirement details may
              be shared with the suppliers or service providers we coordinate with, strictly so
              they can respond to your requirement. We share only what is needed for that purpose.
            </p>

            <h3>Your Choices</h3>
            <p>
              You may ask us at any time what information we hold about you, or ask for it to be
              corrected or removed. Write to{" "}
              <a href="mailto:rajupatilofficial17@gmail.com" style={{ color: "var(--green)", fontWeight: 600 }}>
                rajupatilofficial17@gmail.com
              </a>{" "}
              or WhatsApp us at +91 9370525079 and we will help.
            </p>

            <h3>Changes to This Policy</h3>
            <p>
              If this policy changes, the updated version will be posted on this page. By using
              this website and sending us an enquiry, you agree to the handling of your information
              as described here.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
