/* Small interactions from DESIGN/app.js that run with or without motion:
   footer wordmark fit, design ↔ code compare slider, bento tile glow.
   (Button letter-split, clocks, lanyard and the brief form live in their React components.) */
export function initInteractions(): () => void {
  const ac = new AbortController();
  const { signal } = ac;
  const observers: ResizeObserver[] = [];
  let alive = true;

  // ---- Footer wordmark: sized to the real page width (vw includes the scrollbar, so it would overflow) ----
  const wordmark = document.querySelector<HTMLElement>('.fm-inner');
  const box = wordmark?.parentElement;
  if (wordmark && box) {
    let lastBox = 0;
    const fit = (force = true) => {
      const width = box.clientWidth;
      if (!force && width === lastBox) return;
      lastBox = width;
      wordmark.style.fontSize = '';
      const base = parseFloat(getComputedStyle(wordmark).fontSize);
      const current = wordmark.getBoundingClientRect().width;
      if (current > 0) wordmark.style.fontSize = `${(base * width * 0.985) / current}px`;
    };
    fit();
    document.fonts?.ready.then(() => { if (alive) fit(); });
    const ro = new ResizeObserver(() => fit(false));
    ro.observe(box);
    observers.push(ro);
  }

  // ---- Design ↔ code compare slider (native range input = keyboard + touch accessible) ----
  document.querySelectorAll<HTMLElement>('.compare').forEach(compare => {
    const range = compare.querySelector<HTMLInputElement>('.compare-range');
    if (!range) return;
    const update = () => compare.style.setProperty('--pos', `${range.value}%`);
    range.addEventListener('input', update, { signal });
    update();
  });

  // ---- Bento tiles: pointer-tracked glow ----
  document.querySelectorAll<HTMLElement>('.tile').forEach(tile => {
    tile.addEventListener('pointermove', event => {
      const rect = tile.getBoundingClientRect();
      tile.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      tile.style.setProperty('--my', `${event.clientY - rect.top}px`);
    }, { passive: true, signal });
  });

  return () => {
    alive = false;
    ac.abort();
    observers.forEach(o => o.disconnect());
  };
}
