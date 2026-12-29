'use client';

// La demonstration du haut de page : un metier, une langue, une voix, et on ecoute.

import { useState } from 'react';
import { BoutonLecture, Onde } from './Lecteur';
import { Precharge } from './Precharge';
import { EMOTIONS_TTS, NOM_LANGUE_TTS, NOM_VOIX_TTS, USAGES } from '@/lib/tts/vitrine';

const AVEC_SON = USAGES.filter((u) => u.texte);
const NOM_EMOTION = Object.fromEntries(EMOTIONS_TTS);

export function Demonstration() {
  const [i, setI] = useState(0);
  const u = AVEC_SON[i];
  const src = `/tts/usages/${u.cle}.mp3`;
  return (
    <div className="rounded-[1.75rem] bg-creme/[0.06] p-4 ring-1 ring-creme/15 sm:p-5">
      <Precharge sources={AVEC_SON.map((x) => `/tts/usages/${x.cle}.mp3`)} />
      <div role="tablist" aria-label="Exemples par métier" className="flex flex-wrap gap-1.5">
        {AVEC_SON.map((x, k) => (
          <button
            key={x.cle}
            type="button"
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`min-h-[36px] rounded-full px-3 text-xs font-bold transition motion-reduce:transition-none ${
              k === i ? 'bg-or-400 text-nuit-900' : 'bg-creme/10 text-creme/85 hover:bg-creme/20'
            }`}
          >
            {x.titre.split(/[ ,]/)[0]}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="mt-4 rounded-2xl bg-paper p-5 text-nuit-900">
        <p className="flex flex-wrap gap-x-2 text-xs font-bold uppercase tracking-wider text-brique-600">
          <span>{NOM_LANGUE_TTS[u.langue]}</span><span aria-hidden>·</span>
          <span>{NOM_VOIX_TTS[u.voix]}</span>
          {u.emotion !== 'neutre' ? (<><span aria-hidden>·</span><span>{NOM_EMOTION[u.emotion]}</span></>) : null}
        </p>
        <p lang={u.langue === 'kiswahili' ? 'sw' : u.langue === 'lingala' ? 'ln' : u.langue === 'kikongo' ? 'kg' : 'lua'} className="mt-3 min-h-[5.5rem] font-display text-xl leading-snug sm:text-2xl">
          {u.texte}
        </p>
        <p className="mt-2 text-sm text-ardoise">{u.fr}</p>
        <div className="mt-5 flex items-center gap-4">
          <BoutonLecture src={src} libelle={`${u.titre}, ${NOM_LANGUE_TTS[u.langue]}`} taille="lg" />
          <Onde src={src} />
        </div>
      </div>
      <p className="mt-3 px-1 text-xs text-creme/60">Généré par Toloba TTS, sans retouche.</p>
    </div>
  );
}
