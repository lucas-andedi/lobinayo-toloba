'use client';

// La galerie des voix : les 18 personnages, dans la langue choisie.

import { useState } from 'react';
import { BoutonLecture } from './Lecteur';
import { LANGUES_TTS, PHRASES_GALERIE, VOIX_TTS } from '@/lib/tts/vitrine';

export function Galerie() {
  const [langue, setLangue] = useState('lingala');
  return (
    <div>
      <div role="tablist" aria-label="Langue des voix" className="flex flex-wrap gap-2">
        {LANGUES_TTS.map((l) => (
          <button
            key={l.cle}
            type="button"
            role="tab"
            aria-selected={l.cle === langue}
            onClick={() => setLangue(l.cle)}
            className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${l.cle === langue ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10 hover:bg-sable/60'}`}
          >
            {l.nom}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-ardoise">
        Chaque voix lit : <span className="italic text-nuit-800">{PHRASES_GALERIE[langue].join(' ')}</span>
      </p>

      <div role="tabpanel" className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {VOIX_TTS.map((g) => (
          <div key={g.groupe} className="rounded-2xl bg-paper p-4 ring-1 ring-nuit-900/10">
            <h3 className="px-1 text-sm font-bold uppercase tracking-wider text-ardoise">{g.groupe}</h3>
            <ul className="mt-3 grid gap-2">
              {g.voix.map(([cle, nom]) => (
                <li key={cle} className="flex items-center gap-3 rounded-xl bg-creme px-3 py-2">
                  <BoutonLecture src={`/tts/voix/${langue}/${cle}.mp3`} libelle={`${nom}, ${langue}`} taille="sm" />
                  <span className="font-semibold">{nom}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
