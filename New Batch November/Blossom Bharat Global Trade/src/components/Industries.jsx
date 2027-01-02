import React from 'react';
import Reveal from './Reveal';
import Icon from './Icons';
import { INDUSTRIES } from '../data/content';

export default function Industries() {
  return (
    <section id="industries" className="section industries">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow-line" aria-hidden="true" /> Industry Applications
          </p>
          <h2>Serving Diverse Industry Requirements</h2>
          <p className="section-lead">
            Our spices, dehydrated products and traditional Indian items are relevant to a wide range
            of industries and buyers — each requirement is confirmed against agreed specifications.
          </p>
        </Reveal>

        <div className="card-grid card-grid--3">
          {INDUSTRIES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 90}>
              <article className="info-card">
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
