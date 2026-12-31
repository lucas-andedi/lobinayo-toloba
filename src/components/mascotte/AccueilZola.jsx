'use client';

import { useEffect, useState } from 'react';

import { serie } from '@/lib/langues/progression';
import { accueil } from '@/lib/zola';
import { useProgression } from '@/components/langues/useProgression';
import { ZolaBulle } from './Zola';

/**
 * Zola accueille l'eleve sur la page d'une langue, selon ce qu'il a deja fait
 * (sur cet appareil) : premiere visite, serie en cours, lecon du jour faite,
 * retour apres une absence. Rien avant l'hydratation : la page statique ne
 * connait pas l'appareil.
 */
export function AccueilZola({ langue, nom }) {
  const { etat } = useProgression();
  const [message, setMessage] = useState(null);
  useEffect(() => {
    if (!etat) return;
    const faites = Object.keys(etat.lecons || {}).filter((k) => k.startsWith(`${langue}/`)).length;
    const jours = Object.keys(etat.jours || {}).sort();
    setMessage(accueil({ langue, nom, faites, s: serie(etat), heure: new Date().getHours(), dernierJour: jours[jours.length - 1] }));
  }, [etat, langue, nom]);
  if (!message) return <div className="mb-8 min-h-[96px]" aria-hidden />;
  return (
    <ZolaBulle humeur={message.humeur} taille="h-24 w-24" className="zola-arrive mb-8 max-w-3xl" fond="bg-paper">
      <p className="text-lg leading-snug">{message.texte}</p>
    </ZolaBulle>
  );
}
