import { useState } from 'react';
import { FAQS } from '../data/portfolio';

export function FaqSection() {
  const [openSet, setOpenSet] = useState<Set<number>>(() => new Set([0]));

  const toggle = (idx: number) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <section id="faq" className="faq" aria-label="FAQ">
      <div className="faq-grid">
        <div className="faq-sticky">
          <div className="eyebrow">
            <span className="kdot" aria-hidden="true" />
            <span>FAQ</span>
          </div>
          <h2 className="display-h2">
            Quick <em>answers.</em>
          </h2>
          <p className="faq-sub">The things engineering teams usually ask first.</p>
        </div>

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openSet.has(idx);
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                  data-cursor={isOpen ? 'close' : 'read answer'}
                >
                  <span>{item.question}</span>
                  <span className="faq-btn" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && <div className="faq-a">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
