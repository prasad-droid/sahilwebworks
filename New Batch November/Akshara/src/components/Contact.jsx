import { useMemo, useState } from 'react'
import { SITE, whatsappLink } from '../data/site'
import { PRODUCTS, CATEGORIES } from '../data/products'
import Reveal, { SectionHeading } from './Reveal'
import Icon from './Icons'

const PRODUCT_OPTIONS = ['Terry Towels', 'Ladies Garments', 'Both', 'Other']
const BUYER_OPTIONS = [
  'Importer',
  'Wholesaler',
  'Distributor',
  'Retailer',
  'Hotel / Commercial Buyer',
  'Other',
]

const INITIAL = {
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  product: '',
  buyerType: '',
  quantity: '',
  message: '',
}

function validate(f) {
  const errors = {}
  if (!f.name.trim()) errors.name = 'Please enter your full name.'
  if (!f.email.trim()) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    errors.email = 'Please enter a valid email address.'
  if (!f.phone.trim()) errors.phone = 'Please enter your contact number.'
  else if (f.phone.replace(/[^\d+]/g, '').length < 7)
    errors.phone = 'Please enter a valid contact number.'
  if (!f.product) errors.product = 'Please select a product of interest.'
  if (!f.buyerType) errors.buyerType = 'Please select your buyer type.'
  return errors
}

