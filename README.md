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
