'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// Hero background (design: hero-bg.js). React Bits Dark Veil, tinted red-orange to match the contact
// section, reacting to the pointer. Without WebGL2 the ember trail (lib/ember.js) runs instead; with
// reduced motion only the static artwork shows.
const DarkVeil = dynamic(() => import('./DarkVeil'), { ssr: false });

const touch = () => window.matchMedia('(pointer: coarse)').matches;

const veilProps = (isTouch: boolean) => ({
  color: '#ff3a0c',
  speed: 0.45,
  scale: 1,
  flow: 1,
  warp: 0.15,
  brightness: 3.5,
  sheen: 0.3,
  glow: 1.6,
  grain: 0.01,
  quality: isTouch ? 0.4 : 0.6,
  dpr: 1, // soft gradients don't need retina pixels: 1× is a quarter of the GPU work at DPR 2
  mouseStrength: 1,
});

type Mode = 'static' | 'veil';

export function HeroArt() {
  const [mode, setMode] = useState<Mode>('static');
  const [on, setOn] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;

    if (typeof WebGL2RenderingContext === 'undefined') {
      let stop: (() => void) | undefined;
      let cancelled = false;
      import('@/lib/ember').then(({ startEmber }) => {
        if (!cancelled) stop = startEmber();
      });
      return () => {
        cancelled = true;
        stop?.();
      };
    }

    root.classList.add('has-bg');
    // Deferred so the client-only branch doesn't render during hydration.
    const id = requestAnimationFrame(() => {
      setIsTouch(touch());
      setMode('veil');
      requestAnimationFrame(() => setOn(true));
    });
    return () => {
      cancelAnimationFrame(id);
      root.classList.remove('has-bg');
    };
  }, []);

  return (
    <div className="hero-art" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- art-directed fallback, sized by hero.css */}
      <img className="hero-fallback" src="/assets/background.webp" alt="" fetchPriority="high" />
      <canvas className="hero-gl" />
      {mode === 'veil' && (
        <div className={`hero-bg hero-bg--veil${on ? ' is-on' : ''}`}>
          <DarkVeil {...veilProps(isTouch)} />
        </div>
      )}
      <div className="hero-fade" />
    </div>
  );
}
