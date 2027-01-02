import React from 'react';
import Reveal from './Reveal';
import Icon from './Icons';
import { WHY_US } from '../data/content';

export default function WhyUs() {
  return (
    <section id="why-us" className="section why-us">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow-line" aria-hidden="true" /> Why Choose Us
          </p>
          <h2>Growing Together Through Global Trade</h2>
        </Reveal>

        <div className="card-grid card-grid--4">
          {WHY_US.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 80}>
              <article className="info-card info-card--compact">
                <span className="info-icon" aria-hidden="true">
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
