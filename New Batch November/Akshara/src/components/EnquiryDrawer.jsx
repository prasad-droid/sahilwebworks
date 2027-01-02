import { useEffect } from 'react'
import { PRODUCTS, CATEGORIES } from '../data/products'
import { whatsappLink } from '../data/site'
import Icon from './Icons'

export default function EnquiryDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  onGoToContact,
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const entries = Object.entries(items)
    .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id), qty }))
    .filter((x) => x.product)

  const whatsappMessage = () =>
    [
      'Hello AKSHARA NOVAA EXIM, I would like to enquire about:',
      '',
      ...entries.map(
        (x) => `• ${x.product.name} (${CATEGORIES[x.product.category].label})${x.qty ? ` — Required quantity: ${x.qty}` : ''}`
      ),
      '',
      'Please share your product catalogue, pricing and business details.',
    ].join('\n')

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="enquiry-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your enquiry list"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <h3>
            <Icon name="cart" size={19} /> Your Enquiry List
            {entries.length ? <span className="count-badge count-badge--inline">{entries.length}</span> : null}
          </h3>
          <button type="button" className="modal-close modal-close--static" onClick={onClose} aria-label="Close enquiry list">
            <Icon name="close" size={20} />
          </button>
        </div>

        {entries.length === 0 ? (
          <div className="drawer-empty">
            <Icon name="cart" size={34} />
            <p>
              Your enquiry list is empty. Browse Terry Towels and Ladies Garments and add products
              you are interested in — then send one combined enquiry.
            </p>
            <button type="button" className="btn btn-teal" onClick={onGoToContact}>
              Browse Products
            </button>
          </div>
        ) : (
          <>
            <ul className="drawer-items">
              {entries.map(({ product, qty }) => (
                <li key={product.id} className="drawer-item">
                  <img src={product.image} alt="" width="72" height="56" loading="lazy" />
                  <div className="drawer-item-main">
                    <strong>{product.name}</strong>
                    <small>{CATEGORIES[product.category].label}</small>
                    <input
                      type="text"
                      aria-label={`Required quantity for ${product.name}`}
                      placeholder="Required quantity (optional)"
                      value={qty || ''}
                      onChange={(e) => onUpdateQty(product.id, e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    className="drawer-remove"
                    onClick={() => onRemove(product.id)}
                    aria-label={`Remove ${product.name} from enquiry list`}
                  >
                    <Icon name="close" size={16} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="drawer-actions">
              <a
                className="btn btn-gold btn-block"
                href={whatsappLink(whatsappMessage())}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" size={17} /> Send Enquiry on WhatsApp
              </a>
              <button type="button" className="btn btn-teal btn-block" onClick={onGoToContact}>
                Complete the Enquiry Form
              </button>
              <button type="button" className="link-btn" onClick={onClear}>
                Clear enquiry list
              </button>
            </div>
            <p className="drawer-note">
              No payment or checkout — this is a bulk business enquiry. Pricing and terms are shared
              by AKSHARA NOVAA EXIM in reply.
            </p>
          </>
        )}
      </aside>
    </div>
  )
}
