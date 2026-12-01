import { useEffect, useState } from "react";
import PageHero from "../components/PageHero";
import useReveal from "../components/useReveal";
import { Section, useSite } from "../store/SiteContext";
import QuoteCTA from "../components/QuoteCTA";
import "../styles/certificationsPage.css";

// ==========================================================================
// CERTIFICATIONS PAGE
// Cards loop automatically like a marquee. The list is repeated six times
// and the track is translated by -50%, so the second half mirrors the first
// and the loop is seamless (three copies per half keeps it wider than any
// viewport). Hovering or focusing pauses the track.
//
// Only the first group of cards is exposed to assistive tech and the tab
// order; the repeated copies are visual duplicates.
//
// This page uses its own admin-controlled document list
// (pages.certifications.documents) and is deliberately NOT linked to the
// homepage logo strip. Heading, text, images and download buttons are all
// editable in Admin Panel > Website Content > Certifications Page.
// Download documents live in public/certificates/ or can be a full URL.
// ==========================================================================

const COPIES = 6;

export default function CertificationsPage() {
  useReveal();
  const { content } = useSite();
  const page = content?.pages?.certifications || {};
  const hero = page.hero || {};
  const quality = page.quality || {};
  const safety = page.safety || {};

  // Image viewer — lets visitors inspect a certificate without downloading it.
  const [viewer, setViewer] = useState(null);
  const [zoom, setZoom] = useState(1);

  const openViewer = (cert) => {
    if (!cert.image) return;
    setZoom(1);
    setViewer({ src: cert.image, name: cert.name });
  };

  const changeZoom = (delta) =>
    setZoom((current) =>
      Math.min(4, Math.max(1, Math.round((current + delta) * 10) / 10))
    );

  useEffect(() => {
    if (!viewer) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setViewer(null);
      if (event.key === "+" || event.key === "=") changeZoom(0.5);
      if (event.key === "-" || event.key === "_") changeZoom(-0.5);
      if (event.key === "0") setZoom(1);
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [viewer]);

  // Independent from content.certifications.items (homepage logo slider).
  const documents = page.documents || [];
  const base = documents.filter((cert) => cert.name || cert.image);
  const loop = Array.from({ length: COPIES }, () => base)
    .flat()
    .map((cert, i) => ({
      ...cert,
      key: `${cert.name}-${i}`,
      isClone: i >= base.length,
    }));

  const fileHref = (file) => {
    const value = String(file || "").trim();
    if (!value) return "";
    return /^(https?:|\/|data:|#)/i.test(value)
      ? value
      : `${import.meta.env.BASE_URL}${value}`;
  };

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        intro={hero.intro}
        crumbs={[{ label: "Certifications" }]}
      />

      <section className="certs-page section-pad">
        <div className="container">
          <p className="certs-page__intro">{page.intro}</p>
        </div>

        {base.length > 0 && (
          <div className="certs-page__marquee">
            <ul className="certs-page__track">
              {loop.map((cert) => (
                <li
                  key={cert.key}
                  className={`certs-page__item${cert.isClone ? " certs-page__item--clone" : ""}`}
                  aria-hidden={cert.isClone || undefined}
                >
                  <div className="certs-page__sheet">
                    {cert.image && (
                      <button
                        type="button"
                        className="certs-page__image-btn"
                        onClick={() => openViewer(cert)}
                        tabIndex={cert.isClone ? -1 : undefined}
                        aria-label={`View ${cert.name} certificate image`}
                      >
                        <img src={cert.image} alt={`${cert.name} document`} loading="lazy" />
                        <span className="certs-page__zoom-hint" aria-hidden="true">
                          Click to zoom
                        </span>
                      </button>
                    )}
                  </div>
                  <h2 className="certs-page__name">{cert.name}</h2>
                  <p className="certs-page__desc">{cert.description}</p>
                  {cert.file && (
                    <a
                      className="certs-page__download"
                      href={fileHref(cert.file)}
                      download={cert.downloadName}
                      tabIndex={cert.isClone ? -1 : undefined}
                    >
                      {cert.downloadLabel || page.downloadLabel || "Download Certificate"}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                      </svg>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="cert-quality section-pad">
        <div className="container cert-quality__grid">
          <article className="cert-quality__card reveal">
            <span className="cert-quality__icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 3h6a1 1 0 0 1 1 1v2H8V4a1 1 0 0 1 1-1Z" />
                <path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                <path d="m9 13 2 2 4-4" />
              </svg>
            </span>
            <h2 className="cert-quality__title">{quality.title}</h2>
            <p className="cert-quality__lead">{quality.lead}</p>

            <ul className="cert-quality__steps">
              {(quality.items || []).map((step, i) => (
                <li key={`${step}-${i}`}>
                  <span className="cert-quality__check" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </span>
                  {step}
                </li>
              ))}
            </ul>

            <p className="cert-quality__text">{quality.text}</p>
          </article>

          <article className="cert-quality__card cert-quality__card--safety reveal">
            <span className="cert-quality__icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h2 className="cert-quality__title">{safety.title}</h2>
            {(safety.paragraphs || []).map((para, i) => (
              <p className="cert-quality__text" key={i}>{para}</p>
            ))}
          </article>
        </div>
      </section>

      <Section id="quoteCta"><QuoteCTA /></Section>

      {viewer && (
        <div
          className="cert-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`${viewer.name} certificate viewer`}
          onClick={() => setViewer(null)}
        >
          <div
            className="cert-viewer__inner"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cert-viewer__bar">
              <h2 className="cert-viewer__title">{viewer.name}</h2>
              <div className="cert-viewer__controls">
                <button
                  type="button"
                  onClick={() => changeZoom(-0.5)}
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                >
                  −
                </button>
                <span className="cert-viewer__level" aria-live="polite">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => changeZoom(0.5)}
                  disabled={zoom >= 4}
                  aria-label="Zoom in"
                >
                  +
                </button>
                <button type="button" onClick={() => setZoom(1)}>
                  Reset
                </button>
                <button
                  type="button"
                  className="cert-viewer__close"
                  onClick={() => setViewer(null)}
                  aria-label="Close viewer"
                  autoFocus
                >
                  ×
                </button>
              </div>
            </div>

            <div className="cert-viewer__stage">
              <img
                src={viewer.src}
                alt={`${viewer.name} certificate`}
                style={{ width: `${zoom * 100}%` }}
              />
            </div>
            <p className="cert-viewer__hint">
              Use the buttons to zoom, or press Esc to close.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
