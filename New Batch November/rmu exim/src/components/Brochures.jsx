import { brochures } from '../data/brochures';
import './Brochures.css';

export default function Brochures() {
  const handleNav = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="brochures section" id="brochures" aria-labelledby="brochures-heading">
      <div className="container">
        <div className="brochures-layout">
          <div className="brochures-intro reveal">
            <p className="section-label">Downloads</p>
            <h2 className="section-heading" id="brochures-heading">
              Product Brochures <span className="gold">&amp; Downloads</span>
            </h2>
            <p className="section-desc">
              Explore product information and business documents from RMU EXIM LLP. Brochures and catalogues will be
              available here for viewing and download as they are shared by the company.
            </p>
            <div className="brochures-points">
              <div className="brochures-point">
                <span className="brochures-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>
                </span>
                <span>Product catalogues &amp; specifications</span>
              </div>
              <div className="brochures-point">
                <span className="brochures-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>
                </span>
                <span>Downloadable PDF documents</span>
              </div>
              <div className="brochures-point">
                <span className="brochures-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>
                </span>
                <span>Updated as new products are added</span>
              </div>
            </div>
            <a className="btn btn-primary" href="#contact" onClick={(e) => handleNav(e, 'contact')}>
              Request Product Information
            </a>
          </div>

          <div className="brochures-content reveal reveal-delay-1">
            {brochures.length > 0 ? (
              <div className="brochures-grid">
                {brochures.map((item) => (
                  <article className="brochure-card" key={item.id}>
                    <div className="brochure-cover">
                      {item.cover ? (
                        <img src={item.cover} alt={`${item.title} cover`} />
                      ) : (
                        <div className="brochure-cover-placeholder">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                            <path d="M14 2v6h6M16 13H8M16 17H8"/>
                          </svg>
                          <span>PDF</span>
                        </div>
                      )}
                    </div>
                    <div className="brochure-body">
                      <p className="brochure-type">Document</p>
                      <h3 className="brochure-title">{item.title}</h3>
                      <p className="brochure-desc">{item.description}</p>
                      <div className="brochure-actions">
                        <a className="btn btn-outline-navy btn-sm" href={item.file} target="_blank" rel="noopener noreferrer">
                          View Brochure
                        </a>
                        <a className="btn btn-primary btn-sm" href={item.file} download>
                          Download
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="brochures-empty">
                <div className="brochures-empty-card">
                  <div className="brochures-empty-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <path d="M14 2v6h6"/>
                      <path d="M12 18v-6"/>
                      <path d="M9 15l3 3 3-3"/>
                    </svg>
                  </div>
                  <p className="brochures-empty-label">Brochure Library</p>
                  <h3 className="brochures-empty-title">Product brochures will be available here soon</h3>
                  <p className="brochures-empty-text">
                    RMU EXIM LLP will add official product brochures, catalogues and business documents to this section.
                    In the meantime, please contact us to request product information for your business requirements.
                  </p>
                  <div className="brochures-empty-actions">
                    <a className="btn btn-primary btn-sm" href="#contact" onClick={(e) => handleNav(e, 'contact')}>
                      Request Information
                    </a>
                    <a
                      className="btn btn-outline-navy btn-sm"
                      href="https://wa.me/919082200680?text=Hello%20RMU%20EXIM%20LLP%2C%20I%20would%20like%20to%20request%20your%20product%20brochure%20and%20business%20information."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Request on WhatsApp
                    </a>
                  </div>
                  <p className="brochures-empty-note">No brochure files are displayed until official documents are provided.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
