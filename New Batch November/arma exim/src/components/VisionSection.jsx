import '../styles/vision.css';

export default function VisionSection() {
  return (
    <section id="vision" className="vision" aria-labelledby="vision-title">
      <img
        className="vision__bg"
        src="/images/vision.jpg"
        alt="Container terminal with gantry cranes handling cargo at dusk"
        loading="lazy"
        decoding="async"
      />
      <div className="vision__overlay" aria-hidden="true" />

      <div className="container vision__content" data-reveal>
        <span className="vision__eyebrow">Our Vision</span>
        <h2 id="vision-title" className="vision__title">
          Global Trade, <span>Better Tomorrow.</span>
        </h2>
        <div className="vision__rule" aria-hidden="true" />
        <p className="vision__text">
          Our vision is to create meaningful international business connections by bringing diverse
          products and global opportunities together.
        </p>
      </div>
    </section>
  );
}
