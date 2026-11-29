import { ArrowUpRight, Compass, Target } from 'lucide-react';

export default function VisionAmbition() {
  return (
    <section id="vision" className="vision" aria-labelledby="vision-title">
      <img
        className="vision__background"
        src="/images/vision-farm.webp"
        alt="A farmer harvesting rice in an Indian paddy field"
        loading="lazy"
      />
      <div className="vision__overlay" aria-hidden="true" />

      <div className="container vision__inner">
        <article className="vision__block" data-reveal>
          <p className="eyebrow">
            <Compass size={15} /> Our Vision
          </p>
          <h2 id="vision-title">To be a trusted name in global agricultural export.</h2>
          <blockquote>
            To become a leading and trusted name in the global agricultural export industry by consistently
            delivering premium-quality products at competitive prices.
          </blockquote>
          <p>
            We aim to build a strong market presence, expand our reach across international markets and
            establish long-term relationships with customers through quality, reliability, transparency and
            customer satisfaction.
          </p>
        </article>

        <article className="vision__block vision__block--ambition" data-reveal style={{ '--reveal-delay': '140ms' }}>
          <p className="eyebrow">
            <Target size={15} /> Our Ambition
          </p>
          <h2 className="vision__quote">
            Deliver Quality, <span>Build Trust</span> and Lead the Global Market.
          </h2>
          <a className="btn btn--gold" href="#contact">
            Work With Us <ArrowUpRight size={16} />
          </a>
        </article>
      </div>
    </section>
  );
}
