import { ASSETS } from '../data/assets.js';
import { whyChooseUs } from '../data/sections.js';
import useReveal from '../hooks/useReveal.js';
import '../styles/WhyChooseUs.css';

const ICONS = {
  paw: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      <ellipse cx="7.5" cy="6.5" rx="2.4" ry="3.1" />
      <ellipse cx="12.4" cy="4.9" rx="2.4" ry="3.1" />
      <ellipse cx="17" cy="7" rx="2.4" ry="3.1" />
      <ellipse cx="18.7" cy="12.3" rx="2.2" ry="2.8" />
      <path d="M12.3 11c3.3 0 6.2 2.6 6.2 5.4s-2.6 4-6.2 4-6.2-1.2-6.2-4S9 11 12.3 11Z" />
    </svg>
  ),
  bag: (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5.2 7.8h13.6l-1.1 12.4H6.3L5.2 7.8Z" />
      <path d="M9 7.8V6.4a3 3 0 0 1 6 0v1.4" strokeLinecap="round" />
      <path d="M9.6 11.6h4.8" strokeLinecap="round" />
    </svg>
  ),
  chat: (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 12.6c0 3.6-3.6 6.5-8 6.5-.9 0-1.8-.12-2.6-.35L4.6 20.6l1.3-3.6C4.6 15.7 4 14.2 4 12.6 4 9 7.6 6.1 12 6.1s8 2.9 8 6.5Z" />
      <path d="M8.8 12.4h.01M12 12.4h.01M15.2 12.4h.01" strokeLinecap="round" strokeWidth="2.2" />
    </svg>
  ),
  map: (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-6.6-5-6.6-10.2A6.6 6.6 0 0 1 12 4.2a6.6 6.6 0 0 1 6.6 6.6C18.6 16 12 21 12 21Z" />
      <circle cx="12" cy="10.6" r="2.5" />
    </svg>
  ),
};

export default function WhyChooseUs() {
  const ref = useReveal();

  return (
    <section id="why-us" className="section section--white why" ref={ref}>
      <div className="container">
        <div className="why__grid">
          <div className="section-head why__head" data-reveal>
            <span className="eyebrow">Why Choose Us</span>
            <h2>Shopping for pet products should feel easy.</h2>
            <p>
              We keep the experience simple — useful pet products, clear information and a team
              you can reach whenever you need us.
            </p>

            <figure className="why__figure">
              <img
                src={ASSETS.petsTogether}
                alt="A cat and dog resting together outdoors"
                width="640"
                height="420"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <ul className="why__cards">
            {whyChooseUs.map((item, i) => (
              <li
                key={item.id}
                className="why__card"
                data-reveal
                style={{ '--reveal-delay': `${i * 0.09}s` }}
              >
                <span className="why__icon">{ICONS[item.icon]}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="why__index" aria-hidden="true">
                  0{i + 1}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
