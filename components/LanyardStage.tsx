'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { onIntroDone, whenIdle } from '@/lib/events';

// About: 3D ID badge on a lanyard (React Bits Lanyard → lib/lanyard.js, three.js + physics).
//
// Smooth start (the drop used to run during a multi-second freeze while three.js compiled its shaders):
// 1. prepare — once the hero entrance is done and the browser is idle, load the engine and mount it
//    hidden; images decode off-thread, shaders compile without blocking, and the few steps that do
//    block (environment map, texture uploads) wait for a moment when the visitor isn't scrolling
//    (lib/lanyard.js → prepare(), `gate`).
// 2. play — when the stage is on screen and everything is ready, show it and start the intro drop.
// The static badge image shows until then (and stays if WebGL is unavailable).
const options = (small: boolean, coarse: boolean) => ({
  frontImage: '/assets/lanyard/card-front.webp',
  backImage: '/assets/lanyard/card-back.webp',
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
  autoplay: false,
  // retina-sharp, but capped: the canvas is tall and the materials are physical (clearcoat, sheen)
  maxDpr: coarse ? 1.5 : 1.75,
});

// Touch screens say "Tap to flip". Read from the media query (server render: "Click").
const noHover = '(hover: none)';
const subscribeHover = (cb: () => void) => {
  const mq = window.matchMedia(noHover);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

type Api = {
  update: (o: object) => void;
  prepare: () => Promise<void>;
  play: () => void;
  destroy: () => void;
} | null;

export function LanyardStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const touch = useSyncExternalStore(subscribeHover, () => window.matchMedia(noHover).matches, () => false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const small = window.matchMedia('(max-width: 1100px)');
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    let api: Api = null;
    let cancelled = false;
    let ready = false;
    let wanted = false; // the stage is on screen: play as soon as ready
    let urgent = false; // the stage is about to arrive: stop waiting for a still moment
    let preparing: Promise<void> | null = null;
    const onSize = () => api?.update(options(small.matches, coarse));

    // gate for blocking steps: wait until the page has been still for a moment and the browser is idle —
    // unless the badge is already on screen, then go now
    let lastScroll = 0;
    const onScroll = () => { lastScroll = performance.now(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    const timers = new Set<() => void>();
    const gate = () => new Promise<void>(resolve => {
      const check = () => {
        if (cancelled || wanted || urgent) return resolve();
        if (performance.now() - lastScroll < 300) {
          const id = setTimeout(check, 120);
          timers.add(() => clearTimeout(id));
          return;
        }
        timers.add(whenIdle(() => resolve(), 400));
      };
      check();
    });

    const play = () => {
      if (cancelled || !api || !ready || !wanted) return;
      // start on a fresh frame so the first physics step isn't sharing it with other work
      requestAnimationFrame(() => {
        if (cancelled || !api) return;
        api.play();
        setLive(true);
      });
    };

    // The badge engine runs in a Web Worker (lib/lanyard-client.js): loading three.js, building the
    // lighting, compiling shaders and every frame of physics + drawing happen off the main thread, so
    // nothing on the page can make the drop stutter. Browsers without WebGL-in-a-worker fall back to the
    // main thread, where `gate` keeps the heavy steps to moments when the visitor isn't scrolling.
    const prepare = () => (preparing ??= (async () => {
      const client = await import('@/lib/lanyard-client');
      if (cancelled) return;
      const created = await client.mountLanyardClient(stage, { ...options(small.matches, coarse), gate });
      if (cancelled) {
        created?.destroy();
        return;
      }
      api = created;
      if (!api) return;
      small.addEventListener('change', onSize);
      await api.prepare();
      if (cancelled) return;
      ready = true;
      play();
    })().catch(err => console.warn('Lanyard unavailable; showing the static badge.', err)));

    // 1. a moment after the intro (never during the preloader / hero entrance), so the first
    //    look at the hero stays untouched
    const stopIntro = onIntroDone(() => {
      const id = setTimeout(prepare, 600);
      timers.add(() => clearTimeout(id));
    });

    // 1b. the visitor is heading there without pausing: get ready while the tape is still on screen
    const approaching = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      approaching.disconnect();
      urgent = true;
      if ((window as Window & { __htIntroDone?: boolean }).__htIntroDone) prepare();
    }, { threshold: 0 }); // the stage starts inside the tape, so this fires a few hundred px before the card shows
    approaching.observe(stage);

    // 2. drop it in once it's on screen, so the drop is seen
    const onScreen = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      onScreen.disconnect();
      wanted = true;
      prepare();
      play();
    }, { threshold: 0.35 });
    onScreen.observe(stage);

    return () => {
      cancelled = true;
      stopIntro();
      timers.forEach(stop => stop());
      window.removeEventListener('scroll', onScroll);
      onScreen.disconnect();
      approaching.disconnect();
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
      <img className="lanyard-fallback" src="/assets/lanyard/card-front-sm.webp" alt="" width={720} height={1012} loading="lazy" decoding="async" />
      <span className="lanyard-hint" aria-hidden="true">{touch ? 'Tap to flip' : 'Click to flip'}</span>
    </div>
  );
}
