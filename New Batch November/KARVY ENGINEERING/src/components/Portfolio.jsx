import { useState, useEffect, useCallback } from 'react'

const galleryItems = [
  {
    src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80',
    thumb: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
    alt: 'Precision engineering components being inspected in a workshop',
    title: 'Precision Components',
    category: 'Pharma Machinery',
    size: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1400&q=80',
    thumb: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=900&q=80',
    alt: 'Industrial machinery operating in a manufacturing plant',
    title: 'Industrial Machinery',
    category: 'Equipment & Assemblies',
    size: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=80',
    thumb: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
    alt: 'Electrical switchgear and control panel components',
    title: 'Electrical & Control Panels',
    category: 'Electrical Products',
    size: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1400&q=80',
    thumb: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80',
    alt: 'Metal fabrication and welding work on stainless steel components',
    title: 'Stainless Steel Fabrication',
    category: 'Fabricated Products',
    size: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80',
    thumb: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80',
    alt: 'Industrial manufacturing process with sparks in a factory',
    title: 'Manufacturing Excellence',
    category: 'Industrial Engineering',
    size: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80',
    thumb: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80',
    alt: 'Industrial electrical power and wiring infrastructure',
    title: 'Power & Wiring Solutions',
    category: 'Cables & Wiring',
    size: 'normal',
  },
]

function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(null)

  const closeLightbox = useCallback(() => setActiveIndex(null), [])

  const showPrev = useCallback((e) => {
    e?.stopPropagation()
    setActiveIndex((i) => (i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length))
  }, [])

  const showNext = useCallback((e) => {
    e?.stopPropagation()
    setActiveIndex((i) => (i === null ? null : (i + 1) % galleryItems.length))
  }, [])

  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [activeIndex, closeLightbox, showPrev, showNext])

  return (
    <section className="section section--white portfolio" id="portfolio" aria-labelledby="portfolio-heading">
      <div className="container">
        <div className="section__header section__header--row reveal">
          <div>
            <p className="section__eyebrow">
              <span className="section__eyebrow-line" aria-hidden="true" />
              Our Portfolio
            </p>
            <h2 className="section__heading" id="portfolio-heading">
              Engineering Work That <span className="text-accent">Speaks Quality</span>
            </h2>
          </div>
          <p className="section__lead section__lead--right">
            A glimpse of the machinery, components, and engineering environments we support
            through our products and solutions.
          </p>
        </div>

        <div className="portfolio__grid">
          {galleryItems.map((item, index) => (
            <button
              type="button"
              className={`portfolio__item portfolio__item--${item.size} reveal`}
              key={item.title}
              onClick={() => setActiveIndex(index)}
              aria-label={`Open image: ${item.title}`}
            >
              <img
                src={item.thumb}
                alt={item.alt}
                className="portfolio__image"
                loading="lazy"
                decoding="async"
              />
              <div className="portfolio__overlay">
                <span className="portfolio__category">{item.category}</span>
                <span className="portfolio__title">{item.title}</span>
                <span className="portfolio__zoom" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M16 16l4.2 4.2M11 8v6M8 11h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={closeLightbox}>
          <button type="button" className="lightbox__close" onClick={closeLightbox} aria-label="Close preview">
            <svg viewBox="0 0 24 24" fill="none" width="24" height="24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={showPrev} aria-label="Previous image">
            <svg viewBox="0 0 24 24" fill="none" width="24" height="24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryItems[activeIndex].src}
              alt={galleryItems[activeIndex].alt}
              className="lightbox__image"
            />
            <figcaption className="lightbox__caption">
              <span className="lightbox__caption-category">{galleryItems[activeIndex].category}</span>
              <span className="lightbox__caption-title">{galleryItems[activeIndex].title}</span>
              <span className="lightbox__caption-count">{activeIndex + 1} / {galleryItems.length}</span>
            </figcaption>
          </figure>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={showNext} aria-label="Next image">
            <svg viewBox="0 0 24 24" fill="none" width="24" height="24" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      )}
    </section>
  )
}

export default Portfolio
