'use client';

import { useId, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { faqs, links } from '@/data/site';

// FAQ — the questions a client has before messaging, answered up front.
// Built from the Services-row vocabulary: big Syne lines, mono numbers, the fire circle and the fire rule.
// Accessible accordion: real <button>s with aria-expanded / aria-controls; keyboard works natively.
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  // the section changes height: re-measure the scroll animations below it once the panel has settled
  const settle = () => ScrollTrigger.refresh();

  return (
    <section className="section faq lined" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-aside">
          <p className="label" data-scramble="">(06) — FAQ</p>
          <h2 id="faq-title" className="display" data-split="">Questions, <em>answered.</em></h2>
          <p className="section-lede">The things people usually ask before we start. Still unsure about something? Ask — you’ll get a straight answer.</p>
          <a className="link-arrow magnetic" href={links.whatsapp} target="_blank" rel="noopener noreferrer">
            <span>Ask on WhatsApp</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
          </a>
        </div>

        <ol className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <h3 className="faq-h">
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a${i}`}
                    id={`${id}-q${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="faq-n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq-text">{f.q}</span>
                    <span className="faq-icon" aria-hidden="true"><i /><i /></span>
                  </button>
                </h3>
                <div
                  className="faq-a"
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  onTransitionEnd={e => { if (e.target === e.currentTarget) settle(); }}
                >
                  <div className="faq-a-in"><p>{f.a}</p></div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
