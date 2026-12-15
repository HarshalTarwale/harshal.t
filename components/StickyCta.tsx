'use client';

import { useEffect, useState } from 'react';
import { links } from '@/data/site';
import { Btn } from './Btn';

// Phones only (CSS hides it from 768px up): a quote button and WhatsApp where the thumb rests.
// Appears once the hero (which has its own buttons) is scrolled past, and steps aside while the
// contact section or the footer is on screen, so it never covers the form or the links.
export function StickyCta() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('#top');
    const blockers = [document.querySelector('#contact'), document.querySelector('.footer')].filter(Boolean) as Element[];
    if (!hero) return;
    const state = { pastHero: false, blocked: new Set<Element>() };
    const update = () => setShown(state.pastHero && state.blocked.size === 0);
    const heroIo = new IntersectionObserver(([e]) => { state.pastHero = !e.isIntersecting; update(); });
    const blockIo = new IntersectionObserver(entries => {
      entries.forEach(e => (e.isIntersecting ? state.blocked.add(e.target) : state.blocked.delete(e.target)));
      update();
    });
    heroIo.observe(hero);
    blockers.forEach(b => blockIo.observe(b));
    return () => { heroIo.disconnect(); blockIo.disconnect(); };
  }, []);

  return (
    <div className={`sticky-cta${shown ? ' is-shown' : ''}`} aria-hidden={!shown} inert={!shown}>
      <span className="nav-glass sticky-cta__glass" aria-hidden="true" />
      <Btn href="#contact" label="Get a free quote" className="btn--fire btn--sm sticky-cta__quote" />
      <a className="sticky-cta__wa" href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        {/* eslint-disable-next-line @next/next/no-img-element -- 22px icon, same file as the social rail */}
        <img src="/assets/whatsapp.png" alt="" width={22} height={22} />
      </a>
    </div>
  );
}
