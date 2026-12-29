'use client';

// La video de presentation, sans gaspiller les donnees : seule l'image d'apercu
// (30 Ko) se charge ; la video ne part que quand on appuie sur lecture. Format
// vertical sur un telephone tenu droit, horizontal ailleurs.

import { useRef, useState } from 'react';
import { Play } from 'lucide-react';

export function VideoSpot({ large, haut, titre, duree = '1 min', poids = '6 Mo', className = '' }) {
  const [src, setSrc] = useState(null);
  const [vertical, setVertical] = useState(false);
  const video = useRef(null);

  const lancer = () => {
    const v = window.matchMedia('(max-width: 639px) and (orientation: portrait)').matches;
    setVertical(v);
    setSrc(v ? haut.src : large.src);
  };

  return (
    <div className={className}>
      {src ? (
        <video ref={video} src={src} poster={vertical ? haut.poster : large.poster} controls autoPlay playsInline preload="auto"
          className={`mx-auto block w-full rounded-[1.75rem] bg-nuit-900 shadow-lift ${vertical ? 'max-w-[360px]' : ''}`}
          style={{ aspectRatio: vertical ? '9 / 16' : '16 / 9' }} />
      ) : (
        <button type="button" onClick={lancer} aria-label={`Lire la vidéo : ${titre} (${duree})`}
          className="group relative mx-auto block w-full max-w-[360px] overflow-hidden rounded-[1.75rem] bg-nuit-900 shadow-lift ring-1 ring-nuit-900/10 sm:max-w-none">
          <picture>
            <source media="(max-width: 639px) and (orientation: portrait)" srcSet={haut.poster} />
            <img src={large.poster} alt="" loading="lazy" decoding="async" className="block h-auto w-full transition duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
          </picture>
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-nuit-900/70 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-left">
            <span className="inline-flex min-h-[52px] items-center gap-3 rounded-full bg-or-400 py-2 pl-2 pr-5 font-bold text-nuit-900 shadow-glow transition group-hover:scale-105 motion-reduce:transition-none">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-nuit-900 text-or-300"><Play className="ml-0.5 h-5 w-5" aria-hidden /></span>
              Regarder
            </span>
            <span className="rounded-full bg-nuit-900/75 px-3 py-1 text-sm font-semibold text-creme">{duree} · {poids}</span>
          </span>
        </button>
      )}
    </div>
  );
}
