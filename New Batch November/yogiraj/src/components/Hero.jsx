import '../styles/Hero.css'

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 90
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" id="home">
      <div className="hero-bg-shape hero-bg-shape-a" aria-hidden="true"></div>
      <div className="hero-bg-shape hero-bg-shape-b" aria-hidden="true"></div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true"></span>
            Hindi &amp; Marathi Learning for Kids
          </p>
          <h1 className="hero-title">
            Learn. <span className="hero-title-accent">Explore.</span>
            <br />
            Create. <span className="hero-title-accent-green">Grow.</span>
          </h1>
          <p className="hero-subtitle">Discover the Joy of Hindi &amp; Marathi Learning!</p>
          <p className="hero-description">
            Helping children learn Hindi and Marathi through engaging language-learning
            experiences, interactive activities and confidence-building communication.
          </p>
          <p className="hero-message">
            <span className="hero-message-icon" aria-hidden="true">✦</span>
            Easy Learning. Build Confidence. Improve Communication.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#services" onClick={(e) => handleScroll(e, '#services')}>
              Explore Our Learning Programs
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a className="btn btn-outline" href="#contact" onClick={(e) => handleScroll(e, '#contact')}>
              Contact Us
            </a>
          </div>
          <div className="hero-trust">
            <div className="hero-trust-avatars" aria-hidden="true">
              <span className="avatar avatar-a">अ</span>
              <span className="avatar avatar-b">म</span>
              <span className="avatar avatar-c">क</span>
            </div>
            <p className="hero-trust-text">
              A warm learning space for children, <span>especially NRI families</span>.
            </p>
          </div>
        </div>

        <div className="hero-visual" aria-label="Illustration showing Hindi and Marathi language learning for children">
          <div className="hero-visual-card">
            <div className="visual-sun" aria-hidden="true"></div>
            <div className="visual-cloud visual-cloud-a" aria-hidden="true"></div>
            <div className="visual-cloud visual-cloud-b" aria-hidden="true"></div>

            <div className="visual-main">
              <svg className="visual-svg" viewBox="0 0 520 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Children learning Hindi and Marathi with books and letters">
                <defs>
                  <linearGradient id="skyG" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#eaf5ff" />
                    <stop offset="100%" stopColor="#fff8ec" />
                  </linearGradient>
                  <linearGradient id="bookG" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#5a96dd" />
                    <stop offset="100%" stopColor="#3978C5" />
                  </linearGradient>
                  <linearGradient id="bookG2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8fcd86" />
                    <stop offset="100%" stopColor="#75B96B" />
                  </linearGradient>
                </defs>

                {/* Background */}
                <rect x="0" y="0" width="520" height="460" rx="36" fill="url(#skyG)" />
                <circle cx="430" cy="90" r="55" fill="#FFD45C" opacity="0.55" />
                <circle cx="430" cy="90" r="38" fill="#FFD45C" opacity="0.75" />

                {/* Decorative stars */}
                <g fill="#FFD45C">
                  <polygon points="70,60 75,72 88,72 78,80 82,92 70,84 58,92 62,80 52,72 65,72" />
                  <polygon points="470,200 474,209 484,209 476,215 479,225 470,219 461,225 464,215 456,209 466,209" transform="scale(0.8) translate(120 60)" />
                </g>
                <g fill="#75B96B" opacity="0.7">
                  <circle cx="95" cy="150" r="6" />
                  <circle cx="485" cy="340" r="8" />
                  <circle cx="50" cy="320" r="5" />
                </g>

                {/* Ground */}
                <ellipse cx="260" cy="395" rx="230" ry="38" fill="#dff0d9" />
                <ellipse cx="260" cy="395" rx="180" ry="26" fill="#cfe8c8" />

                {/* Open book base */}
                <g transform="translate(130,250)">
                  <path d="M0 40 C0 20 20 10 60 10 L130 10 L130 110 L60 110 C20 110 0 100 0 80 Z" fill="url(#bookG)" />
                  <path d="M260 40 C260 20 240 10 200 10 L130 10 L130 110 L200 110 C240 110 260 100 260 80 Z" fill="#4f8ed4" />
                  <path d="M10 44 C10 28 28 20 62 20 L125 20 L125 100 L62 100 C28 100 10 92 10 76 Z" fill="#fffaf0" />
                  <path d="M250 44 C250 28 232 20 198 20 L135 20 L135 100 L198 100 C232 100 250 92 250 76 Z" fill="#fffdf6" />
                  <path d="M130 10 L130 110" stroke="#2c5f9e" strokeWidth="3" />
                  {/* Lines on pages */}
                  <g stroke="#d7e5f5" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="35" y1="42" x2="105" y2="42" />
                    <line x1="35" y1="55" x2="100" y2="55" />
                    <line x1="35" y1="68" x2="95" y2="68" />
                    <line x1="155" y1="42" x2="225" y2="42" />
                    <line x1="160" y1="55" x2="225" y2="55" />
                    <line x1="165" y1="68" x2="220" y2="68" />
                  </g>
                  {/* Letters on book */}
                  <text x="62" y="88" fontFamily="Baloo 2, cursive" fontSize="34" fontWeight="800" fill="#3978C5">अ</text>
                  <text x="175" y="88" fontFamily="Baloo 2, cursive" fontSize="34" fontWeight="800" fill="#75B96B">म</text>
                </g>

                {/* Left child */}
                <g transform="translate(55,150)">
                  {/* body */}
                  <ellipse cx="55" cy="155" rx="38" ry="28" fill="#FFD45C" />
                  {/* head */}
                  <circle cx="55" cy="95" r="38" fill="#FDE3C8" />
                  {/* hair */}
                  <path d="M20 88 C20 55 38 42 58 42 C82 42 95 58 95 85 C90 70 78 60 58 60 C38 60 26 72 20 88 Z" fill="#4A3728" />
                  {/* eyes */}
                  <circle cx="44" cy="98" r="4" fill="#243650" />
                  <circle cx="68" cy="98" r="4" fill="#243650" />
                  <circle cx="45.5" cy="96.5" r="1.5" fill="#fff" />
                  <circle cx="69.5" cy="96.5" r="1.5" fill="#fff" />
                  {/* smile */}
                  <path d="M47 112 Q56 120 66 112" fill="none" stroke="#243650" strokeWidth="2.5" strokeLinecap="round" />
                  {/* cheeks */}
                  <circle cx="38" cy="108" r="5" fill="#F4B8A4" opacity="0.6" />
                  <circle cx="74" cy="108" r="5" fill="#F4B8A4" opacity="0.6" />
                  {/* arm waving */}
                  <path d="M20 145 Q-5 130 -10 105" fill="none" stroke="#FDE3C8" strokeWidth="12" strokeLinecap="round" />
                  <circle cx="-10" cy="102" r="8" fill="#FDE3C8" />
                  {/* other arm */}
                  <path d="M90 150 Q110 165 125 175" fill="none" stroke="#FDE3C8" strokeWidth="12" strokeLinecap="round" />
                </g>

                {/* Right child */}
                <g transform="translate(340,145)">
                  <ellipse cx="55" cy="160" rx="38" ry="28" fill="#75B96B" />
                  <circle cx="55" cy="98" r="38" fill="#F7DCC6" />
                  {/* hair */}
                  <path d="M17 95 C15 60 35 40 58 40 C85 40 98 62 96 98 C92 72 78 58 56 58 C34 58 22 74 17 95 Z" fill="#2F2A25" />
                  <path d="M18 95 C18 95 12 120 20 135" fill="none" stroke="#2F2A25" strokeWidth="8" strokeLinecap="round" />
                  <path d="M94 98 C94 98 102 122 96 136" fill="none" stroke="#2F2A25" strokeWidth="8" strokeLinecap="round" />
                  {/* eyes */}
                  <circle cx="44" cy="102" r="4" fill="#243650" />
                  <circle cx="68" cy="102" r="4" fill="#243650" />
                  <circle cx="45.5" cy="100.5" r="1.5" fill="#fff" />
                  <circle cx="69.5" cy="100.5" r="1.5" fill="#fff" />
                  {/* smile */}
                  <path d="M46 116 Q56 124 68 116" fill="none" stroke="#243650" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="37" cy="112" r="5" fill="#F4B8A4" opacity="0.6" />
                  <circle cx="75" cy="112" r="5" fill="#F4B8A4" opacity="0.6" />
                  {/* arms */}
                  <path d="M20 152 Q0 170 -10 182" fill="none" stroke="#F7DCC6" strokeWidth="12" strokeLinecap="round" />
                  <path d="M90 150 Q112 132 120 110" fill="none" stroke="#F7DCC6" strokeWidth="12" strokeLinecap="round" />
                  <circle cx="122" cy="107" r="8" fill="#F7DCC6" />
                </g>

                {/* Floating letter bubbles */}
                <g className="float-letter float-letter-1">
                  <circle cx="95" cy="95" r="32" fill="#fff" stroke="#FFD45C" strokeWidth="3" />
                  <text x="95" y="106" textAnchor="middle" fontFamily="Baloo 2, cursive" fontSize="34" fontWeight="800" fill="#3978C5">क</text>
                </g>
                <g className="float-letter float-letter-2">
                  <circle cx="430" cy="280" r="30" fill="#fff" stroke="#75B96B" strokeWidth="3" />
                  <text x="430" y="291" textAnchor="middle" fontFamily="Baloo 2, cursive" fontSize="32" fontWeight="800" fill="#5a9c52">आ</text>
                </g>
                <g className="float-letter float-letter-3">
                  <circle cx="260" cy="70" r="28" fill="#fff" stroke="#FFD9C4" strokeWidth="3" />
                  <text x="260" y="80" textAnchor="middle" fontFamily="Baloo 2, cursive" fontSize="30" fontWeight="800" fill="#E8915A">ग</text>
                </g>

                {/* Pencil */}
                <g transform="translate(448,120) rotate(25)">
                  <rect x="0" y="0" width="16" height="70" rx="3" fill="#FFD45C" />
                  <rect x="0" y="0" width="16" height="15" rx="3" fill="#f2a6a6" />
                  <polygon points="0,70 16,70 8,90" fill="#FDE3C8" />
                  <polygon points="5,82 11,82 8,90" fill="#4A4A4A" />
                </g>

                {/* Small book stack */}
                <g transform="translate(38,330)">
                  <rect x="0" y="18" width="58" height="14" rx="4" fill="url(#bookG2)" />
                  <rect x="5" y="4" width="52" height="14" rx="4" fill="#FFBE7B" />
                  <rect x="2" y="-10" width="54" height="14" rx="4" fill="#7FB0EA" />
                </g>

                {/* Sparkles */}
                <g fill="#FFD45C">
                  <path d="M320 145 L324 155 L334 155 L326 161 L329 171 L320 165 L311 171 L314 161 L306 155 L316 155 Z" transform="scale(0.55) translate(290 120)" />
                </g>
                <g fill="#75B96B">
                  <circle cx="150" cy="330" r="5" />
                  <circle cx="370" cy="350" r="4" />
                </g>
              </svg>
            </div>

            <div className="visual-badge visual-badge-top">
              <span className="badge-icon" aria-hidden="true">📚</span>
              <div>
                <strong>Fun Learning</strong>
                <span>Hindi &amp; Marathi</span>
              </div>
            </div>
            <div className="visual-badge visual-badge-bottom">
              <span className="badge-icon" aria-hidden="true">🌟</span>
              <div>
                <strong>Build Confidence</strong>
                <span>Step by step</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a className="hero-scroll" href="#about" onClick={(e) => handleScroll(e, '#about')} aria-label="Scroll to About section">
        <span className="hero-scroll-mouse"><span className="hero-scroll-wheel"></span></span>
        <span className="hero-scroll-text">Scroll</span>
      </a>
    </section>
  )
}
