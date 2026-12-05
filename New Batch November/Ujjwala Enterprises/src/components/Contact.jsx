import { useEffect, useRef, useState } from 'react'
import { Phone, Mail, MessageCircle, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { BUSINESS, PRODUCT_OPTIONS } from '../data/site.js'
import { whatsappLink } from '../utils/whatsapp.js'
import '../styles/contact.css'

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  product: '',
  quantity: '',
  requirements: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact({ preselect }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const formRef = useRef(null)

  useEffect(() => {
    if (preselect?.name) {
      setForm((prev) => ({ ...prev, product: preselect.name }))
      setStatus(null)
    }
  }, [preselect])

  const update = (field) => (e) => {
    const { value } = e.target
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) next.email = 'Please enter your email address.'
    else if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (!form.product) next.product = 'Please select a product.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields and try again.',
      })
      return
    }

    const subject = `Enquiry: ${form.product} — ${form.name}${form.company ? ` (${form.company})` : ''}`
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company || '—'}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || '—'}`,
      `Country: ${form.country || '—'}`,
      `Product Interested In: ${form.product}`,
      `Required Quantity: ${form.quantity || '—'}`,
      '',
      'Additional Requirements:',
      form.requirements || '—',
    ].join('\n')

    const mailto = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto

    setStatus({
      type: 'info',
      text: `Your email app should now open with this enquiry ready to send to ${BUSINESS.email}. Note: this form is not yet connected to a backend service — until it is, please send the email or reach us directly on WhatsApp or phone.`,
    })
    formRef.current?.reset()
    setForm(INITIAL_FORM)
  }

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Contact &amp; B2B Enquiry</p>
          <h2 id="contact-heading">Let's Build a Trusted Business Partnership.</h2>
          <p className="section-head__sub">
            Have a product requirement or bulk sourcing enquiry? Get in touch with UJJWALA
            ENTERPRISES.
          </p>
        </header>

        <div className="contact__grid">
          <form
            className="contact__form"
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            data-reveal
            aria-label="B2B enquiry form"
          >
            <div className="contact__row">
              <div className="field">
                <label htmlFor="cf-name">Name *</label>
                <input
                  id="cf-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={update('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  placeholder="Your full name"
                />
                {errors.name && (
                  <span className="field__error" id="err-name">
                    {errors.name}
                  </span>
                )}
              </div>
              <div className="field">
                <label htmlFor="cf-company">Company Name</label>
                <input
                  id="cf-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={update('company')}
                  placeholder="Your company"
                />
              </div>
            </div>

            <div className="contact__row">
              <div className="field">
                <label htmlFor="cf-email">Email Address *</label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  placeholder="you@company.com"
                />
                {errors.email && (
                  <span className="field__error" id="err-email">
                    {errors.email}
                  </span>
                )}
              </div>
              <div className="field">
                <label htmlFor="cf-phone">Phone Number</label>
                <input
                  id="cf-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="+ country code"
                />
              </div>
            </div>

            <div className="contact__row">
              <div className="field">
                <label htmlFor="cf-country">Country</label>
                <input
                  id="cf-country"
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  value={form.country}
                  onChange={update('country')}
                  placeholder="Your country"
                />
              </div>
              <div className="field">
                <label htmlFor="cf-product">Product Interested In *</label>
                <select
                  id="cf-product"
                  name="product"
                  value={form.product}
                  onChange={update('product')}
                  aria-invalid={Boolean(errors.product)}
                  aria-describedby={errors.product ? 'err-product' : undefined}
                >
                  <option value="">Select a product</option>
                  {PRODUCT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.product && (
                  <span className="field__error" id="err-product">
                    {errors.product}
                  </span>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="cf-quantity">Required Quantity</label>
              <input
                id="cf-quantity"
                name="quantity"
                type="text"
                value={form.quantity}
                onChange={update('quantity')}
                placeholder="e.g. containers per month"
              />
            </div>

            <div className="field">
              <label htmlFor="cf-requirements">Additional Requirements</label>
              <textarea
                id="cf-requirements"
                name="requirements"
                rows="4"
                value={form.requirements}
                onChange={update('requirements')}
                placeholder="Specifications, packaging, delivery timelines…"
              />
            </div>

            <button type="submit" className="btn btn--gold contact__submit">
              Submit Enquiry
              <Send size={16} aria-hidden="true" />
            </button>

            <p className="contact__note">
              This form is not yet connected to a backend service. Submitting opens your own
              email app with the enquiry pre-filled — or contact us directly using the details
              alongside.
            </p>

            {status && (
              <p
                className={`contact__status contact__status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.type === 'error' ? (
                  <AlertCircle size={17} aria-hidden="true" />
                ) : (
                  <CheckCircle2 size={17} aria-hidden="true" />
                )}
                {status.text}
              </p>
            )}
          </form>

          <aside className="contact__info" data-reveal style={{ transitionDelay: '120ms' }}>
            <h3>{BUSINESS.name}</h3>
            <p className="contact__tagline">{BUSINESS.tagline}</p>
            <p className="contact__blurb">
              Reach us directly for product enquiries, quotations and bulk sourcing
              discussions.
            </p>

            <ul className="contact__channels">
              <li>
                <span className="contact__channel-icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <div>
                  <span className="contact__channel-label">Phone / WhatsApp</span>
                  <a href={`tel:${BUSINESS.tel}`}>{BUSINESS.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <span className="contact__channel-icon" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <div>
                  <span className="contact__channel-label">Email</span>
                  <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
                </div>
              </li>
              <li>
                <span className="contact__channel-icon" aria-hidden="true">
                  <MessageCircle size={20} />
                </span>
                <div>
                  <span className="contact__channel-label">WhatsApp</span>
                  <a
                    href={whatsappLink(
                      'Hello Ujjwala Enterprises, I would like to discuss a product requirement.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat with us directly
                  </a>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
