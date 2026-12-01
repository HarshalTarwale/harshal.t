# harshal.t — portfolio

The portfolio of Harshal Tarwale, Full Stack Developer & UI/UX Designer. It's a single page built with Next.js 16 (App Router, TypeScript).

It's a faithful port of the finished HTML/CSS/JS design in `DESIGN.zip`, which is kept locally and not in git because it's 150 MB. The design keeps the same layout, copy, colours, type, motion and WebGL effects.

## Run it

```sh
npm install
npm run dev      # http://localhost:3000  (use localhost, not 127.0.0.1: Next blocks dev assets on other hosts)
npm run build    # production build (the page is prerendered as static HTML)
npm start
```

## Where things live

| Path | What |
|------|------|
| `app/layout.tsx` | metadata, and the boot script that sets `html.js` / `html.motion` / `html.return-visit` before first paint |
| `app/page.tsx` | composes the sections in order |
| `app/globals.css` | the design's `fonts.css` + `styles.css` + `hero.css` + `site.css`, unchanged; keeps the `--fs` big-screen scale |
| `data/site.ts` | all repeatable copy: links, services, case studies, more builds, process steps, stats, toolkit |
| `components/Sections.tsx`, `SectionsBottom.tsx` | section markup (server components) |
| `components/Header.tsx` | header island + Gooey Nav |
| `components/HeroArt.tsx`, `DarkVeil.jsx` | hero WebGL background (React Bits Dark Veil); ember-trail fallback without WebGL2 |
| `components/LanyardStage.tsx` | 3D ID badge, loaded lazily when About comes near |
| `components/BriefForm.tsx` | project brief → prepared WhatsApp message |
| `components/Effects.tsx` | starts `lib/motion.ts` + `lib/interactions.ts` after hydration and tears them down on unmount |
| `lib/motion.ts` | Lenis + GSAP (ScrollTrigger, SplitText, ScrambleText): preloader, reveals, marquees, stacked cases, pinned process, previews, magnetic |
| `lib/gooey-nav.js`, `lib/lanyard.js`, `lib/ember.js` | the design's WebGL engines, wrapped as init → cleanup |
| `public/assets/` | fonts, screenshots, lanyard card images, icons |
| `public/licenses/` | font and library licences (React Bits code is MIT + Commons Clause: fine to use on this site, not to resell) |

## Updating content

- **New project:** add an entry to `cases` or `moreBuilds` in `data/site.ts`. Then put two screenshots in `public/assets/work/`: `name.jpg` (1440×900) and `name-m.jpg` (390×844).
- **Stats, services, process steps, links:** edit them in `data/site.ts`.

## Rules carried over from the design

- These were removed on purpose; don't bring them back: the custom cursor, the hero cursor glow or mouse-following headline, other hero backgrounds, social-icon tooltips, header hide-on-scroll, and the name on the ID card front.
- Every WebGL/GSAP piece is client-only and disposes itself on unmount, so it's safe under StrictMode. `prefers-reduced-motion` turns off the preloader, WebGL, smooth scroll and pinning.

## Performance notes (keep these when changing things)

- **ID badge (lanyard) runs in a Web Worker.** Loading three.js, building the lighting, compiling shaders, the physics and every frame of drawing happen off the main thread, so nothing on the page (scroll animations, React, the preloader) can make the card stutter:
  - `lib/lanyard.js` is the engine, independent of the page (`createLanyard(host, …)`); `lib/lanyard.worker.js` runs it on an `OffscreenCanvas`; `lib/lanyard-client.js` is the page side (canvas, size / visibility / mouse relay) and falls back to the main thread (`mountLanyard`) in browsers that can't do WebGL in a worker.
  - It starts a moment after the hero intro and the drop plays once the card is on screen and ready (`components/LanyardStage.tsx`).
  - The static placeholder photo is its own GPU layer (`will-change: opacity`) so its fade-out doesn't cause a hitch, and it's a small 720 px copy (`card-front-sm.webp`).
  - `three` is pinned to `0.187.0`, because the lighting-map warm-up uses PMREMGenerator internals.
- **Header glass:** the refraction filter is painted once, invisibly, after the intro, so the first scroll doesn't pay for compiling its shaders. Its maps and canvas re-measure once a resize settles, not on every frame.
- **Motion:** Lenis runs first in the GSAP ticker, so scroll reads happen before style writes. Endless tweens (marquees, the orb) pause off screen. Hover previews only animate when they're showing.
- **CSS** (`app/globals.css` sections 5–6): GPU layers for the scroll-driven transforms, a smaller grain layer, and a GPU-only status-dot pulse. Contact blobs pause off screen and stay still on touch devices. There are layout fixes for tablet portrait and landscape phones.
- Card images are WebP: front 249 KB (was 1.4 MB PNG), back lossless.
- **Hero background after a window resize:** `components/DarkVeil.jsx` creates a fresh field texture per size (an immutable texture can't be re-sized; the upstream code didn't handle that, so the hero showed only a bottom-left rectangle after the window grew).
