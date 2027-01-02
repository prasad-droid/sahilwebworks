import { useReveal } from '../hooks/useReveal'
import '../styles/Philosophy.css'

const pillars = [
  {
    title: 'Learn',
    description: 'Discover new words, letters and language concepts.',
    color: 'blue',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>),
  },
  {
    title: 'Explore',
    description: 'Encourage curiosity and discover the joy of learning.',
    color: 'yellow',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>),
  },
  {
    title: 'Create',
    description: 'Participate in creative language activities.',
    color: 'green',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.5 14.25 3 19.5l5.25-4.5"/><path d="m14.5 5.5 4 4"/></svg>),
  },
  {
    title: 'Grow',
    description: 'Develop language understanding and communication confidence.',
    color: 'peach',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 10a6 6 0 0 0-6-6H2v2a6 6 0 0 0 6 6h4"/><path d="M12 14a6 6 0 0 1 6-6h4v2a6 6 0 0 1-6 6h-4"/><path d="M12 22V10"/></svg>),
  },
]

export default function Philosophy() {
  useReveal()
  return (
    <section className="philosophy" id="philosophy">
      <div className="container">
        <div className="section-header centered reveal">
          <p className="section-label">Our Learning Philosophy</p>
          <h2 className="section-heading">
            Learn. <span className="philo-blue">Explore.</span> <span className="philo-green">Create.</span> <span className="philo-peach">Grow.</span>
          </h2>
          <p className="section-subtext centered">
            Every child’s learning journey is built on curiosity, practice, creativity and confidence.
          </p>
        </div>
        <div className="philosophy-grid">
          {pillars.map((item, index) => (
            <article key={item.title} className={`philo-card philo-${item.color} reveal reveal-delay-${index + 1}`}>
              <div className="philo-icon">{item.icon}</div>
              <h3 className="philo-title">{item.title}</h3>
              <p className="philo-text">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
