'use client';

// Une « vue » a chaque page (src/lib/suivi.js). Monte une fois, dans le layout.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

import { langueDuChemin, suivre } from '@/lib/suivi';

export function Suivi() {
  const chemin = usePathname();
  useEffect(() => {
    if (!chemin) return;
    // L'administration et l'atelier ne sont pas l'audience.
    if (chemin.startsWith('/admin') || chemin.startsWith('/atelier')) return;
    suivre('vue', { k: chemin, l: langueDuChemin(chemin) });
  }, [chemin]);
  return null;
}

export default Suivi;
