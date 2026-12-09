'use client';

import { useCallback, useEffect, useState } from 'react';

import { lire, ecrire, terminer } from '@/lib/langues/progression';

/**
 * La progression de l'eleve, lue apres le montage (le HTML statique ne connait
 * pas l'appareil : null tant que la page n'est pas hydratee). Se relit quand
 * un autre onglet ou un autre composant ecrit.
 */
export function useProgression() {
  const [etat, setEtat] = useState(null);

  useEffect(() => {
    const relire = () => setEtat(lire());
    relire();
    window.addEventListener('langues-progres', relire);
    window.addEventListener('storage', relire);
    return () => {
      window.removeEventListener('langues-progres', relire);
      window.removeEventListener('storage', relire);
    };
  }, []);

  /** Enregistre une lecon ou une revision terminee ; renvoie le nouvel etat. */
  const enregistrer = useCallback((bilan) => {
    const n = ecrire(terminer(lire(), bilan));
    setEtat(n);
    return n;
  }, []);

  const changerObjectif = useCallback((points) => {
    const n = ecrire({ ...lire(), objectif: points });
    setEtat(n);
  }, []);

  return { etat, enregistrer, changerObjectif };
}
