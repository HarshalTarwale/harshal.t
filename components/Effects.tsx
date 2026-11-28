'use client';

import { useEffect } from 'react';
import { initInteractions } from '@/lib/interactions';
import { initMotion } from '@/lib/motion';

// Runs the page-wide behaviour once the server-rendered markup is hydrated, and tears it all
// down again on unmount. Rendered last in the page so every section is in the DOM.
export function Effects() {
  useEffect(() => {
    const stopInteractions = initInteractions();
    const stopMotion = initMotion();
    return () => {
      stopMotion();
      stopInteractions();
    };
  }, []);
  return null;
}
