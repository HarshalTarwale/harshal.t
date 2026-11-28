'use client';

import type { FormEvent } from 'react';
import { briefOptions, links } from '@/data/site';
import { Btn } from './Btn';

// Project brief → a prepared WhatsApp message (no backend). An empty name blocks the submit.
export function BriefForm() {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const nameInput = form.elements.namedItem('name') as HTMLInputElement;
    if (!name) {
      nameInput.setCustomValidity('Please enter your name.');
      nameInput.reportValidity();
      nameInput.addEventListener('input', () => nameInput.setCustomValidity(''), { once: true });
      return;
    }
    const details = String(data.get('details') || '').trim();
    const timeline = data.get('timeline');
    const message = `Hey Harshal! I’m ${name}. I’d love to talk about a ${data.get('service')} project${timeline ? `, ideally ${timeline}` : ''}.${details ? `\n\n${details}` : ''}`;
    window.open(`https://wa.me/${links.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <form id="project-form" className="brief" noValidate onSubmit={onSubmit}>
      <p className="brief-head"><span>Project brief</span><span>~ 1 min</span></p>
      <label htmlFor="project-name">What should I call you?</label>
      <input id="project-name" name="name" placeholder="Your name" autoComplete="given-name" maxLength={80} required />
      <fieldset>
        <legend>What are we making?</legend>
        <div className="project-options">
          {briefOptions.service.map(o => (
            <label key={o.value}><input type="radio" name="service" value={o.value} defaultChecked={o.checked} /><span>{o.label}</span></label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>When do you need it?</legend>
        <div className="project-options">
          {briefOptions.timeline.map(o => (
            <label key={o.value}><input type="radio" name="timeline" value={o.value} defaultChecked={o.checked} /><span>{o.label}</span></label>
          ))}
        </div>
      </fieldset>
      <label htmlFor="project-details">The idea <span className="optional">(optional)</span></label>
      <textarea id="project-details" name="details" rows={3} placeholder="A little about what you have in mind…" maxLength={1500} />
      <Btn type="submit" label="Send on WhatsApp" className="btn--ink btn--block send-button magnetic" />
      <p className="form-note">Opens WhatsApp with your message ready to send.</p>
    </form>
  );
}
