import { useEffect, useState } from 'react'
import { ArrowUpRight, Info, Mail, MessageCircle, Phone } from 'lucide-react'

const EMAIL = 'sahyadrirajglobal06@gmail.com'
const PHONE_DISPLAY = '+91 8055533796'
const WHATSAPP_URL = 'https://wa.me/918055533796'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  region: '',
  product: '',
  quantity: '',
  destination: '',
  requirements: '',
}

const fields = [
  { name: 'name', label: 'Name / Company Name', type: 'text', placeholder: 'Your name or company name', full: true, autoComplete: 'name' },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@company.com', autoComplete: 'email' },
  { name: 'phone', label: 'Contact Number', type: 'tel', placeholder: '+91 00000 00000', autoComplete: 'tel' },
  { name: 'region', label: 'Country / State', type: 'text', placeholder: 'e.g. Maharashtra, India', autoComplete: 'country-name' },
  { name: 'product', label: 'Product Name', type: 'text', placeholder: 'e.g. Basmati rice, cashews' },
  { name: 'quantity', label: 'Required Quantity', type: 'text', placeholder: 'e.g. 500 kg per month' },
  { name: 'destination', label: 'Destination', type: 'text', placeholder: 'e.g. Dubai, UAE' },
]

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name or company name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  const digits = values.phone.replace(/[^\d]/g, '')
  if (digits.length < 8 || digits.length > 15) errors.phone = 'Please enter a valid phone number with country code.'
  if (!values.region.trim()) errors.region = 'Please enter your country or state.'
  if (!values.product.trim()) errors.product = 'Please tell us which product you need.'
  if (!values.quantity.trim()) errors.quantity = 'Please enter the required quantity.'
  if (!values.destination.trim()) errors.destination = 'Please enter the delivery destination.'
  return errors
}

function buildEnquiryText(values) {
  return [
    'Hello SAHYADRIRAJ GLOBAL,',
    '',
    'I would like to enquire about the following:',
    '',
    `Name / Company: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Contact Number: ${values.phone.trim()}`,
    `Country / State: ${values.region.trim()}`,
    `Product: ${values.product.trim()}`,
    `Required Quantity: ${values.quantity.trim()}`,
    `Destination: ${values.destination.trim()}`,
    `Additional Requirements: ${values.requirements.trim() || 'None specified'}`,
    '',
    'Thank you.',
  ].join('\n')
}

function Contact({ selectedProduct = '' }) {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [mailtoLink, setMailtoLink] = useState('')

  useEffect(() => {
    if (selectedProduct) {
      setValues((current) => ({ ...current, product: selectedProduct }))
    }
  }, [selectedProduct])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const prepareEnquiry = () => {
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please correct the highlighted fields before sending your enquiry.' })
      const firstInvalid = Object.keys(nextErrors)[0]
      document.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return null
    }
    return buildEnquiryText(values)
  }

  const handleEmailSubmit = (event) => {
    event.preventDefault()
    const message = prepareEnquiry()
    if (!message) return

    const subject = `Product Enquiry — ${values.product.trim()} — ${values.name.trim()}`
    const link = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
    setMailtoLink(link)
    setStatus({
      type: 'info',
      text: 'Your email app will open with the enquiry ready to send. Please press Send there — this website does not store or submit enquiries to a server.',
    })
    window.location.href = link
  }

  const handleWhatsApp = () => {
    const message = prepareEnquiry()
    if (!message) return

    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setStatus({
      type: 'info',
      text: 'WhatsApp will open with your enquiry message. Please press Send there to complete your enquiry.',
    })
  }

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-heading section-heading-center" data-reveal>
          <p className="eyebrow">Contact &amp; Product Enquiry</p>
          <h2 id="contact-title" className="section-title">Let&apos;s Connect Your Business <em>to India.</em></h2>
          <p className="section-subtitle">
            Looking for quality Indian products, reliable sourcing opportunities or bulk supply? Connect with
            SAHYADRIRAJ GLOBAL.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-aside" data-reveal>
            <h3>Start a Conversation</h3>
            <p>Share your product requirement and we will get back to you personally.</p>

            <div className="contact-methods">
              <a href={`tel:+918055533796`} className="contact-method">
                <span className="contact-method-icon" aria-hidden="true"><Phone size={19} strokeWidth={1.7} /></span>
                <span>
                  <small>Phone / WhatsApp</small>
                  <strong>{PHONE_DISPLAY}</strong>
                </span>
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contact-method">
                <span className="contact-method-icon" aria-hidden="true"><MessageCircle size={19} strokeWidth={1.7} /></span>
                <span>
                  <small>WhatsApp Enquiry</small>
                  <strong>Message us directly</strong>
                </span>
              </a>
              <a href={`mailto:${EMAIL}`} className="contact-method">
                <span className="contact-method-icon" aria-hidden="true"><Mail size={19} strokeWidth={1.7} /></span>
                <span>
                  <small>Email</small>
                  <strong>{EMAIL}</strong>
                </span>
              </a>
            </div>

            <div className="contact-seal" aria-hidden="true">
              <span>Connecting Indian Products</span>
              <strong>to the World</strong>
            </div>
          </div>

          <form className="enquiry-form" onSubmit={handleEmailSubmit} noValidate data-reveal>
            <div className="form-grid">
              {fields.map((field) => (
                <div className={`form-field${field.full ? ' form-field-full' : ''}`} key={field.name}>
                  <label htmlFor={`field-${field.name}`}>{field.label}</label>
                  <input
                    id={`field-${field.name}`}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={values[field.name]}
                    onChange={handleChange}
                    autoComplete={field.autoComplete}
                    aria-invalid={Boolean(errors[field.name])}
                    aria-describedby={errors[field.name] ? `error-${field.name}` : undefined}
                  />
                  {errors[field.name] && <span className="field-error" id={`error-${field.name}`}>{errors[field.name]}</span>}
                </div>
              ))}

              <div className="form-field form-field-full">
                <label htmlFor="field-requirements">Additional Requirements</label>
                <textarea
                  id="field-requirements"
                  name="requirements"
                  rows="4"
                  placeholder="Quality standards, packaging, certifications, timelines or anything else we should know"
                  value={values.requirements}
                  onChange={handleChange}
                />
              </div>
            </div>

            {status && (
              <div className={`form-status form-status-${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>
                {status.type === 'info' && <Info size={18} aria-hidden="true" />}
                <span>
                  {status.text}
                  {status.type === 'info' && mailtoLink && (
                    <>
                      {' '}
                      <a href={mailtoLink}>Open email app again</a>
                    </>
                  )}
                </span>
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="button button-gold">
                Submit Enquiry <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <button type="button" className="button button-whatsapp" onClick={handleWhatsApp}>
                <MessageCircle size={18} aria-hidden="true" /> Send on WhatsApp
              </button>
            </div>

            <p className="form-note">
              Enquiries are sent through your own email app or WhatsApp. No form data is collected or stored by
              this website.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
