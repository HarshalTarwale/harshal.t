/* Scroll + motion layer — a port of DESIGN/motion.js. Content is fully readable without it:
   every hidden state is applied here by GSAP, never by CSS or server markup.
   initMotion() returns a cleanup that kills every trigger/tween, Lenis, listener and DOM clone,
   so it is safe under React StrictMode double-mounting and Fast Refresh. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import Lenis from 'lenis';
import { announceIntroDone } from './events';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

const announce = announceIntroDone;

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

/** Endless tweens only run while their element is (nearly) on screen. */
const runWhileVisible = (el: Element, tween: gsap.core.Animation) => {
  tween.pause();
  ScrollTrigger.create({
    trigger: el, start: 'top bottom+=100', end: 'bottom top-=100',
    onToggle: self => { if (self.isActive) tween.resume(); else tween.pause(); },
  });
  if (ScrollTrigger.isInViewport(el)) tween.resume();
};

export function initMotion(): () => void {
  const root = document.documentElement;
  const header = $('.header');
  const preloader = $('.preloader');
  const reduce = !root.classList.contains('motion');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ac = new AbortController();
  const { signal } = ac;
  const undo: (() => void)[] = [];
  let alive = true;

  // ---------- Header state (works with or without GSAP) ----------
  const onScrollHeader = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 40);
    document.body.classList.toggle('past-hero', y > window.innerHeight * 0.8);
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true, signal });
  onScrollHeader();
  undo.push(() => {
    header?.classList.remove('is-scrolled');
    document.body.classList.remove('past-hero');
  });

  // The design removed the preloader node; React owns it here, so it is hidden instead.
  const removePreloader = () => {
    if (preloader) preloader.style.display = 'none';
    try { sessionStorage.setItem('ht-visited', '1'); } catch { /* private mode */ }
  };

  if (reduce) {
    removePreloader();
    announce();
    return () => { ac.abort(); undo.forEach(fn => fn()); };
  }

  const ctx = gsap.context(() => {});
  const mm = gsap.matchMedia();
  const add = (fn: () => void) => ctx.add(fn);

  // ---------- Smooth scroll ----------
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  const lenisRaf = (time: number) => lenis.raf(time * 1000);
  // prioritize: Lenis moves the page (and ScrollTrigger reads the new position) at the START of each
  // tick, before GSAP writes any styles — otherwise every read forces a style recalc mid-frame
  gsap.ticker.add(lenisRaf, false, true);
  gsap.ticker.lagSmoothing(0);
  undo.push(() => {
    gsap.ticker.remove(lenisRaf);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
  });

  document.addEventListener('click', event => {
    const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href')!;
    if (id === '#main') return; // skip link keeps native focus behaviour
    const target = id === '#top' ? 0 : document.querySelector<HTMLElement>(id);
    if (target === null) return;
    event.preventDefault();
    const done = () => { if (id !== '#top' && target) (target as HTMLElement).focus?.({ preventScroll: true }); };
    lenis.scrollTo(target, { force: true, duration: 1.5, easing: t => 1 - Math.pow(1 - t, 4), onComplete: done });
    history.replaceState(null, '', id === '#top' ? location.pathname : id);
  }, { signal });

  // ---------- Preloader → hero entrance ----------
  const heroItems = ['.header nav a', '.wordmark', '.hero-sub', '.hero-actions > *', '.hero-meta > *', '.social-rail a'].flatMap(sel => $$(sel));
  const titleLines = $$('.hero-title .hl-in');
  let failsafe = 0;

  add(() => {
    gsap.set(heroItems, { y: 46, opacity: 0 });
    gsap.set(titleLines, { yPercent: 110, rotate: 2.5, transformOrigin: '0% 100%' });
    lenis.stop();

    // phones get the short intro: most visitors arrive there from a shared link and shouldn't wait
    const fast = root.classList.contains('return-visit') || window.matchMedia('(max-width: 767px)').matches;
    const counter = { v: 0 };
    const countEl = preloader?.querySelector('.count-num');
    const barEl = preloader?.querySelector<HTMLElement>('.preloader-bar');
    const fontsReady = Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]);

    const intro = gsap.timeline({ paused: true, onComplete: () => { lenis.start(); ScrollTrigger.refresh(); announce(); } });
    if (preloader) {
      intro
        .to(preloader.querySelector('.preloader-count'), { yPercent: -30, opacity: 0, duration: 0.5, ease: 'power3.in' })
        .to(preloader.querySelectorAll('.preloader-top, .preloader-bottom'), { opacity: 0, duration: 0.3 }, '<')
        .to(preloader, { clipPath: 'inset(0 0 100% 0)', duration: 0.95, ease: 'expo.inOut', onComplete: () => { removePreloader(); lenis.start(); } }, '-=.15');
    }
    intro
      .to(titleLines, { yPercent: 0, rotate: 0, duration: 1.4, ease: 'expo.out', stagger: 0.12, clearProps: 'transform' }, preloader ? '-=.6' : 0)
      .to(heroItems, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.05, clearProps: 'transform,opacity' }, '-=1.2');

    if (preloader) gsap.set(preloader, { clipPath: 'inset(0 0 0% 0)' });
    gsap.to(counter, {
      v: 100, duration: fast ? 0.6 : 1.7, ease: 'power2.inOut',
      onUpdate: () => {
        if (countEl) countEl.textContent = String(Math.round(counter.v));
        barEl?.style.setProperty('--p', String(counter.v / 100));
      },
      onComplete: () => { fontsReady.then(() => { if (alive) intro.play(); }); },
    });
    // Failsafe: never leave the hero hidden if anything above stalls.
    failsafe = window.setTimeout(() => {
      if (!intro.isActive() && intro.progress() === 0) {
        gsap.set([...heroItems, ...titleLines], { clearProps: 'transform,opacity' });
        removePreloader();
        lenis.start();
        announce();
      }
    }, 7000);
  });
  undo.push(() => clearTimeout(failsafe));

  // ---------- Global: progress bar ----------
  const progress = $('.scroll-progress');
  add(() => {
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => progress?.style.setProperty('--p', self.progress.toFixed(4)) });
  });

  // ---------- Hero: parallax out ----------
  add(() => {
    const heroOut = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.hero-art', { yPercent: 22, ease: 'none', scrollTrigger: heroOut });
    gsap.to('.hero-content', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { ...heroOut } });
  });

  // ---------- Headlines: masked line reveal ----------
  add(() => {
    $$('[data-split]').forEach(el => {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'sl', autoSplit: true,
        onSplit: self => gsap.from(self.lines, {
          yPercent: 108, duration: 1.25, ease: 'expo.out', stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }),
      });
    });
  });

  // ---------- Labels: scramble in ----------
  add(() => {
    $$('[data-scramble]').forEach(el => {
      const text = el.textContent ?? '';
      ScrollTrigger.create({
        trigger: el, start: 'top 92%', once: true,
        onEnter: () => { gsap.to(el, { duration: 1.1, scrambleText: { text, chars: '01<>/_—+*#', speed: 0.5, revealDelay: 0.2 } }); },
      });
    });
  });

  // ---------- Marquees (tape + toolkit), velocity reactive ----------
  const marquees: { tween: gsap.core.Tween; dir: number }[] = [];
  $$('[data-marquee]').forEach(row => {
    const track = $('.tape-track', row);
    if (!track) return;
    const originals = [...track.children];
    const clones: Element[] = [];
    const clone = (node: Element) => { const c = node.cloneNode(true) as Element; c.setAttribute('aria-hidden', 'true'); track.append(c); clones.push(c); };
    let guard = 0;
    while (track.scrollWidth < row.offsetWidth * 1.05 && guard++ < 8) originals.forEach(clone);
    [...track.children].forEach(clone);
    undo.push(() => clones.forEach(c => c.remove()));
    const half = track.scrollWidth / 2;
    const speed = row.classList.contains('stack-row') ? 40 : 70; // px per second
    add(() => {
      const tween = gsap.fromTo(track, { x: 0 }, { x: -half, duration: half / speed, ease: 'none', repeat: -1 });
      const dir = Number(row.dataset.marquee) || 1;
      tween.timeScale(dir);
      marquees.push({ tween, dir });
      runWhileVisible(row, tween); // four endless marquees: off screen they'd still restyle every frame
    });
  });
  let boost = 0;
  let scrollDir = 1;
  const marqueeTick = () => {
    boost *= 0.93;
    marquees.forEach(({ tween, dir }) => { if (!tween.paused()) tween.timeScale(dir * scrollDir * (1 + boost)); });
  };
  add(() => {
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => { scrollDir = self.direction; boost = Math.min(Math.abs(self.getVelocity()) / 260, 7); } });
    gsap.ticker.add(marqueeTick);
    gsap.to('.tape-row--fire', { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '.tape', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.tape-row--dark', { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.tape', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  undo.push(() => gsap.ticker.remove(marqueeTick));

  // ---------- About: words sharpen from blur as you read ----------
  add(() => {
    const statement = $('[data-blur-reveal]');
    if (statement) {
      const split = SplitText.create(statement, { type: 'words', wordsClass: 'bw', aria: 'none' }) /* words stay real text: screen readers read them normally */;
      // fully sharp by the time the paragraph's centre reaches mid-screen, so it can be read in full
      gsap.fromTo(split.words, { opacity: 0.12, filter: 'blur(7px)' }, {
        opacity: 1, filter: 'blur(0px)', ease: 'none', stagger: 0.1,
        scrollTrigger: {
          trigger: statement, start: 'top 82%', end: 'center 50%', scrub: 0.5,
          onToggle: self => statement.classList.toggle('is-blurring', self.isActive),
        },
      });
      gsap.from(statement.querySelectorAll('.chip-img'), { width: 0, marginInline: 0, borderWidth: 0, duration: 1, ease: 'expo.out', stagger: 0.2, scrollTrigger: { trigger: statement, start: 'top 60%', once: true } });
    }
    gsap.from('.about-foot', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.about-foot', start: 'top 92%', once: true } });

    // Count-up stats
    $$('[data-count]').forEach(el => {
      const end = Number(el.dataset.count);
      const obj = { v: 0 };
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => { gsap.to(obj, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = String(Math.round(obj.v)); } }); },
      });
    });
    gsap.from('.stat', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.stats', start: 'top 88%', once: true } });
  });

  // ---------- Services rows reveal + More builds cursor preview ----------
  const followPreview = (items: HTMLElement[], preview: HTMLElement | null) => {
    if (!finePointer || !preview) return;
    const img = preview.querySelector('img')!;
    const xTo = gsap.quickTo(preview, 'x', { duration: 0.55, ease: 'power3' });
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.55, ease: 'power3' });
    gsap.set(preview, { xPercent: -50, yPercent: -50 });
    let rot = 0;
    let shown = false;
    const hide = (vars: gsap.TweenVars) => { shown = false; gsap.to(preview, { opacity: 0, scale: 0.6, overwrite: 'auto', ...vars }); };
    items.forEach(item => {
      item.addEventListener('pointerenter', event => {
        shown = true;
        const src = item.dataset.preview!;
        if (img.getAttribute('src') !== src) img.src = src;
        gsap.set(preview, { x: event.clientX, y: event.clientY });
        gsap.to(preview, { opacity: 1, scale: 1, duration: 0.45, ease: 'expo.out', overwrite: 'auto' });
      }, { signal });
      item.addEventListener('pointermove', event => {
        const next = gsap.utils.clamp(-8, 8, event.movementX * 0.6);
        rot += (next - rot) * 0.2;
        xTo(event.clientX + 40); yTo(event.clientY);
        gsap.to(preview, { rotate: rot, duration: 0.4, overwrite: 'auto' });
      }, { signal });
      item.addEventListener('pointerleave', () => hide({ rotate: 0, duration: 0.35, ease: 'power2.in' }), { signal });
    });
    // hide while scrolling — but only if it's showing (this runs on every scroll frame)
    lenis.on('scroll', () => { if (shown) hide({ duration: 0.2 }); });
  };
  add(() => {
    gsap.from('.service-row', { y: 50, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.service-rows', start: 'top 85%', once: true } });
    // (Services rows have no cursor preview — clients should read what each service includes.)
    followPreview($$('.index-list a'), $('.index-preview'));
  });

  // ---------- Work: stacked cases ----------
  const cases = $$('.case');
  add(() => {
    cases.forEach(c => {
      gsap.from(c.querySelectorAll('.case-info > *'), { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: c, start: 'top 75%', once: true } });
      gsap.from(c.querySelector('.case-visual'), { y: 80, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 80%', once: true } });
      const phone = c.querySelector('.phone');
      if (phone) gsap.fromTo(phone, { y: 70 }, { y: -30, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });
  mm.add('(min-width: 1101px)', () => {
    cases.forEach((c, i) => {
      c.style.top = `${92 + i * 14}px`;
      const next = cases[i + 1];
      if (!next) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: next, start: 'top bottom', end: () => `top ${92 + (i + 1) * 14}px`, scrub: true } });
      tl.to(c, { scale: 0.9 - (cases.length - i) * 0.01, ease: 'none' }, 0)
        .to(c.querySelector('.case-shade'), { opacity: 0.55, ease: 'none' }, 0);
    });
    return () => cases.forEach(c => { c.style.top = ''; });
  });
  // Glide illustration: data fills in
  add(() => {
    const app = $('.app');
    if (app) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: app, start: 'top 75%', once: true } });
      tl.from(app.querySelectorAll('.bar-anim i'), { scaleX: 0, duration: 1.4, ease: 'expo.out', stagger: 0.12 })
        .from(app.querySelectorAll('.app-chart i'), { scaleY: 0, transformOrigin: 'bottom', duration: 1, ease: 'expo.out', stagger: 0.05 }, '<.1')
        .from(app.querySelectorAll('.app-ledger p'), { x: -16, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, '<.2');
    }
    gsap.from('.services-foot', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.services-foot', start: 'top 92%', once: true } });
    gsap.from('.faq-item', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: '.faq-list', start: 'top 85%', once: true } });
    gsap.from('.faq-aside > :not(.label):not(.display)', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.faq-aside', start: 'top 80%', once: true } });
    gsap.from('.index-list li', { y: 30, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: '.index-list', start: 'top 85%', once: true } });
  });

  // ---------- Process: pinned horizontal scroll ----------
  const steps = $$('.step');
  mm.add('(min-width: 901px)', () => {
    const track = $('.process-track')!;
    const rail = $('.process-rail')!;
    const line = $('.process-line')!;
    const distance = () => {
      const pad = parseFloat(getComputedStyle(rail).paddingLeft) * 2;
      return Math.max(0, track.scrollWidth - (rail.clientWidth - pad));
    };
    gsap.to(track, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: {
        trigger: '.process', pin: true, start: 'top top', end: () => `+=${distance() + window.innerHeight * 0.6}`, scrub: 0.8, invalidateOnRefresh: true,
        onUpdate: self => {
          line.style.setProperty('--p', self.progress.toFixed(4));
          steps.forEach((s, i) => s.classList.toggle('is-on', self.progress >= (i / steps.length) * 1.02 - 0.01));
        },
      },
    });
  });
  mm.add('(max-width: 900px)', () => {
    steps.forEach(s => ScrollTrigger.create({ trigger: s, start: 'top 70%', onEnter: () => s.classList.add('is-on') }));
  });
  undo.push(() => steps.forEach(s => s.classList.remove('is-on')));

  // ---------- Nav: active section ----------
  // Created after the pinned process section and with a lower refresh priority, so it measures
  // the pin spacing correctly. Lib/gooey-nav.js watches the .is-active class.
  const navLinks = $$('[data-nav]');
  add(() => {
    navLinks.forEach(link => {
      const section = document.querySelector(link.getAttribute('href')!);
      if (!section) return;
      ScrollTrigger.create({ trigger: section, start: 'top 55%', end: 'bottom 55%', refreshPriority: -1, onToggle: self => link.classList.toggle('is-active', self.isActive) });
    });
  });
  undo.push(() => navLinks.forEach(link => link.classList.remove('is-active')));

  // ---------- Why me ----------
  add(() => {
    ScrollTrigger.batch('.tile', { start: 'top 88%', once: true, onEnter: batch => { gsap.from(batch, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1 }); } });
  });
  const word = $('[data-mp]');
  const play = $('.motion-play');
  if (word && play) {
    const original = word.textContent ?? '';
    const letters = [...(finePointer ? original : 'Tap me')];
    word.textContent = '';
    // letters are hidden from screen readers; one visually hidden copy carries the words
    const spoken = document.createElement('span'); spoken.className = 'sr-only'; spoken.textContent = letters.join('').replace(/\u00a0/g, ' ');
    letters.forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.setAttribute('aria-hidden', 'true'); s.textContent = ch === ' ' ? ' ' : ch; word.append(s); });
    word.append(spoken);
    undo.push(() => { word.textContent = original; });
    const chars = word.querySelectorAll('.ch');
    const bounce = () => gsap.fromTo(chars, { y: 0, rotate: 0 }, { keyframes: [{ y: -34, rotate: () => gsap.utils.random(-14, 14), duration: 0.28, ease: 'power2.out' }, { y: 0, rotate: 0, duration: 0.9, ease: 'elastic.out(1, .35)' }], stagger: 0.035, overwrite: true });
    play.addEventListener('pointerenter', bounce, { signal });
    play.addEventListener('click', bounce, { signal });
    add(() => {
      const orb = play.querySelector('.mp-orb')!;
      const ox = gsap.quickTo(orb, 'x', { duration: 0.8, ease: 'power3' });
      const oy = gsap.quickTo(orb, 'y', { duration: 0.8, ease: 'power3' });
      play.addEventListener('pointermove', e => { const b = play.getBoundingClientRect(); ox(e.clientX - b.left - b.width / 2); oy(e.clientY - b.top - b.height / 2); }, { signal });
      play.addEventListener('pointerleave', () => { ox(0); oy(0); }, { signal });
      runWhileVisible(play, gsap.to(orb, { scale: 1.25, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
      ScrollTrigger.create({ trigger: play, start: 'top 80%', once: true, onEnter: bounce });
    });
  }
  // Compare slider: auto-demo once so visitors understand it
  const range = $<HTMLInputElement>('.compare-range');
  if (range) {
    add(() => {
      const demo = { v: 50 };
      ScrollTrigger.create({
        trigger: '.compare', start: 'top 70%', once: true,
        onEnter: () => {
          gsap.timeline()
            .to(demo, { v: 22, duration: 0.9, ease: 'power2.inOut' })
            .to(demo, { v: 78, duration: 1.2, ease: 'power2.inOut' })
            .to(demo, { v: 50, duration: 0.9, ease: 'power2.inOut' })
            .eventCallback('onUpdate', () => { range.value = String(demo.v); range.dispatchEvent(new Event('input')); });
        },
      });
    });
  }

  // ---------- Contact: section opens up ----------
  add(() => {
    ScrollTrigger.create({ trigger: '.contact', start: 'top bottom', end: 'bottom top', toggleClass: { targets: '.contact', className: 'is-inview' } });
    gsap.fromTo('.contact', { clipPath: 'inset(7% 5% 0% 5% round 60px)' }, { clipPath: 'inset(0% 0% 0% 0% round 36px)', ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'top 25%', scrub: true } });
    gsap.from('.brief', { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.contact-grid', start: 'top 70%', once: true } });
    gsap.from('.contact-links li', { y: 30, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: '.contact-links', start: 'top 90%', once: true } });
  });

  // ---------- Footer: giant wordmark rises letter by letter ----------
  // Plays through once (not scrubbed) so the letters always land level, whatever the screen height.
  add(() => {
    const letters = $$('.fm-inner .ch');
    if (letters.length) gsap.from(letters, { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: '.footer-mark', start: 'top 92%', once: true } });
  });

  // ---------- Magnetic elements ----------
  if (finePointer) {
    add(() => {
      $$('.magnetic').forEach(el => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
        el.addEventListener('pointermove', e => { const b = el.getBoundingClientRect(); xTo((e.clientX - b.left - b.width / 2) * 0.25); yTo((e.clientY - b.top - b.height / 2) * 0.3); }, { signal });
        el.addEventListener('pointerleave', () => { gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, .4)', overwrite: true }); }, { signal });
      });
    });
  }

  // Refresh measurements once images/fonts settle
  const refresh = () => { if (alive) ScrollTrigger.refresh(); };
  if (document.readyState === 'complete') requestAnimationFrame(refresh);
  else window.addEventListener('load', refresh, { signal });
  document.fonts.ready.then(refresh);
  // (No refresh per lazy screenshot: they have fixed width/height + aspect-ratio, so nothing shifts,
  // and a full refresh mid-scroll is a visible hitch.)

  return () => {
    alive = false;
    ac.abort();
    mm.revert();
    ctx.revert();
    undo.forEach(fn => fn());
    if (preloader) preloader.style.display = '';
  };
}
