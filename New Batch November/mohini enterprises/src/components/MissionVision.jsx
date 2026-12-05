import Reveal from './Reveal';
import '../styles/mission-vision.css';

export default function MissionVision() {
  const ITEMS = [
    {
      title: 'Our Mission',
      text: 'To provide quality natural food products while maintaining a strong commitment to customer satisfaction, authenticity, and reliable business practices.',
    },
    {
      title: 'Our Vision',
      text: 'To build a well-recognized natural food brand that connects quality Indian food products with customers across India and international markets.',
    },
  ];

  return (
    <div className="mission-grid">
      {ITEMS.map((item, index) => (
        <Reveal key={item.title} delay={index * 0.12} className="mission-reveal">
          <article className="mission-card">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
