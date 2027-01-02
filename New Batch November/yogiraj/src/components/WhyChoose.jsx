import { useReveal } from '../hooks/useReveal'
import '../styles/WhyChoose.css'

const reasons = [
  {
    title: 'Child-Friendly Learning',
    description: 'Make language learning welcoming and enjoyable for children.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>),
    color: 'yellow',
  },
  {
    title: 'Build Communication Confidence',
    description: 'Encourage children to express their thoughts and communicate.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>),
    color: 'blue',
  },
  {
    title: 'Learn Hindi and Marathi',
    description: 'Introduce children to two important Indian languages.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>),
    color: 'green',
  },
  {
    title: 'Interactive Learning Approach',
    description: 'Make learning more engaging through activities and practice.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2v4"/><path d="m6.3 6.3 2.8 2.8"/><path d="M2 12h4"/><path d="m6.3 17.7 2.8-2.8"/><path d="M12 22v-4"/><path d="m17.7 17.7-2.8-2.8"/><path d="M22 12h-4"/><path d="m17.7 6.3-2.8 2.8"/></svg>),
    color: 'peach',
  },
  {
    title: 'Connection with Indian Languages',
    description: 'Help children living abroad stay connected with Indian languages and culture.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>),
    color: 'blue',
  },
  {
    title: 'Learning with Encouragement',
    description: 'Create a positive learning experience where children feel comfortable exploring new words and ideas.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>),
    color: 'green',
  },
]

export default function WhyChoose() {
  useReveal()
  return (
    <section className="why section-soft" id="why">
      <div className="container">
        <div className="section-header centered reveal">
          <p className="section-label">Why Choose YOGIRAJ</p>
          <h2 className="section-heading">Making Language Learning <span className="highlight">Easy and Enjoyable</span></h2>
          <p className="section-subtext centered">
            A caring approach that helps children feel comfortable, curious and confident while learning Hindi and Marathi.
          </p>
        </div>
        <div className="why-grid">
          {reasons.map((item, index) => (
            <article key={item.title} className={`why-card why-${item.color} reveal reveal-delay-${(index % 3) + 1}`}>
              <div className="why-icon">{item.icon}</div>
              <h3 className="why-title">{item.title}</h3>
              <p className="why-text">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
