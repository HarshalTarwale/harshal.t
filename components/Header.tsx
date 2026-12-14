'use client';

import { useEffect, useRef } from 'react';
import { navItems } from '@/data/site';
import { initGooeyNav } from '@/lib/gooey-nav';
import { Btn } from './Btn';

// Over the hero: four plain links. Once scrolled (.is-scrolled, set in lib/motion.ts): a centred island —
// harshal.t glass pill | glass capsule with the Gooey Nav fire pill | "Let's talk".
// The active link is driven by the scroll-spy in lib/motion.ts (toggles .is-active), which the
// Gooey Nav engine watches — the same wiring as the design.
export function Header() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => initGooeyNav(navRef.current), []);

  return (
    <header className="header">
      <div className="header-island">
        <a className="header-logo" href="#top" aria-label="Harshal Tarwale — back to top">
          <span className="nav-glass" aria-hidden="true" />
          harshal.t
        </a>
        <nav ref={navRef} className="gooey-nav" aria-label="Main navigation">
          <span className="gooey-nav__glass nav-glass" aria-hidden="true" />
          <div className="gooey-nav__stage">
            <ul className="gooey-nav__list">
              {navItems.map(item => (
                <li key={item.href} className="gooey-nav__item">
                  <a className="gooey-nav__link" href={item.href} data-nav="">
                    {item.label}
                    <span className="nav-line" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <Btn
          href="#contact"
          label="Get a quote"
          className="btn--fire header-cta"
          before={<span className="nav-glass" aria-hidden="true" />}
        />
      </div>
    </header>
  );
}
