import { useState } from 'react';

export default function FaqList({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <h3 id="faq-title">자주 묻는 질문</h3>
      <ul className="faq-list">
        {items.map((item, index) => {
          const open = openIndex === index;
          return (
            <li key={item.question} className={`faq-item${open ? ' is-open' : ''}`}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              <div className="faq-answer" id={`faq-answer-${index}`} hidden={!open}>
                {item.answers.map((answer) => (
                  <p key={answer}>{answer}</p>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
