import React from 'react';
import Reveal from './Reveal';
import Icon from './Icons';
import { CREDENTIALS } from '../data/content';

/* Only verified credentials are shown (documents on file, linked below).
   No other registrations are claimed. Additional credentials can be
   shared with buyers upon request. */
export default function Credentials() {
  return (
    <section id="credentials" className="section credentials">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow-line" aria-hidden="true" /> Certifications &amp; Credentials
          </p>
          <h2>Certifications and Business Credentials</h2>
          <p className="section-lead">
            Our verified business registrations. Select any document to view the official certificate
            (PDF). Further credentials can be shared upon request.
          </p>
        </Reveal>

        <div className="card-grid card-grid--3">
          {CREDENTIALS.map((cred, i) => (
            <Reveal key={cred.title} delay={i * 100}>
              <article className="cred-card">
                <span className="cred-icon" aria-hidden="true">
                  <Icon name="doc" size={30} />
                </span>
                <h3>{cred.title}</h3>
                <p className="cred-issuer">{cred.issuer}</p>
                <p className="cred-detail">{cred.detail}</p>
                <p className="cred-note">{cred.note}</p>
                <a
                  className="btn btn-outline-dark btn-sm"
                  href={cred.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${cred.title} certificate (PDF)`}
                >
                  View Certificate
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="photo-note">
            Our business credentials can be shared upon request. Any additional registrations or
            certifications applicable to your requirement will be confirmed transparently during
            enquiry.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
