/* ========================================
   Payment QR Section Component
   ======================================== */

const PaymentQRSection = () => {
  // Payment QR section - hidden until actual QR image is supplied
  // The business needs to provide the actual payment QR code image
  const qrImageUrl = null; // Set to actual QR image path when provided

  if (!qrImageUrl) return null;

  return (
    <section id="payment" className="payment-qr section-padding" aria-labelledby="payment-heading">
      <div className="container">
        <div className="payment-qr-container">
          <div className="payment-qr-content">
            <h2 id="payment-heading">Payment Information</h2>
            <p>Scan the QR code to view payment details.</p>

            <div className="payment-qr-display">
              <div className="payment-qr-image-wrapper">
                <img src={qrImageUrl} alt="EXIMBYSJ Payment QR Code" loading="lazy" decoding="async" />
              </div>

              <div className="payment-qr-actions">
                <button className="btn btn-outline payment-qr-download">Download QR</button>
                <button className="btn btn-outline payment-qr-enlarge">Enlarge</button>
              </div>
            </div>

            <p className="payment-qr-note">
              Payment details subject to confirmation. Contact us for bank transfer information.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentQRSection;