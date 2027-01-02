import React from 'react';
import Reveal from './Reveal';
import Icon from './Icons';
import { SERVICES } from '../data/content';

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow-line" aria-hidden="true" /> Merchant Export Services
          </p>
          <h2>Your Partner in Indian Product Sourcing and Export</h2>
          <p className="section-lead">
            We aim to simplify product sourcing and trading by connecting buyers with suitable Indian
            products through professional coordination and customer-focused business practices.
          </p>
        </Reveal>

        <div className="card-grid card-grid--3">
          {SERVICES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 90}>
              <article className="info-card info-card--service">
                <span className="info-icon" aria-hidden="true">
                  <Icon name={item.icon} size={28} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
