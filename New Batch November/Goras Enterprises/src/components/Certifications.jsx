import { useRef, useState } from 'react';
import { complianceStandards, certificationsContent } from '../data/sections.js';
import useReveal from '../hooks/useReveal.js';
import { Award, UploadCloud } from 'lucide-react';
import '../styles/Certifications.css';

export default function Certifications() {
  const ref = useReveal();
  const fileInput = useRef(null);
  const [files, setFiles] = useState([]);

  const handleFiles = (event) => {
    const picked = Array.from(event.target.files || []);
    if (picked.length) setFiles((prev) => [...prev, ...picked]);
    event.target.value = '';
  };

  return (
    <section id="certificates" className="section section--white certifications" ref={ref}>
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow">Certificates &amp; Compliance</span>
          <h2>{certificationsContent.title}</h2>
          <p>{certificationsContent.lead}</p>
        </div>

        <div className="certifications__grid">
          <div className="certification-cards" data-reveal>
            {complianceStandards.map((standard) => (
              <div key={standard} className="certification-card">
                <span className="certification-card__icon" aria-hidden="true">
                  <Award size={22} />
                </span>
                <div>
                  <h3>{standard}</h3>
                  <p>Buyer requirement / sourcing compliance standard.</p>
                </div>
              </div>
            ))}
          </div>

          <div className="certification-upload" data-reveal style={{ '--reveal-delay': '0.12s' }}>
            <h3>Certificate documentation</h3>
            <p>
              Genuine certificates can be uploaded here. Files are listed locally and will be
              verified against the sourcing brief before publication.
            </p>

            <input
              ref={fileInput}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              multiple
              className="certification-upload__input"
              onChange={handleFiles}
              aria-label="Upload certificate files"
            />

            <button
              type="button"
              className="btn btn--soft btn--sm"
              onClick={() => fileInput.current?.click()}
            >
              <UploadCloud size={16} aria-hidden="true" />
              Upload Certificate
            </button>

            {files.length > 0 && (
              <ul className="certification-upload__list">
                {files.map((file, i) => (
                  <li key={`${file.name}-${i}`}>{file.name}</li>
                ))}
              </ul>
            )}

            <p className="certification-upload__note">
              Status: Pending verification. No certificates are claimed to be held by Goras
              Enterprises until genuine documents are reviewed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
