'use client';

import { useSyncExternalStore } from 'react';

type Cur = 'inr' | 'usd';

// The boot script in layout.tsx sets <html data-currency> before first paint (saved choice, else the
// visitor's timezone). Prices for both currencies are in the HTML; CSS shows the right one.
const read = (): Cur => (document.documentElement.dataset.currency === 'usd' ? 'usd' : 'inr');
const subscribe = (cb: () => void) => { window.addEventListener('ht-currency', cb); return () => window.removeEventListener('ht-currency', cb); };

export function CurrencySwitch() {
  const cur = useSyncExternalStore(subscribe, read, () => 'inr' as Cur);
  const set = (next: Cur) => {
    document.documentElement.dataset.currency = next;
    try { localStorage.setItem('ht-currency', next); } catch {}
    window.dispatchEvent(new Event('ht-currency'));
  };
  return (
    <div className="cur-switch" role="group" aria-label="Show prices in">
      <button type="button" aria-pressed={cur === 'inr'} onClick={() => set('inr')}>₹ India</button>
      <button type="button" aria-pressed={cur === 'usd'} onClick={() => set('usd')}>$ International</button>
    </div>
  );
}
