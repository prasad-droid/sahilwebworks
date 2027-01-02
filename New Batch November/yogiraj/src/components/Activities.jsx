import { useReveal } from '../hooks/useReveal'
import '../styles/Activities.css'

const activities = [
  {
    title: 'Learn Through Letters',
    description: 'Introduce children to Hindi and Marathi alphabets through colourful visual learning.',
    color: 'blue',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 7V4h16v3" /><path d="M9 20h6" /><path d="M12 4v16" />
      </svg>
    ),
  },
  {
    title: 'Word Building Activities',
    description: 'Encourage children to recognise words and build vocabulary.',
    color: 'yellow',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    title: 'Reading Practice',
    description: 'Help children become familiar with reading simple words and sentences.',
    color: 'green',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    title: 'Speaking Activities',
    description: 'Encourage children to express themselves and improve communication confidence.',
    color: 'peach',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" />
      </svg>
    ),
  },
  {
    title: 'Creative Learning',
    description: 'Use engaging language-related activities to make learning interesting.',
    color: 'blue',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.5-.7 1.5-1.5 0-.4-.1-.7-.4-1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16c3.3 0 6-2.7 6-6 0-5.5-4.5-9-10-9Z" />
      </svg>
    ),
  },
  {
    title: 'Interactive Practice',
    description: 'Encourage children to participate and practise what they learn.',
    color: 'green',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
]

function ActivityCard({ activity, index }) {
  return (
    <article className={`activity-card activity-${activity.color} reveal reveal-delay-${(index % 3) + 1}`}>
      <div className="activity-icon-wrap">
        <span className="activity-icon">{activity.icon}</span>
      </div>
      <h3 className="activity-title">{activity.title}</h3>
      <p className="activity-description">{activity.description}</p>
      <div className="activity-corner" aria-hidden="true"></div>
    </article>
  )
}

export default function Activities() {
  useReveal()

  return (
    <section className="activities" id="activities">
      <div className="container">
        <div className="section-header centered reveal">
          <p className="section-label">Kids Education &amp; Activities</p>
          <h2 className="section-heading">
            Learning <span className="highlight">Beyond Books</span>
          </h2>
          <p className="section-subtext centered">
            Children learn better when education becomes an enjoyable experience. At YOGIRAJ,
            we encourage curiosity, creativity and confidence through engaging learning activities.
          </p>
        </div>

        <div className="activities-grid">
          {activities.map((activity, index) => (
            <ActivityCard key={activity.title} activity={activity} index={index} />
          ))}
        </div>

        <p className="activities-note reveal">
          Activities shown are suggested examples of engaging language-learning experiences.
        </p>
      </div>
    </section>
  )
}
