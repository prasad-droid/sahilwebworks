import { useEffect, useState } from 'react'
import { GALLERY_IMAGES } from '../data/products'
import { CATEGORIES } from '../data/products'
import Reveal, { SectionHeading } from './Reveal'
import Icon from './Icons'

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null) // index into filtered list

  const visible =
    filter === 'all' ? GALLERY_IMAGES : GALLERY_IMAGES.filter((g) => g.category === filter)

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox((v) => (v + 1) % visible.length)
      if (e.key === 'ArrowLeft') setLightbox((v) => (v - 1 + visible.length) % visible.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, visible.length])

  const current = lightbox !== null ? visible[lightbox] : null

  return (
    <section id="gallery" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow="Product Gallery"
          title="Our Product Collection"
          text="A closer look at our Terry Towels and Ladies Garments — tap any image to view it larger."
        />

        <div className="filter-bar filter-bar--center">
          {[['all', 'All Images'], ['towels', 'Terry Towels'], ['garments', 'Ladies Garments']].map(
            ([id, label]) => (
              <button
                key={id}
                type="button"
                className={`filter-btn${filter === id ? ' is-active' : ''}`}
                onClick={() => {
                  setFilter(id)
                  setLightbox(null)
                }}
              >
                {label}
              </button>
            )
          )}
        </div>

        <div className="gallery-grid">
          {visible.map((img, i) => (
            <Reveal key={img.src + img.title} delay={(i % 4) * 70}>
              <button
                type="button"
                className={`gallery-item gallery-item--${i % 5 === 0 ? 'wide' : 'std'}`}
                onClick={() => setLightbox(i)}
                aria-label={`View larger image: ${img.title}`}
              >
                <img src={img.src} alt={img.alt} width="900" height="680" loading="lazy" />
                <span className="gallery-overlay">
                  <strong>{img.title}</strong>
                  <small>{CATEGORIES[img.category].label}</small>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {current ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setLightbox(null)}
        >
          <button type="button" className="lightbox-close" aria-label="Close image viewer">
            <Icon name="close" size={22} />
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-nav--prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((lightbox - 1 + visible.length) % visible.length)
            }}
          >
            ‹
          </button>
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt} width="1400" height="1050" />
            <figcaption>
              <strong>{current.title}</strong>
              <span>
                {CATEGORIES[current.category].label} · {lightbox + 1} / {visible.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-nav lightbox-nav--next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((lightbox + 1) % visible.length)
            }}
          >
            ›
          </button>
        </div>
      ) : null}
    </section>
  )
}
