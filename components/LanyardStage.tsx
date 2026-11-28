'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

// About: 3D ID badge on a lanyard (React Bits Lanyard → lib/lanyard.js, three.js + physics).
// The engine is fetched a little early (900px before the stage) but only dropped in once the stage is
// on screen, so the swing is seen. Disposed on unmount. Static badge image until then (and as fallback).
const options = (small: boolean) => ({
  frontImage: '/assets/lanyard/card-front.png',
  backImage: '/assets/lanyard/card-back.png',
  strapImage: '/assets/lanyard/strap.jpg',
  finish: 'matte',
  cardColor: '#0b0908',
  strapColor: '#101010',
  metal: 'silver',
  strapWidth: 0.65,
  breeze: 0.35,
  intro: true,
  size: small ? 0.58 : 0.5,
  strapLength: small ? 0.6 : 0.7,
});

// Touch screens say "Tap to flip". Read from the media query (server render: "Click").
const noHover = '(hover: none)';
const subscribeHover = (cb: () => void) => {
  const mq = window.matchMedia(noHover);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

type Api = { update: (o: object) => void; destroy: () => void } | null;

export function LanyardStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const touch = useSyncExternalStore(subscribeHover, () => window.matchMedia(noHover).matches, () => false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const small = window.matchMedia('(max-width: 1100px)');
    let api: Api = null;
    let cancelled = false;
    let engine: Promise<typeof import('@/lib/lanyard')> | null = null;
    const load = () => (engine ??= import('@/lib/lanyard'));
    const onSize = () => api?.update(options(small.matches));

    const early = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      early.disconnect();
      load().catch(() => {});
    }, { rootMargin: '900px 0px' });
    early.observe(stage);

    const drop = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      drop.disconnect();
      load()
        .then(({ mountLanyard }) => {
          if (cancelled) return;
          api = mountLanyard(stage, options(small.matches));
          if (!api) return;
          setLive(true);
          small.addEventListener('change', onSize);
        })
        .catch(err => console.warn('Lanyard unavailable; showing the static badge.', err));
    }, { threshold: 0.35 });
    drop.observe(stage);

    return () => {
      cancelled = true;
      early.disconnect();
      drop.disconnect();
      small.removeEventListener('change', onSize);
      api?.destroy();
      api = null;
      setLive(false);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className={`lanyard-wrap${live ? ' is-live' : ''}`}
      role="img"
      aria-label="Harshal’s ID badge hanging from the tape. Drag it, throw it, or click to flip it."
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static badge, positioned by globals.css */}
      <img className="lanyard-fallback" src="/assets/lanyard/card-front.png" alt="" width={1536} height={2160} loading="lazy" />
      <span className="lanyard-hint" aria-hidden="true">{touch ? 'Tap to flip' : 'Click to flip'}</span>
    </div>
  );
}
