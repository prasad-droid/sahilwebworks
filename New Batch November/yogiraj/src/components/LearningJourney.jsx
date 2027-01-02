import { useReveal } from '../hooks/useReveal'
import '../styles/LearningJourney.css'

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Children become familiar with Hindi and Marathi letters and words.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>),
    color: 'blue',
  },
  {
    number: '02',
    title: 'Explore',
    description: 'Encourage children to discover new vocabulary and language concepts.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>),
    color: 'yellow',
  },
  {
    number: '03',
    title: 'Practise',
    description: 'Develop reading, word recognition and communication skills through practice.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>),
    color: 'green',
  },
  {
    number: '04',
    title: 'Grow',
    description: 'Build confidence and become more comfortable using the language.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22v-7"/><path d="M9 9 7 7l5-5 5 5-2 2"/><path d="M7 7c-2 2-3 5-3 8a8 8 0 0 0 16 0c0-3-1-6-3-8"/></svg>),
    color: 'peach',
  },
]

export default function LearningJourney() {
  useReveal()
  return (
    <section className="journey" id="journey">
      <div className="container">
        <div className="section-header centered reveal">
          <p className="section-label">Learning Journey</p>
          <h2 className="section-heading">A Simple and <span className="highlight">Enjoyable</span> Learning Journey</h2>
          <p className="section-subtext centered">
            A gentle step-by-step path that helps children explore language, practise with confidence and grow at their own pace.
          </p>
        </div>

        <div className="journey-timeline">
          <div className="journey-line" aria-hidden="true"></div>
          {steps.map((step, index) => (
            <article key={step.title} className={`journey-step journey-${step.color} reveal reveal-delay-${index + 1}`}>
              <div className="journey-icon-wrap">
                <div className="journey-icon">{step.icon}</div>
                <span className="journey-number">{step.number}</span>
              </div>
              <h3 className="journey-title">{step.title}</h3>
              <p className="journey-text">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
