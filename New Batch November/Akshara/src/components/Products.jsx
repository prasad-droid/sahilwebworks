import { useEffect, useMemo, useState } from 'react'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { whatsappLink } from '../data/site'
import Reveal, { SectionHeading } from './Reveal'
import Icon from './Icons'

const FILTERS = [
  { id: 'all', label: 'All Products' },
  { id: 'towels', label: 'Terry Towels' },
  { id: 'garments', label: 'Ladies Garments' },
]

export default function Products({ enquiryItems, onAddToEnquiry, onOpenEnquiry }) {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [modalQty, setModalQty] = useState('')

  const visible = useMemo(
    () => (filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter]
  )

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selected])

  const openProduct = (p) => {
    setSelected(p)
    setModalQty(enquiryItems[p.id] ? String(enquiryItems[p.id]) : '')
  }

  const enquireMessage = (p, qty) =>
    `Hello AKSHARA NOVAA EXIM, I am interested in "${p.name}" (${CATEGORIES[p.category].label}).\n` +
    (qty ? `Required quantity: ${qty}\n` : '') +
    'Please share your product catalogue, pricing and business details.'

  return (
    <section id="products" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Services / Products · सेवा / उत्पादने"
          title="Explore Our Products"
          text="Discover our range of textile products, carefully presented for domestic and international business buyers."
        />

        {/* Two category showcases */}
        <div className="category-showcase">
          {Object.values(CATEGORIES).map((cat, i) => (
            <Reveal key={cat.id} delay={i * 120} className="category-card">
              <img
                src={cat.image}
                alt={cat.id === 'towels' ? 'Folded striped terry towels' : 'Ladies garments on a boutique rail'}
                width="900"
                height="560"
                loading="lazy"
              />
              <div className="category-card-body">
                <span className="category-chip">{cat.label}</span>
                <h3>{cat.heading}</h3>
                <p>{cat.description}</p>
                <button
                  type="button"
                  className="btn btn-teal btn-sm"
                  onClick={() => setFilter(cat.id)}
                >
                  View {cat.label} <Icon name="arrow" size={15} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Filter */}
        <div className="filter-bar" role="tablist" aria-label="Filter products by category">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-btn${filter === f.id ? ' is-active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="product-grid">
          {visible.map((p, i) => {
            const inList = Boolean(enquiryItems[p.id])
            return (
              <Reveal key={p.id} delay={(i % 3) * 90}>
                <article className="product-card">
                  <button
                    type="button"
                    className="product-media"
                    onClick={() => openProduct(p)}
                    aria-label={`View details of ${p.name}`}
                  >
                    <img src={p.image} alt={p.imageAlt} width="800" height="620" loading="lazy" />
                    <span className="product-media-cat">{CATEGORIES[p.category].label}</span>
                    {inList ? (
                      <span className="product-media-added">
                        <Icon name="check" size={14} /> In enquiry list
                      </span>
                    ) : null}
                  </button>
                  <div className="product-body">
                    <span className="product-cat">{CATEGORIES[p.category].label}</span>
                    <h3>
                      <button type="button" className="product-title-btn" onClick={() => openProduct(p)}>
                        {p.name}
                      </button>
                    </h3>
                    <p>{p.short}</p>
                    <div className="product-actions">
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => openProduct(p)}>
                        Product Details
                      </button>
                      <a
                        className="btn btn-gold btn-sm"
                        href={whatsappLink(enquireMessage(p))}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Icon name="whatsapp" size={15} /> Enquire Now
                      </a>
                      <button
                        type="button"
                        className={`btn btn-sm ${inList ? 'btn-teal' : 'btn-ghost'}`}
                        onClick={() => (inList ? onOpenEnquiry() : onAddToEnquiry(p.id, ''))}
                      >
                        <Icon name="cart" size={15} /> {inList ? 'View Enquiry List' : 'Add to Enquiry'}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <p className="catalogue-note">
          Product specifications, colours, sizes and pricing are shared on enquiry until confirmed by
          AKSHARA NOVAA EXIM. Garment visuals marked as catalogue imagery will be replaced with actual
          product photographs as they are supplied.
        </p>
      </div>

      {/* Product detail modal */}
      {selected ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={() => setSelected(null)}
        >
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close product details"
            >
              <Icon name="close" size={20} />
            </button>
            <div className="product-modal-media">
              <img src={selected.image} alt={selected.imageAlt} width="900" height="700" />
            </div>
            <div className="product-modal-body">
              <span className="product-cat">{CATEGORIES[selected.category].label}</span>
              <h3>{selected.name}</h3>
              <p>{selected.description}</p>

              {selected.specs.length > 0 ? (
                <ul className="spec-list">
                  {selected.specs.map((s) => (
                    <li key={s.label}>
                      <strong>{s.label}:</strong> {s.value}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="spec-note">
                  <Icon name="check" size={15} /> Specifications shared on enquiry — no details are
                  published until confirmed by the company.
                </p>
              )}

              <label className="qty-label" htmlFor="modal-qty">
                Required quantity <span>(for enquiry)</span>
              </label>
              <input
                id="modal-qty"
                className="qty-input"
                type="text"
                inputMode="text"
                placeholder="e.g. 500 pieces / 200 dozen"
                value={modalQty}
                onChange={(e) => setModalQty(e.target.value)}
              />

              <div className="product-modal-actions">
                <button
                  type="button"
                  className="btn btn-teal"
                  onClick={() => {
                    onAddToEnquiry(selected.id, modalQty)
                    setSelected(null)
                    onOpenEnquiry()
                  }}
                >
                  <Icon name="cart" size={16} /> Add to Enquiry List
                </button>
                <a
                  className="btn btn-gold"
                  href={whatsappLink(enquireMessage(selected, modalQty))}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="whatsapp" size={16} /> Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
