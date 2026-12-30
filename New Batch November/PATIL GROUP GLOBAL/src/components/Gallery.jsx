import { useCallback, useEffect, useMemo, useState } from "react";
import Reveal from "./Reveal.jsx";
import { GALLERY } from "../images.js";

const FILTERS = [
  { key: "all", label: "All Divisions" },
  { key: "agriculture", label: "Agricultural Products" },
  { key: "engineering", label: "Engineering Products" },
  { key: "handicrafts", label: "Handicrafts" },
  { key: "yoga", label: "Yoga & Wellness" },
  { key: "consulting", label: "Professional Consulting" }
];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visible = useMemo(
    () => (filter === "all" ? GALLERY : GALLERY.filter((g) => g.divisionKey === filter)),
    [filter]
  );

  const close = useCallback(() => setLightboxIndex(null), []);
  const step = useCallback(
    (dir) => {
      setLightboxIndex((prev) => {
        if (prev === null) return prev;
        const next = prev + dir;
        if (next < 0) return visible.length - 1;
        if (next >= visible.length) return 0;
        return next;
      });
    },
    [visible.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, close, step]);

  const current = lightboxIndex !== null ? visible[lightboxIndex] : null;

  return (
    <section className="section" id="gallery">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">Gallery</span>
          <h2>A Glimpse of Our World</h2>
          <p>Imagery from across our divisions — agriculture, engineering, handicrafts, wellness and consulting. Click any image to view it larger.</p>
        </Reveal>

        <div className="gallery-filters" role="group" aria-label="Filter gallery by division">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`filter-btn ${filter === f.key ? "active" : ""}`}
              onClick={() => { setFilter(f.key); setLightboxIndex(null); }}
              aria-pressed={filter === f.key}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {visible.map((g, i) => (
            <button
              key={g.src}
              type="button"
              className="gallery-item"
              onClick={() => setLightboxIndex(i)}
              aria-label={`View larger: ${g.caption}`}
            >
              <img src={g.src} alt={g.alt} loading="lazy" />
              <span className="gallery-caption">
                <span className="g-div">{g.division}</span>
                <br />
                <span className="g-cap">{g.caption}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.caption} onClick={close}>
          <span className="lb-count">{lightboxIndex + 1} / {visible.length}</span>
          <button type="button" className="lb-btn lb-close" onClick={close} aria-label="Close">✕</button>
          <button
            type="button"
            className="lb-btn lb-prev"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Previous image"
          >
            ‹
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt} />
            <figcaption>
              <span className="g-div">{current.division}</span>
              {current.caption}
            </figcaption>
          </figure>
          <button
            type="button"
            className="lb-btn lb-next"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
