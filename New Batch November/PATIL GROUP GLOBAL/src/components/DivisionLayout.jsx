import Reveal from "./Reveal.jsx";

export function preselectDivision(value) {
  try { localStorage.setItem("pgg-division", value); } catch (e) { /* storage unavailable */ }
  try { window.dispatchEvent(new CustomEvent("pgg-division", { detail: value })); } catch (e) { /* ignore */ }
}

export default function DivisionLayout({
  id, eyebrow, title, image, imageAlt, intro, points, ctaLabel, rfqValue, reverse = false, note
}) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <div className={`split ${reverse ? "reverse" : ""}`}>
          <Reveal className="split-media">
            <img src={image} alt={imageAlt} loading="lazy" />
          </Reveal>
          <div className="split-content">
            <Reveal>
              <span className="eyebrow">{eyebrow}</span>
              <h2>{title}</h2>
              <p>{intro}</p>
              <ul className="check-list">
                {points.map((p) => (
                  <li key={p}><span className="tick" aria-hidden="true">✓</span><span>{p}</span></li>
                ))}
              </ul>
              {note ? <p style={{ fontSize: "0.92rem" }}>{note}</p> : null}
              <a
                href="#rfq"
                className="btn btn-green"
                onClick={() => preselectDivision(rfqValue)}
              >
                {ctaLabel}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
