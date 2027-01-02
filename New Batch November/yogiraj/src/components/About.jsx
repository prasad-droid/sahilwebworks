import { useReveal } from '../hooks/useReveal'
import '../styles/About.css'

export default function About() {
  useReveal()

  return (
    <section className="about section-cream" id="about">
      <div className="container about-inner">
        <div className="about-media reveal">
          <div className="about-image-wrap">
            <div className="about-image-frame">
              <img
                src="https://drive.google.com/thumbnail?id=1aGXfsmNamTam-tPrLRlhQib71KHDgyXX&sz=w1200"
                alt="A warm learning moment representing YOGIRAJ's child-friendly language learning approach"
                className="about-image"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = '/additional-image.jpg'
                }}
              />
            </div>
            <div className="about-floating-note about-floating-note-top">
              <span className="note-icon" aria-hidden="true">à¤…</span>
              <div>
                <strong>Hindi</strong>
                <span>Learn with confidence</span>
              </div>
            </div>
            <div className="about-floating-note about-floating-note-bottom">
              <span className="note-icon note-icon-green" aria-hidden="true">à¤®</span>
              <div>
                <strong>Marathi</strong>
                <span>Discover with joy</span>
              </div>
            </div>
            <div className="about-decor about-decor-dot" aria-hidden="true"></div>
            <div className="about-decor about-decor-ring" aria-hidden="true"></div>
          </div>
        </div>

        <div className="about-content reveal reveal-delay-1">
          <p className="section-label">About Us <span className="label-native">| à¤†à¤®à¤šà¥à¤¯à¤¾à¤¬à¤¦à¥à¤¦à¤²</span></p>
          <h2 className="section-heading">
            Welcome to <span className="highlight">YOGIRAJ</span>
          </h2>
          <p className="about-lead">
            Helping Children Discover the Beauty of Indian Languages.
          </p>
          <p className="about-text">
            YOGIRAJ is focused on helping children learn Hindi and Marathi languages through
            engaging and child-friendly learning experiences.
          </p>
          <p className="about-text">
            We believe language learning should be simple, enjoyable and meaningful for children.
            Our aim is to help kids understand, learn and communicate confidently in Hindi and
            Marathi.
          </p>
          <p className="about-text">
            We especially welcome families living abroad who want their children to develop a
            connection with Indian languages while improving their communication skills.
          </p>
          <p className="about-text">
            At YOGIRAJ, learning goes beyond memorising words. We encourage children to explore
            languages, participate in activities and develop confidence through an enjoyable
            learning journey.
          </p>

          <div className="about-points">
            <div className="about-point">
              <span className="about-point-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
              </span>
              <span>Child-friendly learning experiences</span>
            </div>
            <div className="about-point">
              <span className="about-point-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
              </span>
              <span>Support for NRI families</span>
            </div>
            <div className="about-point">
              <span className="about-point-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
              </span>
              <span>Confidence in communication</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container about-mission-vision">
        <div className="mv-card mv-vision reveal">
          <div className="mv-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
            </svg>
          </div>
          <div>
            <p className="mv-label">Our Vision</p>
            <h3 className="mv-title">A meaningful connection to language</h3>
            <p className="mv-text">
              To encourage children to learn Indian languages, develop communication confidence
              and stay connected with their linguistic and cultural roots.
            </p>
          </div>
        </div>
        <div className="mv-card mv-mission reveal reveal-delay-1">
          <div className="mv-icon mv-icon-green" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>
            </svg>
          </div>
          <div>
            <p className="mv-label">Our Mission</p>
            <h3 className="mv-title">Learning that feels easy and joyful</h3>
            <p className="mv-text">
              To make Hindi and Marathi language learning easy, engaging and enjoyable for
              children through a supportive learning environment.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
