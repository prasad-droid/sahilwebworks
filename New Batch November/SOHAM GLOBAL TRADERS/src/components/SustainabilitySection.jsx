import { Leaf, Recycle } from 'lucide-react';

const POINTS = [
  {
    icon: Leaf,
    title: 'Natural Materials',
    text: 'Cotton bags made from natural fibres designed to age gracefully rather than wear out quickly.',
  },
  {
    icon: Recycle,
    title: 'Designed For Reuse',
    text: 'Reusable cotton shopping bags positioned as practical alternatives for everyday carry.',
  },
];

export default function SustainabilitySection() {
  return (
    <section className="section section--beige" data-reveal>
      <div className="container sustainability__grid">
        <div className="sustainability__media" data-reveal="right">
          <img
            src="/images/sustainability-cotton.jpg"
            alt="Close view of natural cotton fabric texture used in reusable bags"
          />
        </div>
        <div className="sustainability__copy" data-reveal="left">
          <span className="eyebrow">Sustainability</span>
          <h2>Responsible By Design</h2>
          <p>
            Cotton bags are chosen for their durability and natural composition, and designed for
            repeated use rather than single occasions. The result is a packaging choice that carries
            everyday responsibility without compromising on quality or design.
          </p>
          <div className="sustainability__points">
            {POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="sustainability__point">
                  <span className="sustainability__point-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="sustainability__point-title">{point.title}</h3>
                    <p className="sustainability__point-text">{point.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
