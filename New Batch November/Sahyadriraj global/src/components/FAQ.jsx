import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../data/content.js'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-intro" data-reveal>
          <p className="eyebrow">Frequently Asked Questions</p>
          <h2 id="faq-title" className="section-title">Good Questions. <em>Clear Answers.</em></h2>
          <p className="section-subtitle">
            Everything you need to know before starting a conversation with us.
          </p>
          <div className="faq-help">
            <span aria-hidden="true">✦</span>
            Still have a question? Send us your requirement and we&apos;ll be happy to help.
          </div>
        </div>

        <div className="faq-list" data-reveal>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={faq.question}>
                <h3>
                  <button
                    type="button"
                    className="faq-question"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span className="faq-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="faq-question-text">{faq.question}</span>
                    <Plus className="faq-plus" size={19} aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`}>
                  <div>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQ
