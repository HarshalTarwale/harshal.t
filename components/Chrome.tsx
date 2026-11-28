/* eslint-disable @next/next/no-img-element -- 21px icons, styled by globals.css */
import { links } from '@/data/site';

// Page chrome that sits outside the sections: preloader, grain, scroll progress, social rail.

/** Only visible when JS + motion are available (html.js.motion, see app/layout.tsx). */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-top"><span>harshal.t</span><span>Portfolio ©2026</span></div>
      <div className="preloader-count"><span className="count-num">0</span><span className="count-pct">%</span></div>
      <div className="preloader-bottom">
        <span>Design</span><span className="preloader-bar"><i /></span><span>Develop</span>
      </div>
    </div>
  );
}

export function Overlays() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true"><i /></div>
    </>
  );
}

export function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Find me online">
      <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <img src="/assets/whatsapp.png" alt="" width={21} height={21} />
      </a>
      <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Harshal on Instagram">
        <img src="/assets/instagram.png" alt="" width={21} height={21} />
      </a>
      <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Harshal on LinkedIn" id="linkedin-link">
        <img src="/assets/linkedin.png" alt="" width={21} height={21} />
      </a>
    </aside>
  );
}
