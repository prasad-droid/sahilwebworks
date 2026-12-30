import { useState, useEffect } from 'react'

const productOptions = [
  'General Enquiry',
  'Pharma Machinery Spares',
  'Stainless Steel & Fabricated Products',
  'Equipment & Customised Machinery',
  'Cables & Wiring Products',
  'Electrical & Electronic Products',
  'Other Requirement',
]

const initialForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  product: 'General Enquiry',
  message: '',
}

function Contact({ selectedProduct, onProductChange }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (selectedProduct) {
      setForm((prev) => ({ ...prev, product: selectedProduct }))
    }
  }, [selectedProduct])

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) next.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (!form.phone.trim()) next.phone = 'Please enter your phone number.'
    else if (!/^[0-9+\-\s()]{8,20}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number.'
    if (!form.message.trim()) next.message = 'Please enter your requirement details.'
    else if (form.message.trim().length < 10) next.message = 'Please provide a few more details (at least 10 characters).'
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    if (name === 'product' && onProductChange) onProductChange(value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus({ type: '', message: '' })
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus({ type: 'error', message: 'Please correct the highlighted fields and try again.' })
      return
    }

    setIsSubmitting(true)

    const subject = encodeURIComponent(`Website Enquiry - ${form.product}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
      `Company: ${form.company || 'N/A'}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone}\n` +
      `Product / Service Interested In: ${form.product}\n\n` +
      `Requirement Details:\n${form.message}\n\n` +
      `---\nSent from KARVY ENGINEERING website enquiry form`
    )

    // Mailto fallback (no backend configured)
    window.location.href = `mailto:Karvyengineering@gmail.com?subject=${subject}&body=${body}`

    setTimeout(() => {
      setIsSubmitting(false)
      setStatus({
        type: 'success',
        message:
          'Your email client has been opened with your enquiry details. To receive enquiries directly from this website, connect this form to a backend or form service (such as Formspree, Web3Forms, or a custom API).',
      })
      setForm(initialForm)
      if (onProductChange) onProductChange('')
    }, 500)
  }

  return (
    <section className="section section--light contact" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section__header section__header--row reveal">
          <div>
            <p className="section__eyebrow">
              <span className="section__eyebrow-line" aria-hidden="true" />
              Contact Us
            </p>
            <h2 className="section__heading" id="contact-heading">
              Let&apos;s Discuss Your <span className="text-accent">Engineering Requirements</span>
            </h2>
          </div>
          <p className="section__lead section__lead--right">
            Share your requirement with us and we&apos;ll help you find the right
            engineering product or solution.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info reveal">
            <div className="contact__info-card">
              <p className="contact__info-label">Company</p>
              <h3 className="contact__company">KARVY ENGINEERING</h3>
              <p className="contact__company-tagline">Infinite Solutions</p>

              <div className="contact__details">
                <div className="contact__detail">
                  <span className="contact__detail-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <div>
                    <p className="contact__detail-label">Phone</p>
                    <p className="contact__detail-value">
                      <a href="tel:+918530904106" className="contact__link">+91 85309 04106</a>
                      <span className="contact__detail-sep"> / </span>
                      <a href="tel:+917738890656" className="contact__link">+91 77388 90656</a>
                    </p>
                  </div>
                </div>

                <div className="contact__detail">
                  <span className="contact__detail-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                      <path d="M4 4h16v16H4V4z" stroke="none"/>
                      <path d="M3 7l9 7 9-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </span>
                  <div>
                    <p className="contact__detail-label">Email</p>
                    <p className="contact__detail-value">
                      <a href="mailto:Karvyengineering@gmail.com" className="contact__link">Karvyengineering@gmail.com</a>
                    </p>
                  </div>
                </div>

                <div className="contact__detail">
                  <span className="contact__detail-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                      <path d="M12 21s-7-5.4-7-10.2a7 7 0 1 1 14 0C19 15.6 12 21 12 21z" stroke="currentColor" strokeWidth="1.5"/>
                      <circle cx="12" cy="10" r="2.7" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </span>
                  <div>
                    <p className="contact__detail-label">Location</p>
                    <p className="contact__detail-value">India</p>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/918530904106?text=Hello%20KARVY%20ENGINEERING%2C%20I%20would%20like%20to%20enquire%20about%20your%20products."
                className="btn btn--whatsapp contact__whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            <div className="contact__note">
              <span className="contact__note-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
              <p>
                We welcome enquiries for pharmaceutical machinery spares, fabricated products,
                industrial equipment, and electrical supplies.
              </p>
            </div>
          </div>

          <div className="contact__form-wrap reveal">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="form__row">
                <div className="form__field">
                  <label htmlFor="name" className="form__label">Name <span className="form__required">*</span></label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className={`form__input ${errors.name ? 'is-error' : ''}`}
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                  {errors.name && <p className="form__error">{errors.name}</p>}
                </div>
                <div className="form__field">
                  <label htmlFor="company" className="form__label">Company Name</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    className="form__input"
                    placeholder="Your company name"
                    value={form.company}
                    onChange={handleChange}
                    autoComplete="organization"
                  />
                </div>
              </div>

              <div className="form__row">
                <div className="form__field">
                  <label htmlFor="email" className="form__label">Email Address <span className="form__required">*</span></label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form__input ${errors.email ? 'is-error' : ''}`}
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                  {errors.email && <p className="form__error">{errors.email}</p>}
                </div>
                <div className="form__field">
                  <label htmlFor="phone" className="form__label">Phone Number <span className="form__required">*</span></label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className={`form__input ${errors.phone ? 'is-error' : ''}`}
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    required
                  />
                  {errors.phone && <p className="form__error">{errors.phone}</p>}
                </div>
              </div>

              <div className="form__field">
                <label htmlFor="product" className="form__label">Product / Service Interested In</label>
                <div className="form__select-wrap">
                  <select
                    id="product"
                    name="product"
                    className="form__input form__select"
                    value={form.product}
                    onChange={handleChange}
                  >
                    {productOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                    {selectedProduct && !productOptions.includes(selectedProduct) && (
                      <option value={selectedProduct}>{selectedProduct}</option>
                    )}
                  </select>
                </div>
              </div>

              <div className="form__field">
                <label htmlFor="message" className="form__label">Requirement Details <span className="form__required">*</span></label>
                <textarea
                  id="message"
                  name="message"
                  className={`form__input form__textarea ${errors.message ? 'is-error' : ''}`}
                  placeholder="Tell us about your requirement, product specifications, or any questions you have..."
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />
                {errors.message && <p className="form__error">{errors.message}</p>}
              </div>

              {status.message && (
                <div className={`form__status form__status--${status.type}`} role="status" aria-live="polite">
                  {status.message}
                </div>
              )}

              <div className="form__actions">
                <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Opening Email...' : 'Submit Enquiry'}
                  {!isSubmitting && (
                    <svg className="btn__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </button>
                <p className="form__note">
                  <span className="form__note-icon" aria-hidden="true">i</span>
                  This form opens your email client. For direct website delivery, connect a backend or form service.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
