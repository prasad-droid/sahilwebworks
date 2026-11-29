import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';

const faqs = [
  {
    question: 'What is SRINIVAS TRADECORE?',
    answer:
      'SRINIVAS TRADECORE is an India-based merchant export company specializing in the sourcing and export of quality agricultural products to international markets.',
  },
  {
    question: 'Which agricultural products do you offer?',
    answer:
      'Our portfolio includes dehydrated fruits and vegetables in powder and flake forms, pulses, lentils, grains and other agro commodities. Please enquire about the specific products you require.',
  },
  {
    question: 'Do you supply dehydrated fruits and vegetables?',
    answer:
      'Yes. Our dehydrated vegetable range includes onion flakes, onion powder, garlic powder, ginger powder and other vegetable powders and flakes. Our fruit range includes mango, strawberry and orange powders, along with other fruit powders and flakes.',
  },
  {
    question: 'Which types of pulses and lentils are available?',
    answer:
      'We source Indian pulses and lentils including Green Gram (Moong), Black Gram (Urad), Chickpeas (Chana) and Red Lentils (Masoor), along with other Indian pulses and lentils.',
  },
  {
    question: 'Do you accept bulk orders?',
    answer:
      'We welcome bulk and volume enquiries from wholesalers, distributors, food processors and other business buyers. Share your requirement through the enquiry form so we can discuss it with you.',
  },
  {
    question: 'Do you work with international buyers?',
    answer:
      'Yes. We work with importers, international buyers and businesses looking for Indian agricultural products. We welcome enquiries from buyers across global markets.',
  },
  {
    question: 'Can buyers request customized sourcing solutions?',
    answer:
      'Yes. We discuss sourcing requirements with buyers and work with our network of farmers, manufacturers, processors and suppliers to identify suitable products.',
  },
  {
    question: 'How can I enquire about products?',
    answer:
      'Use the product enquiry form on this page, email us at srinivastradecore@gmail.com, or message us on WhatsApp at +91 9225338685. Please include the product and your requirement where possible.',
  },
  {
    question: 'How can I connect with your export team?',
    answer:
      'You can reach our team by email or WhatsApp, or submit the enquiry form with your contact details and product requirement. We will use those details to respond to your enquiry.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section section--white faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__intro" data-reveal>
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="section-title">
            Frequently Asked Questions
          </h2>
          <p>
            Find quick answers about our products and the way we work. For anything specific, please send us an
            enquiry with your requirement.
          </p>
          <a className="text-link" href="#contact">
            Ask us a question <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="faq__list" data-reveal style={{ '--reveal-delay': '120ms' }}>
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.question}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__toggle" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                </h3>
                <div className="faq-item__panel" id={panelId} role="region" aria-labelledby={buttonId}>
                  <div className="faq-item__inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
