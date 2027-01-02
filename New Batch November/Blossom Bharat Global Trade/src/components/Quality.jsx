import React from 'react';
import Reveal from './Reveal';
import Icon from './Icons';
import { QUALITY_POINTS } from '../data/content';

export default function Quality() {
  return (
    <section id="quality" className="section quality" aria-label="Quality commitment">
      <div className="container">
        <Reveal className="section-head section-head--light">
          <p className="eyebrow eyebrow--center eyebrow--gold">
            <span className="eyebrow-line" aria-hidden="true" /> Quality Commitment
          </p>
          <h2>Quality and Reliability in Every Trade</h2>
          <p className="section-lead">
            At Blossom Bharat Global Trade, quality-conscious sourcing and buyer satisfaction are
            important parts of our business approach.
          </p>
        </Reveal>

        <div className="card-grid card-grid--3">
          {QUALITY_POINTS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 90}>
              <article className="quality-card">
                <span className="quality-icon" aria-hidden="true">
                  <Icon name={item.icon} size={26} />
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
