// Web Worker that runs the lanyard engine (lib/lanyard.js → createLanyard) on an OffscreenCanvas.
// Everything heavy — loading three.js, decoding the photos, building the lighting map, compiling the
// shaders, the physics and every frame of drawing — happens here, so nothing on the page's main thread
// (scroll animations, React, the preloader) can make the card stutter, and the card can't slow the page.
// The page (lib/lanyard-client.js) only forwards size, visibility and pointer events.
import { createLanyard } from './lanyard';

let core = null;
const post = (type, data) => self.postMessage({ type, ...data });

self.onmessage = ({ data }) => {
  switch (data.type) {
    case 'init': {
      if (typeof requestAnimationFrame === 'undefined' || typeof OffscreenCanvas === 'undefined') {
        post('unsupported', { reason: 'no requestAnimationFrame / OffscreenCanvas in workers' });
        return;
      }
      try {
        core = createLanyard({
          canvas: data.canvas,
          reducedMotion: data.reducedMotion,
          size: () => data.size,
          cursor: value => post('cursor', { value }),
          bounds: rect => post('bounds', { rect })
          // capture / release / touchAction / reveal: the page owns the element, so it does these itself
        }, data.options);
      } catch (error) {
        post('unsupported', { reason: String(error) });
        return;
      }
      if (core) post('ready');
      else post('unsupported', { reason: 'WebGL unavailable in the worker' });
      break;
    }
    case 'prepare':
      core?.prepare().then(() => post('prepared'));
      break;
    case 'play': core?.play(); break;
    case 'update': core?.update(data.options); break;
    case 'size': core?.resize(data.width, data.height, data.dpr); break;
    case 'visible': core?.setVisible(data.value); break;
    case 'wake': core?.wake(); break;
    case 'pointer': core?.pointer(data.kind, data.e); break;
    case 'destroy':
      core?.destroy();
      core = null;
      self.close();
      break;
    default:
  }
};
