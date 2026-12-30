import Reveal from "./Reveal.jsx";
import { IMG } from "../images.js";

const DIVISIONS = [
  {
    icon: "🌾",
    title: "Agricultural Products",
    text: "Indian agricultural produce and agri-based products, coordinated enquiry by enquiry for buyers looking for quality sourcing from India.",
    href: "#agricultural-products",
    img: IMG.agriculture,
    alt: "Wheat field with a blue sky"
  },
  {
    icon: "⚙️",
    title: "Engineering Products",
    text: "Engineering and industrial products supplied through coordinated supplier discussions, matched to your stated requirement.",
    href: "#engineering-products",
    img: IMG.engineering,
    alt: "Interior of a large industrial factory"
  },
  {
    icon: "🏺",
    title: "Handicrafts",
    text: "Authentic Indian handicrafts and artisan-made products that carry the skill and heritage of Indian craftsmanship to the world.",
    href: "#handicrafts",
    img: IMG.handicrafts,
    alt: "Artisan shaping clay on a spinning pottery wheel"
  },
  {
    icon: "🧘",
    title: "Yoga & Wellness",
    text: "Yoga and wellness services rooted in India's traditional wellness heritage, presented for enquiries from individuals and organisations.",
    href: "#yoga-wellness",
    img: IMG.yoga,
    alt: "Silhouette of a woman doing yoga"
  },
  {
    icon: "💼",
    title: "Professional Consulting",
    text: "Professional consulting services to support business decisions, trade discussions and service requirements with clarity.",
    href: "#professional-consulting",
    img: IMG.consulting,
    alt: "Consultant presenting to colleagues at a meeting table"
  },
  {
    icon: "🚢",
    title: "Export & Import",
    text: "A structured enquiry process — from sharing your requirement to trade follow-up — connecting buyers with Indian suppliers.",
    href: "#export-import",
    img: IMG.trade,
    alt: "Large cargo ship with a crane in the background"
  }
];

export default function BusinessDivisions() {
  return (
    <section className="section alt" id="business-divisions">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">What We Do</span>
          <h2>Our Business Divisions</h2>
          <p>
            One company, six connected areas of business. Explore each division below — and when
            something fits your requirement, send us an enquiry and we will take the discussion forward.
          </p>
        </Reveal>
        <div className="grid-3">
          {DIVISIONS.map((d, i) => (
            <Reveal key={d.title} delay={(i % 3) * 110}>
              <article className="division-card">
                <div className="card-img">
                  <img src={d.img} alt={d.alt} loading="lazy" />
                </div>
                <div className="card-body">
                  <div className="icon-badge" aria-hidden="true">{d.icon}</div>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                  <a className="card-link" href={d.href}>Explore Division <span aria-hidden="true">→</span></a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
