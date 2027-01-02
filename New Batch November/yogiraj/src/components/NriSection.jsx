import { useReveal } from '../hooks/useReveal'
import '../styles/NriSection.css'

const highlights = [
  { title: 'Introducing children to Hindi and Marathi', icon: 'A' },
  { title: 'Developing familiarity with Indian languages', icon: 'B' },
  { title: 'Encouraging communication and vocabulary', icon: 'C' },
  { title: 'Building connections with Indian linguistic heritage', icon: 'D' },
  { title: 'Making language learning enjoyable for children', icon: 'E' },
]

export default function NriSection() {
  useReveal()

  return (
    <section className="nri" id="nri">
      <div className="container nri-inner">
        <div className="nri-visual reveal">
          <div className="nri-image-card">
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80"
              alt="Child learning and writing, representing language learning for children"
              className="nri-image"
              loading="lazy"
            />
            <div className="nri-image-overlay" aria-hidden="true"></div>
            <div className="nri-float-card">
              <p className="nri-float-label">For NRI Families</p>
              <p className="nri-float-text">A warm way to stay connected to Indian languages.</p>
            </div>
          </div>
          <div className="nri-lang-bubbles" aria-hidden="true">
            <span className="nri-bubble nri-bubble-a">नमस्ते</span>
            <span className="nri-bubble nri-bubble-b">नमस्कार</span>
            <span className="nri-bubble nri-bubble-c">Hello!</span>
          </div>
        </div>

        <div className="nri-content reveal reveal-delay-1">
          <p className="section-label">For NRI Parents</p>
          <h2 className="section-heading">
            Keep Your Child Connected to <span className="highlight">Indian Languages</span>
          </h2>
          <p className="nri-lead">
            Living abroad should not mean growing distant from the languages of our roots.
          </p>
          <p className="nri-text">
            YOGIRAJ encourages children from Indian families living overseas to explore Hindi and
            Marathi, develop communication confidence and stay connected with Indian languages and
            culture.
          </p>

          <ul className="nri-list">
            {highlights.map((item) => (
              <li key={item.title} className="nri-list-item">
                <span className="nri-list-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span>{item.title}</span>
              </li>
            ))}
          </ul>

          <div className="nri-quote">
            <span className="nri-quote-mark" aria-hidden="true">“</span>
            <p>Give your child the joy of learning the languages that connect them to home, family and culture.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
