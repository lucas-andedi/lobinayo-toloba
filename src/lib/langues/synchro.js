'use client';

// LOBINAYO Toloba. L'etat de la synchronisation de la progression avec le
// compte (components/langues/SynchroProgression.jsx l'ecrit, la page « Mon
// parcours » le lit). Un tout petit magasin : une date dans localStorage et un
// evenement « langues-synchro » quand elle change.

import { useEffect, useState } from 'react';

const CLE = 'lobinayo:langues:synchro';

export function derniereSynchro() {
  try {
    return window.localStorage.getItem(CLE);
  } catch {
    return null;
  }
}

export function noterSynchro(quand) {
  try {
    if (quand) window.localStorage.setItem(CLE, quand);
    else window.localStorage.removeItem(CLE);
  } catch {
    // stockage refuse : la page dira seulement « enregistree sur ton compte »
  }
  window.dispatchEvent(new Event('langues-synchro'));
}

/** La date de la derniere synchronisation reussie (ISO), ou null. */
export function useDerniereSynchro() {
  const [d, setD] = useState(null);
  useEffect(() => {
    const relire = () => setD(derniereSynchro());
    relire();
    window.addEventListener('langues-synchro', relire);
    return () => window.removeEventListener('langues-synchro', relire);
  }, []);
  return d;
}

// Avant de se deconnecter, on envoie ce qui n'est pas encore parti : le
// composant de synchronisation s'inscrit ici, la deconnexion l'appelle.
let vidange = null;
export function inscrireVidange(fn) {
  vidange = fn;
  return () => {
    if (vidange === fn) vidange = null;
  };
}
export async function viderAvantDeconnexion(delai = 4000) {
  if (!vidange) return;
  await Promise.race([vidange().catch(() => {}), new Promise((ok) => setTimeout(ok, delai))]);
}
