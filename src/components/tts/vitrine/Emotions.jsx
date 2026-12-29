'use client';

// La meme phrase, la meme voix, huit emotions.

import { useState } from 'react';
import { BoutonLecture, Onde } from './Lecteur';
import { EMOTIONS_TTS, PHRASE_EMOTIONS } from '@/lib/tts/vitrine';

const VOIX = [['jeune-femme', 'Jeune femme'], ['jeune-homme', 'Jeune homme']];

export function Emotions() {
  const [voix, setVoix] = useState('jeune-femme');
  const [emotion, setEmotion] = useState('joie');
  const src = `/tts/emotions/${voix}_${emotion}.mp3`;
  return (
    <div className="rounded-[1.75rem] bg-paper p-5 ring-1 ring-nuit-900/10 sm:p-7">
      <div className="flex flex-wrap items-center gap-2">
        {VOIX.map(([cle, nom]) => (
          <button
            key={cle}
            type="button"
            aria-pressed={cle === voix}
            onClick={() => setVoix(cle)}
            className={`min-h-[40px] rounded-full px-4 text-sm font-bold ${cle === voix ? 'bg-nuit-900 text-creme' : 'bg-creme text-nuit-800 hover:bg-sable/60'}`}
          >
            {nom}
          </button>
        ))}
      </div>
      <p lang="ln" className="mt-5 font-display text-2xl leading-snug">{PHRASE_EMOTIONS.texte}</p>
      <p className="mt-1 text-sm text-ardoise">{PHRASE_EMOTIONS.fr}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {EMOTIONS_TTS.map(([cle, nom]) => (
          <button
            key={cle}
            type="button"
            aria-pressed={cle === emotion}
            onClick={() => setEmotion(cle)}
            className={`min-h-[40px] rounded-full px-4 text-sm font-semibold ${cle === emotion ? 'bg-or-400 text-nuit-900' : 'bg-or-50 text-nuit-800 hover:bg-or-100'}`}
          >
            {nom}
          </button>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-4">
        <BoutonLecture src={src} libelle={`${emotion}, ${voix}`} taille="lg" />
        <Onde src={src} />
      </div>
    </div>
  );
}
