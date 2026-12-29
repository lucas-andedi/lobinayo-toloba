'use client';

// Un seul lecteur pour toute la vitrine : lancer un extrait arrete le precedent.

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { son } from '@/lib/tts/version-sons';

const Ctx = createContext(null);

export function LecteurProvider({ children }) {
  const audio = useRef(null);
  const [courant, setCourant] = useState(null);
  const [joue, setJoue] = useState(false);

  useEffect(() => {
    const a = new Audio();
    a.preload = 'none';
    a.addEventListener('play', () => setJoue(true));
    a.addEventListener('pause', () => setJoue(false));
    a.addEventListener('ended', () => setJoue(false));
    audio.current = a;
    return () => a.pause();
  }, []);

  const basculer = useCallback((src) => {
    const a = audio.current;
    if (!a) return;
    if (courant === src && !a.paused) {
      a.pause();
      return;
    }
    if (courant !== src) {
      a.src = son(src);
      setCourant(src);
    }
    a.currentTime = 0;
    a.play().catch(() => setJoue(false));
  }, [courant]);

  return <Ctx.Provider value={{ basculer, courant, joue }}>{children}</Ctx.Provider>;
}

export function useLecteur() {
  return useContext(Ctx);
}

/** Bouton rond lecture / pause. */
export function BoutonLecture({ src, libelle, taille = 'md', clair = false }) {
  const l = useLecteur();
  const actif = l?.courant === src && l?.joue;
  const dim = taille === 'lg' ? 'h-14 w-14' : taille === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const ico = taille === 'lg' ? 'h-6 w-6' : 'h-4 w-4';
  return (
    <button
      type="button"
      onClick={() => l?.basculer(src)}
      aria-label={`${actif ? 'Arrêter' : 'Écouter'} : ${libelle}`}
      aria-pressed={actif}
      className={`inline-flex ${dim} shrink-0 items-center justify-center rounded-full transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none ${
        clair ? 'bg-creme text-nuit-900 hover:bg-or-100' : 'bg-nuit-900 text-creme hover:bg-nuit-800'
      }`}
    >
      {actif ? <Pause className={ico} aria-hidden /> : <Play className={`${ico} translate-x-[1px]`} aria-hidden />}
    </button>
  );
}

/** Barres animees pendant la lecture : on voit ce qui parle. */
export function Onde({ src, clair = false }) {
  const l = useLecteur();
  const actif = l?.courant === src && l?.joue;
  return (
    <span aria-hidden className="flex h-8 items-center gap-[3px]">
      {[0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.85, 0.55, 0.95, 0.65, 0.45, 0.8].map((h, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full ${clair ? 'bg-creme/70' : 'bg-nuit-900/50'} ${actif ? 'animate-onde motion-reduce:animate-none' : ''}`}
          style={{ height: `${Math.round(h * (actif ? 100 : 35))}%`, animationDelay: `${i * 70}ms` }}
        />
      ))}
    </span>
  );
}
