import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import '../styles/Contact.css'

const initialForm = {
  parentName: '',
  email: '',
  phone: '',
  country: '',
  childName: '',
  childAge: '',
  language: '',
  message: '',
}

export default function Contact() {
  useReveal()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })

  const validate = () => {
    const next = {}
    if (!form.parentName.trim()) next.parentName = "Please enter the parent's full name."
    if (!form.email.trim()) next.email = 'Please enter an email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (!form.phone.trim()) next.phone = 'Please enter a contact number or WhatsApp number.'
    else if (form.phone.trim().length < 7) next.phone = 'Please enter a valid contact number.'
    if (!form.country.trim()) next.country = 'Please enter your country.'
    if (!form.childAge.trim()) next.childAge = "Please enter the child's age."
    if (!form.language) next.language = 'Please select a language.'
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setStatus({ type: '', text: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please check the highlighted fields and try again.' })
      return
    }

    const lines = [
      'Hello YOGIRAJ, I would like to enquire about language learning for my child.',
      '',
      `Parent's Name: ${form.parentName}`,
      `Email: ${form.email}`,
      `Contact/WhatsApp: ${form.phone}`,
      `Country: ${form.country}`,
      `Child's Name: ${form.childName || 'Not provided'}`,
      `Child's Age: ${form.childAge}`,
      `Language Interested In: ${form.language}`,
      `Message: ${form.message || 'N/A'}`,
    ]
    const text = encodeURIComponent(lines.join('\n'))
    const url = `https://wa.me/919049118505?text=${text}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setStatus({
      type: 'success',
      text: 'Your enquiry details are ready. WhatsApp has been opened so you can send them directly to YOGIRAJ. You can also use the email or phone options below.',
    })
  }

  return (
    <section className="contact section-tint" id="contact">
      <div className="container">
        <div className="section-header centered reveal">
          <p className="section-label">Contact Us <span className="label-native">| संपर्क करा</span></p>
          <h2 className="section-heading">Let&apos;s Begin Your Child&apos;s <span className="highlight">Language Learning</span> Journey!</h2>
          <p className="section-subtext centered">
            Interested in helping your child learn Hindi or Marathi? Connect with YOGIRAJ to discuss
            language-learning opportunities and get more information.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <div className="contact-card">
              <p className="contact-card-kicker">Get in touch</p>
              <h3 className="contact-card-title">We&apos;d love to hear from you</h3>
              <p className="contact-card-text">
                Reach out to learn more about Hindi and Marathi language learning for your child.
                We warmly welcome enquiries from families, including NRI parents.
              </p>

              <div className="contact-details">
                <div className="contact-detail">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </span>
                  <div>
                    <p className="contact-detail-label">Brand</p>
                    <p className="contact-detail-value">YOGIRAJ</p>
                  </div>
                </div>

                <a className="contact-detail contact-detail-link" href="tel:+919049118505">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </span>
                  <div>
                    <p className="contact-detail-label">Phone</p>
                    <p className="contact-detail-value">+91 9049118505</p>
                  </div>
                </a>

                <a className="contact-detail contact-detail-link" href="https://wa.me/919049118505" target="_blank" rel="noopener noreferrer">
                  <span className="contact-detail-icon contact-detail-icon-wa" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  </span>
                  <div>
                    <p className="contact-detail-label">WhatsApp</p>
                    <p className="contact-detail-value">+91 9049118505</p>
                  </div>
                </a>

                <a className="contact-detail contact-detail-link" href="mailto:yogitarajput853@gmail.com">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </span>
                  <div>
                    <p className="contact-detail-label">Email</p>
                    <p className="contact-detail-value">yogitarajput853@gmail.com</p>
                  </div>
                </a>

                <div className="contact-detail">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                  </span>
                  <div>
                    <p className="contact-detail-label">Address</p>
                    <p className="contact-detail-value">703 B1, Disha Silver Woods Society, Near Harsool T Point, Chhatrapati Sambhajinagar, Maharashtra – 431001.</p>
                  </div>
                </div>
              </div>

              <div className="contact-quick-actions">
                <a className="btn btn-primary contact-wa-btn" href="https://wa.me/919049118505?text=Hello%20YOGIRAJ%2C%20I%20am%20interested%20in%20Hindi%20and%20Marathi%20language%20learning%20for%20my%20child.%20Please%20share%20more%20information%20about%20your%20learning%20services." target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
                <a className="btn btn-outline-blue" href="tel:+919049118505">Call Now</a>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap reveal reveal-delay-1">
            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="form-head">
                <h3 className="form-title">Parent Enquiry Form</h3>
                <p className="form-subtitle">Share a few details and we&apos;ll make it easy to connect.</p>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="parentName">Parent&apos;s Full Name <span className="req">*</span></label>
                  <input id="parentName" name="parentName" type="text" value={form.parentName} onChange={handleChange} className={errors.parentName ? 'error' : ''} placeholder="Enter your full name" autoComplete="name" />
                  <span className="form-error">{errors.parentName || ''}</span>
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address <span className="req">*</span></label>
                  <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={errors.email ? 'error' : ''} placeholder="you@example.com" autoComplete="email" />
                  <span className="form-error">{errors.email || ''}</span>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Contact Number / WhatsApp <span className="req">*</span></label>
                  <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className={errors.phone ? 'error' : ''} placeholder="+91..." autoComplete="tel" />
                  <span className="form-error">{errors.phone || ''}</span>
                </div>
                <div className="form-group">
                  <label htmlFor="country">Country <span className="req">*</span></label>
                  <input id="country" name="country" type="text" value={form.country} onChange={handleChange} className={errors.country ? 'error' : ''} placeholder="Your country" autoComplete="country-name" />
                  <span className="form-error">{errors.country || ''}</span>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="childName">Child&apos;s Name <span className="optional">(Optional)</span></label>
                  <input id="childName" name="childName" type="text" value={form.childName} onChange={handleChange} placeholder="Child's name" />
                  <span className="form-error"></span>
                </div>
                <div className="form-group">
                  <label htmlFor="childAge">Child&apos;s Age <span className="req">*</span></label>
                  <input id="childAge" name="childAge" type="text" value={form.childAge} onChange={handleChange} className={errors.childAge ? 'error' : ''} placeholder="e.g. 6 years" />
                  <span className="form-error">{errors.childAge || ''}</span>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="language">Language Interested In <span className="req">*</span></label>
                <select id="language" name="language" value={form.language} onChange={handleChange} className={errors.language ? 'error' : ''}>
                  <option value="">Select a language</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Marathi">Marathi</option>
                  <option value="Both Hindi and Marathi">Both (Hindi &amp; Marathi)</option>
                </select>
                <span className="form-error">{errors.language || ''}</span>
              </div>

              <div className="form-group">
                <label htmlFor="message">Additional Message</label>
                <textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder="Tell us a little about what you're looking for..." rows="4"></textarea>
                <span className="form-error"></span>
              </div>

              {status.text && (
                <div className={`form-status form-status-${status.type}`} role="status" aria-live="polite">
                  {status.text}
                </div>
              )}

              <button type="submit" className="btn btn-primary form-submit">
                Enquire About Learning
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>

              <p className="form-note">
                This form opens WhatsApp with your enquiry details so you can send them directly. No information is stored on this website.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
