// Page side of the lanyard: runs the engine in a Web Worker when the browser supports WebGL on an
// OffscreenCanvas (Chrome, Edge, Firefox, Safari 17+), otherwise on the main thread (lib/lanyard.js →
// mountLanyard). Either way it returns the same API: { update, prepare, play, destroy }.
//
// In worker mode this file only keeps the <canvas> element, sends size / visibility / pointer events to the
// worker, and applies the cursor the worker asks for. It also keeps the card's on-screen box (sent by the
// worker) so it can decide *synchronously* whether a press / touch is on the card.

const canRunInWorker = () =>
  typeof Worker !== 'undefined' &&
  typeof OffscreenCanvas !== 'undefined' &&
  typeof HTMLCanvasElement !== 'undefined' &&
  'transferControlToOffscreen' in HTMLCanvasElement.prototype;

function mountInWorker(container, options) {
  return new Promise(resolve => {
    const canvas = document.createElement('canvas');
    canvas.className = 'lanyard-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.touchAction = 'pan-y';
    // Invisible (but still its own composited layer) until the drop starts: nothing of the card can show
    // over the static placeholder early, and revealing it later costs the browser nothing.
    if (options.autoplay === false) canvas.style.opacity = '0.01';
    container.appendChild(canvas);

    let worker;
    let offscreen;
    try {
      offscreen = canvas.transferControlToOffscreen();
      worker = new Worker(new URL('./lanyard.worker.js', import.meta.url), { type: 'module' });
    } catch {
      canvas.remove();
      resolve(null);
      return;
    }

    const { gate, ...cloneable } = options; // functions can't be sent to a worker
    void gate;
    const sizeNow = () => ({ width: container.clientWidth, height: container.clientHeight, dpr: window.devicePixelRatio || 1 });
    const send = (type, data, transfer) => worker.postMessage({ type, ...data }, transfer || []);

    let state = 'starting';
    let bounds = null; // the card's box in the canvas, 0–1, y down
    let onPrepared = null;
    let prepareOnce = null;
    let alive = true;
    let startTimeout = 0;
    let sizeFrame = 0;
    let moveFrame = 0;
    let pendingMove = null;

    const cleanup = () => {
      alive = false;
      clearTimeout(startTimeout);
      cancelAnimationFrame(sizeFrame);
      cancelAnimationFrame(moveFrame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onCancel);
      canvas.removeEventListener('lostpointercapture', onCancel);
      canvas.removeEventListener('touchstart', onTouchStart);
      worker.terminate();
      canvas.remove();
    };
    const fail = reason => {
      if (state !== 'starting') return;
      if (reason) console.warn('Lanyard worker unavailable, using the main thread:', reason);
      state = 'failed';
      cleanup();
      resolve(null);
    };

    worker.onmessage = ({ data }) => {
      switch (data.type) {
        case 'ready':
          state = 'ready';
          clearTimeout(startTimeout);
          send('size', sizeNow()); // the page may have been resized while the worker was starting
          resolve(api);
          break;
        case 'unsupported': fail(data.reason); break;
        case 'cursor': canvas.style.cursor = data.value; break;
        case 'bounds': bounds = data.rect; break;
        case 'prepared': onPrepared?.(); break;
        default:
      }
    };
    worker.onerror = event => fail(event.message || 'worker error');
    startTimeout = setTimeout(() => fail('the worker did not start in time'), 15000);

    // ---- relay: size, visibility, pointer
    const sendSize = () => {
      if (sizeFrame || !alive) return;
      sizeFrame = requestAnimationFrame(() => {
        sizeFrame = 0;
        if (alive && state === 'ready') send('size', sizeNow());
      });
    };
    const resizeObserver = new ResizeObserver(sendSize);
    requestAnimationFrame(() => { if (alive) resizeObserver.observe(container); });
    const intersectionObserver = new IntersectionObserver(([entry]) => send('visible', { value: entry.isIntersecting }));
    intersectionObserver.observe(container);
    const onVisibility = () => { if (!document.hidden) send('wake'); };
    document.addEventListener('visibilitychange', onVisibility);

    const local = event => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top, w: rect.width, h: rect.height, pointerId: event.pointerId, pointerType: event.pointerType, button: event.button };
    };
    const onCard = e => {
      if (!bounds || !e.w || !e.h) return false;
      const x = e.x / e.w;
      const y = e.y / e.h;
      const m = 0.006;
      return x >= bounds[0] - m && x <= bounds[2] + m && y >= bounds[1] - m && y <= bounds[3] + m;
    };
    const flushMove = () => {
      moveFrame = 0;
      if (pendingMove) send('pointer', { kind: 'move', e: pendingMove });
      pendingMove = null;
    };
    const onDown = event => {
      const e = local(event);
      if (onCard(e) && event.button <= 0) {
        canvas.setPointerCapture?.(event.pointerId);
        event.preventDefault();
      }
      send('pointer', { kind: 'down', e });
    };
    const onMove = event => {
      pendingMove = local(event); // at most one per frame
      if (!moveFrame) moveFrame = requestAnimationFrame(flushMove);
    };
    const finish = kind => event => {
      flushMove();
      send('pointer', { kind, e: local(event) });
    };
    const onUp = finish('up');
    const onCancel = finish('cancel');
    const onTouchStart = event => {
      if (event.touches.length !== 1) return;
      const touch = event.touches[0];
      const rect = canvas.getBoundingClientRect();
      if (onCard({ x: touch.clientX - rect.left, y: touch.clientY - rect.top, w: rect.width, h: rect.height })) event.preventDefault();
    };
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onCancel);
    canvas.addEventListener('lostpointercapture', onCancel);
    canvas.addEventListener('touchstart', onTouchStart, { passive: false });

    const api = {
      update: next => send('update', { options: next }),
      prepare: () => (prepareOnce ||= new Promise(done => {
        onPrepared = done;
        send('prepare');
      })),
      play: () => {
        send('play');
        canvas.style.opacity = '';
      },
      destroy: () => {
        if (!alive) return;
        if (state === 'ready') send('destroy'); // lets the worker free its GL context first
        state = 'destroyed';
        cleanup();
      }
    };

    send('init', {
      canvas: offscreen,
      options: cloneable,
      size: sizeNow(),
      reducedMotion: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    }, [offscreen]);
  });
}

/** Mounts the lanyard; resolves with { update, prepare, play, destroy } or null when WebGL is unavailable. */
export async function mountLanyardClient(container, options = {}) {
  if (!options.forceMainThread && canRunInWorker()) {
    const api = await mountInWorker(container, options);
    if (api) return api;
  }
  // main thread: the engine itself is ~80 ms of script, so wait for a still moment first
  await options.gate?.();
  const { mountLanyard } = await import('./lanyard');
  return mountLanyard(container, options);
}
