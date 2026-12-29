'use client';

import { useEffect } from 'react';
import { enregistrerSW } from '@/lib/pwa';

/** Installe le service worker apres le chargement (jamais en developpement : il garderait de vieilles pages). */
export function EnregistrerSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    const go = () => enregistrerSW();
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
  }, []);
  return null;
}