export default function Contact({ enquiryItems, onClearEnquiry }) {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [sentVia, setSentVia] = useState(null)

  const enquiryProducts = useMemo(
    () =>
      Object.entries(enquiryItems)
        .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id), qty }))
        .filter((x) => x.product),
    [enquiryItems]
  )

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((err) => ({ ...err, [key]: undefined }))
    setSentVia(null)
  }

  const buildMessage = () =>
    [
      'Hello AKSHARA NOVAA EXIM, I would like to send a business enquiry.',
      '',
      `Name: ${form.name}`,
      form.company ? `Company: ${form.company}` : null,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      form.country ? `Country: ${form.country}` : null,
      `Product Interested In: ${form.product}`,
      `Buyer Type: ${form.buyerType}`,
      form.quantity ? `Required Quantity: ${form.quantity}` : null,
      enquiryProducts.length
        ? `Products from enquiry list:\n${enquiryProducts
            .map((x) => `• ${x.product.name} (${CATEGORIES[x.product.category].label})${x.qty ? ` — ${x.qty}` : ''}`)
            .join('\n')}`
        : null,
      form.message ? `\nRequirements:\n${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n')

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      const first = document.querySelector('.field-error')
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSentVia('whatsapp')
    window.open(whatsappLink(buildMessage()), '_blank', 'noopener')
  }

  const handleEmail = () => {
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setSentVia('email')
    const subject = encodeURIComponent(
      `Business Enquiry — ${form.product} (${form.name}${form.company ? `, ${form.company}` : ''})`
    )
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${encodeURIComponent(buildMessage())}`
  }

  const field = (label, key, { required = false, ...props } = {}) => (
    <div className="form-field">
      <label htmlFor={`f-${key}`}>
        {label}
        {required ? <span className="req"> *</span> : null}
      </label>
      <input id={`f-${key}`} value={form[key]} onChange={set(key)} {...props} />
      {errors[key] ? <p className="field-error">{errors[key]}</p> : null}
    </div>
  )

  return (
    <section id="contact" className="section section--navy contact-section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact Us · संपर्क करा"
          title="Let's Build Business Together"
          text="Looking for quality Terry Towels or Ladies Garments for your business? Connect with AKSHARA NOVAA EXIM to discuss your product requirements and explore business opportunities."
        />

        <div className="contact-grid">
          <Reveal>
            <div className="contact-info">
              <h3>AKSHARA NOVAA EXIM</h3>
              <a className="contact-line" href={`https://maps.google.com/?q=${encodeURIComponent(SITE.address)}`} target="_blank" rel="noreferrer">
                <Icon name="pin" size={20} />
                <span>
                  <small>Address</small>
                  {SITE.address}
                </span>
              </a>
              <a className="contact-line" href={SITE.phoneHref}>
                <Icon name="phone" size={20} />
                <span>
                  <small>Phone</small>
                  {SITE.phoneDisplay}
                </span>
              </a>
              <a className="contact-line" href={SITE.emailHref}>
                <Icon name="mail" size={20} />
                <span>
                  <small>Email</small>
                  {SITE.email}
                </span>
              </a>
              <a
                className="contact-line"
                href={whatsappLink('Hello AKSHARA NOVAA EXIM, I am interested in your Terry Towels and Ladies Garments. Please share your product catalogue and business details.')}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" size={20} />
                <span>
                  <small>WhatsApp</small>
                  {SITE.whatsappDisplay}
                </span>
              </a>

              <div className="contact-note">
                <Icon name="clock" size={18} />
                <p>
                  Bulk, wholesale and export enquiries welcome. Tell us your product, quantity and
                  country — we usually respond promptly on WhatsApp and email.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              {enquiryProducts.length > 0 ? (
                <div className="form-enquiry-summary">
                  <strong>
                    <Icon name="cart" size={15} /> From your enquiry list ({enquiryProducts.length})
                  </strong>
                  <ul>
                    {enquiryProducts.map(({ product, qty }) => (
                      <li key={product.id}>
                        {product.name}
                        {qty ? <span> — {qty}</span> : null}
                      </li>
                    ))}
                  </ul>
                  <button type="button" className="link-btn" onClick={onClearEnquiry}>
                    Clear enquiry list
                  </button>
                </div>
              ) : null}

              <div className="form-row">
                {field('Full Name', 'name', { required: true, type: 'text', autoComplete: 'name', placeholder: 'Your full name' })}
                {field('Company Name', 'company', { type: 'text', autoComplete: 'organization', placeholder: 'Company / business name' })}
              </div>
              <div className="form-row">
                {field('Email Address', 'email', { required: true, type: 'email', autoComplete: 'email', placeholder: 'you@company.com' })}
                {field('Contact Number', 'phone', { required: true, type: 'tel', autoComplete: 'tel', placeholder: '+91 …' })}
              </div>

              <div className="form-field">
                <label htmlFor="f-country">Country</label>
                <input
                  id="f-country"
                  value={form.country}
                  onChange={set('country')}
                  autoComplete="country-name"
                  placeholder="Your country"
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="f-product">
                    Product Interested In<span className="req"> *</span>
                  </label>
                  <select id="f-product" value={form.product} onChange={set('product')}>
                    <option value="">Select a product</option>
                    {PRODUCT_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  {errors.product ? <p className="field-error">{errors.product}</p> : null}
                </div>
                <div className="form-field">
                  <label htmlFor="f-buyerType">
                    Buyer Type<span className="req"> *</span>
                  </label>
                  <select id="f-buyerType" value={form.buyerType} onChange={set('buyerType')}>
                    <option value="">Select buyer type</option>
                    {BUYER_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  {errors.buyerType ? <p className="field-error">{errors.buyerType}</p> : null}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="f-quantity">Required Quantity</label>
                <input
                  id="f-quantity"
                  value={form.quantity}
                  onChange={set('quantity')}
                  placeholder="e.g. 500 pieces / 2,000 units — or leave blank"
                />
              </div>

              <div className="form-field">
                <label htmlFor="f-message">Message / Product Requirements</label>
                <textarea
                  id="f-message"
                  rows="4"
                  value={form.message}
                  onChange={set('message')}
                  placeholder="Tell us about sizes, colours, packing, destination or any other requirement…"
                />
              </div>

              {sentVia ? (
                <p className="form-success" role="status">
                  <Icon name="check" size={16} /> Thank you — your enquiry has been prepared
                  {sentVia === 'whatsapp' ? ' and opened in WhatsApp' : ' in your email app'}. Just
                  press send there to deliver it to AKSHARA NOVAA EXIM.
                </p>
              ) : null}

              <div className="form-actions">
                <button type="submit" className="btn btn-gold btn-lg">
                  <Icon name="send" size={17} /> Submit Enquiry
                </button>
                <button type="button" className="btn btn-outline-light" onClick={handleEmail}>
                  <Icon name="mail" size={16} /> Send via Email Instead
                </button>
              </div>
              <p className="form-fineprint">
                Submitting opens WhatsApp (or your email app) with your enquiry pre-filled for
                +91 98817 27354 — nothing is stored on this website. Prefer to talk first? WhatsApp
                us directly anytime.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
