'use client';

import { useMemo } from 'react';
import Link from 'next/link';

import { melanger } from '@/lib/langues/exercices';
import { PLAFOND_REVISION, motsDuJour } from '@/lib/langues/progression';
import { JoueurLecon } from './JoueurLecon';
import { useProgression } from './useProgression';

/**
 * La revision du jour : les mots arrives a echeance (20 au plus). S'il n'y en
 * a pas, on peut quand meme s'entrainer sur dix mots deja appris au hasard.
 */
export function Revision({ langue, lexique, audios }) {
  const { etat } = useProgression();
  const lex = useMemo(() => new Map(lexique.map((m) => [m.id, m])), [lexique]);
  const libre = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('libre');
  if (!etat) return null;
  let ids = motsDuJour(etat, langue.cle).slice(0, PLAFOND_REVISION);
  if (!ids.length && libre) {
    const appris = Object.keys(etat.mots).filter((k) => k.startsWith(`${langue.cle}/`)).map((k) => k.slice(langue.cle.length + 1));
    ids = melanger(appris).slice(0, 10);
  }
  const mots = ids.map((id) => lex.get(id)).filter(Boolean);
  if (!mots.length) {
    const appris = Object.keys(etat.mots).some((k) => k.startsWith(`${langue.cle}/`));
    return (
      <div className="mx-auto mt-10 max-w-xl rounded-3xl bg-paper p-6 text-center shadow-soft ring-1 ring-nuit-900/5">
        <p className="font-display text-2xl font-bold text-nuit-900">{appris ? 'Rien à revoir aujourd’hui' : 'Pas encore de mots à revoir'}</p>
        <p className="mt-2 leading-relaxed text-nuit-700">
          {appris
            ? 'Chaque mot revient juste avant que tu l’oublies : demain, dans trois jours, dans une semaine. Reviens demain, ou entraîne-toi quand même.'
            : 'Les mots de tes leçons arriveront ici au bon moment pour les revoir. Commence par une leçon.'}
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {appris && <a href="?libre" className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A]">M’entraîner quand même</a>}
          <Link href={`/${langue.cle}`} className="inline-flex min-h-[48px] items-center justify-center rounded-2xl px-5 font-bold text-nuit-900 ring-2 ring-nuit-900/15">Retour au chemin</Link>
        </div>
      </div>
    );
  }
  return (
    <JoueurLecon
      langue={langue}
      lecon={{ id: 'revision', titre: 'Révision' }}
      nouveaux={[]}
      connus={lexique}
      autresPhrases={[]}
      fiche={null}
      audios={audios}
      revision={{ mots }}
      retour={`/${langue.cle}`}
    />
  );
}
