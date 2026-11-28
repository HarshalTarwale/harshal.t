// "The preloader and hero entrance are done (or were skipped)": heavy, deferrable work such as
// preparing the lanyard waits for this, so it never competes with the first impression.
const INTRO_DONE = 'ht:intro-done';
type IntroWindow = Window & { __htIntroDone?: boolean };

export function announceIntroDone() {
  (window as IntroWindow).__htIntroDone = true;
  window.dispatchEvent(new Event(INTRO_DONE));
}

/** Calls `cb` once the intro is done (immediately if it already is). Returns an unsubscribe. */
export function onIntroDone(cb: () => void): () => void {
  if ((window as IntroWindow).__htIntroDone) {
    cb();
    return () => {};
  }
  window.addEventListener(INTRO_DONE, cb, { once: true });
  return () => window.removeEventListener(INTRO_DONE, cb);
}

/** requestIdleCallback with a fallback (Safari) and a deadline. */
export function whenIdle(cb: () => void, timeout = 1500): () => void {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(cb, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(cb, 200);
  return () => clearTimeout(id);
}
