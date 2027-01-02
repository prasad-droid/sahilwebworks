import { useReveal } from '../hooks/useReveal'
import '../styles/Services.css'

const programs = [
  {
    id: 'hindi',
    badge: 'Hindi Program',
    letter: 'अ',
    letterLabel: 'Hindi Devanagari letter',
    title: 'Learn Hindi with Confidence',
    description:
      'Help your child discover Hindi through enjoyable language-learning experiences designed to develop understanding, vocabulary and communication confidence.',
    areas: [
      'Introduction to Hindi letters',
      'Hindi reading practice',
      'Basic Hindi vocabulary',
      'Word recognition',
      'Sentence formation',
      'Speaking and communication practice',
      'Interactive language activities',
    ],
    color: 'blue',
    words: ['नमस्ते', 'पढ़ो', 'सीखो'],
  },
  {
    id: 'marathi',
    badge: 'Marathi Program',
    letter: 'म',
    letterLabel: 'Marathi Devanagari letter',
    title: 'Discover the Beauty of Marathi',
    description:
      'Introduce your child to Marathi through simple and engaging learning experiences that encourage language understanding, vocabulary development and communication.',
    areas: [
      'Introduction to Marathi letters',
      'Marathi reading practice',
      'Basic Marathi vocabulary',
      'Word recognition',
      'Sentence formation',
      'Speaking and communication practice',
      'Interactive language activities',
    ],
    color: 'green',
    words: ['नमस्कार', 'वाचा', 'शिका'],
  },
]

function ProgramCard({ program, delay }) {
  return (
    <article className={`program-card program-card-${program.color} reveal ${delay ? `reveal-delay-${delay}` : ''}`}>
      <div className="program-visual">
        <div className="program-visual-inner">
          <div className="program-visual-top">
            <span className="program-badge">{program.badge}</span>
            <span className="program-visual-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </span>
          </div>
          <div className="program-letter-wrap">
            <span className="program-letter" aria-label={program.letterLabel}>{program.letter}</span>
            <div className="program-letter-ring" aria-hidden="true"></div>
          </div>
          <div className="program-words" aria-hidden="true">
            {program.words.map((word) => (
              <span key={word} className="program-word">{word}</span>
            ))}
          </div>
          <div className="program-visual-shape program-visual-shape-a" aria-hidden="true"></div>
          <div className="program-visual-shape program-visual-shape-b" aria-hidden="true"></div>
        </div>
      </div>

      <div className="program-content">
        <p className="program-kicker">Language Learning Program</p>
        <h3 className="program-title">{program.title}</h3>
        <p className="program-description">{program.description}</p>
        <div className="program-areas">
          <p className="program-areas-title">Suggested learning areas</p>
          <ul className="program-list">
            {program.areas.map((area) => (
              <li key={area} className="program-list-item">
                <span className="program-list-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </span>
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="program-note">
          <span className="program-note-dot" aria-hidden="true"></span>
          Suggested learning areas. The actual teaching curriculum can be updated when supplied.
        </p>
      </div>
    </article>
  )
}

export default function Services() {
  useReveal()

  return (
    <section className="services section-tint" id="services">
      <div className="container">
        <div className="section-header centered reveal">
          <p className="section-label">Services / Products <span className="label-native">| सेवा / उत्पादने</span></p>
          <h2 className="section-heading">
            Explore Our <span className="highlight">Language Learning</span> Programs
          </h2>
          <p className="section-subtext centered">
            Give your child the opportunity to discover, understand and communicate in Hindi and
            Marathi through engaging learning experiences.
          </p>
        </div>

        <div className="programs-grid">
          {programs.map((program, index) => (
            <ProgramCard key={program.id} program={program} delay={index + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
