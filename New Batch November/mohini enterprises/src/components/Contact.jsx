import Reveal from './Reveal';
import EnquiryForm from './EnquiryForm';
import '../styles/contact.css';

const DETAILS = [
  {
    label: 'Phone Number',
    value: '8999738779',
    href: 'tel:+918999738779',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp Number',
    value: '9307047921',
    href: 'https://wa.me/919307047921',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'ingalevijay6419@gmail.com',
    href: 'mailto:ingalevijay6419@gmail.com',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    ),
  },
];

export default function Contact() {
  const CALL_HREF = 'tel:+918999738779';
  const WHATSAPP_HREF = 'https://wa.me/919307047921';
  const EMAIL_HREF = 'mailto:ingalevijay6419@gmail.com';

  return (
    <section id="contact" className="contact section" aria-label="Contact us">
      <div className="container">
        <Reveal className="section-heading">
          <span className="section__eyebrow">Contact Us</span>
          <h2 className="section__title">Let's Connect Over Quality.</h2>
          <p className="section__subtitle">
            Interested in our Desi Cow Ghee, Organic Honey, or business opportunities? Get in
            touch with Mohini Enterprises. We would be happy to connect with you.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__info">
            <div className="contact__info-card">
              <h3>Mohini Enterprises</h3>
              <p>
                Reach out through call, WhatsApp, or email — we would love to hear from you about
                our natural food products or business enquiries.
              </p>
              <div className="contact__details">
                {DETAILS.map((detail) => (
                  <div className="contact__detail" key={detail.label}>
                    <span className="contact__detail-icon">{detail.icon}</span>
                    <div>
                      <strong>{detail.label}</strong>
                      {detail.href ? (
                        <a href={detail.href}>{detail.value}</a>
                      ) : (
                        <span>{detail.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="contact__actions">
                <a href={CALL_HREF} className="btn btn--white">
                  Call Now
                </a>
                <a href={WHATSAPP_HREF} className="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">
                  WhatsApp Us
                </a>
                <a href={EMAIL_HREF} className="btn btn--white">
                  Email Us
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="contact__form">
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
