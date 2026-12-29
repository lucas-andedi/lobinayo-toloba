'use client';

// LA SCENE QUI PARLE. On touche un personnage : il dit sa replique avec sa voix, sa bulle
// s'ouvre et il se balance pendant qu'il parle. Quand la scene arrive a l'ecran, le dialogue
// se joue de lui-meme : avec le son si la personne a deja touche la page (les navigateurs
// interdisent le son avant tout geste), sinon en bulles seules, avec l'invitation a toucher.
//
//   <SceneVivante scene={...} repliques={[{ qui: 0, texte, fr, src }]} />
//   qui = indice du personnage (de gauche a droite) ; src = adresse du son (absent : bulle seule)

import { useCallback, useEffect, useRef, useState } from 'react';
import { Hand, Loader2, Play, Square } from 'lucide-react';
import { son } from '@/lib/tts/version-sons';
import { unSonJoue } from '@/lib/un-seul-son';
import { Scene } from './Scene';
import { Precharge } from '@/components/tts/vitrine/Precharge';

export function SceneVivante({ scene, repliques = [], className = '', auto = true, titre, sombre = false, superpose = false, onReplique }) {
  const [parle, setParle] = useState(null); // indice de la replique en cours
  const [enDialogue, setEnDialogue] = useState(false);
  const [charge, setCharge] = useState(false); // la replique est demandee, pas encore audible
  const [vu, setVu] = useState(false);
  const audio = useRef(null);
  const boite = useRef(null);
  const minuteur = useRef(null);
  const suite = useRef(false);

  const arreter = useCallback(() => {
    suite.current = false;
    clearTimeout(minuteur.current);
    audio.current?.pause();
    setParle(null);
    setEnDialogue(false);
  }, []);

  const dire = useCallback((k, enchainer) => {
    const r = repliques[k];
    if (!r) { arreter(); return; }
    clearTimeout(minuteur.current);
    audio.current?.pause();
    setParle(k);
    onReplique?.(r, k);
    const apres = () => {
      if (enchainer && suite.current && k + 1 < repliques.length) minuteur.current = setTimeout(() => dire(k + 1, true), 350);
      else { setParle(null); setEnDialogue(false); suite.current = false; }
    };
    const peutSonner = typeof navigator !== 'undefined' && (navigator.userActivation ? navigator.userActivation.hasBeenActive : true);
    if (r.src && (peutSonner || !enchainer)) {
      const a = new Audio(son(r.src));
      audio.current = a;
      setCharge(true);
      a.onplaying = () => setCharge(false);
      a.onended = () => { setCharge(false); apres(); };
      // Coupee par un autre son du site : la scene s'arrete la.
      a.onpause = () => { setCharge(false); if (a.ended) return; clearTimeout(minuteur.current); suite.current = false; setParle(null); setEnDialogue(false); };
      a.onerror = () => { setCharge(false); minuteur.current = setTimeout(apres, 1800); };
      a.play().catch(() => { setCharge(false); minuteur.current = setTimeout(apres, 1800); });
    } else {
      // Bulle seule : le temps de la lire.
      minuteur.current = setTimeout(apres, 900 + 55 * r.texte.length);
    }
  }, [repliques, arreter, onReplique]);

  const jouerTout = useCallback(() => {
    suite.current = true;
    setEnDialogue(true);
    dire(0, true);
  }, [dire]);

  // Toucher un personnage : sa replique suivante (il peut en avoir plusieurs).
  const derniere = useRef({});
  const toucher = useCallback((i) => {
    const siennes = repliques.map((r, k) => [r, k]).filter(([r]) => r.qui === i);
    if (!siennes.length) return;
    const n = ((derniere.current[i] ?? -1) + 1) % siennes.length;
    derniere.current[i] = n;
    suite.current = false;
    setEnDialogue(false);
    dire(siennes[n][1], false);
  }, [repliques, dire]);

  // A l'ecran : le dialogue se joue une fois.
  useEffect(() => {
    const el = boite.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && e.intersectionRatio > 0.55) {
        setVu(true);
        if (auto && !suite.current && parle === null && !unSonJoue()) jouerTout();
        io.disconnect();
      }
    }, { threshold: [0.55] });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto]);

  useEffect(() => () => { clearTimeout(minuteur.current); audio.current?.pause(); }, []);
  // Changer de repliques (autre langue) : on repart de zero.
  useEffect(() => { arreter(); derniere.current = {}; }, [repliques, arreter]);

  const r = parle !== null ? repliques[parle] : null;
  const bulles = (scene.personnages || []).map((_, i) => (r && r.qui === i ? r.bulle || r.texte : null));
  return (
    <div ref={boite} className="relative">
      <Precharge sources={repliques.filter((x) => x.src).map((x) => x.src)} />
      <div className={className}>
        <Scene scene={scene} className="block h-auto w-full" titre={titre} parle={r ? r.qui : null} onPersonnage={toucher} bulles={bulles} />
      </div>
      {/* Sous l'image, pour ne pas cacher les personnages ; posees sur la scene (superpose) seulement si elle est large, a partir de sm. */}
      <div className={`pointer-events-none flex items-end justify-between gap-2 pt-2 ${superpose ? 'sm:absolute sm:inset-x-0 sm:bottom-0 sm:gap-3 sm:p-4' : ''}`}>
        <p className={`min-w-0 flex-1 rounded-2xl px-3 py-2 text-sm ${superpose ? 'sm:max-w-[75%] sm:flex-none' : ''} leading-snug transition motion-reduce:transition-none ${r ? 'opacity-100' : 'opacity-0'} ${sombre ? 'bg-nuit-900/80 text-creme' : 'bg-paper/90 text-nuit-800'}`}>
          {r ? r.fr : '\u00a0'}
        </p>
        <button
          type="button"
          onClick={enDialogue ? arreter : jouerTout}
          className="pointer-events-auto inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-nuit-900/85 px-4 text-sm font-bold text-creme backdrop-blur hover:bg-nuit-900"
        >
          {charge ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden /> : enDialogue ? <Square className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
          {charge ? 'Chargement…' : enDialogue ? 'Arrêter' : 'Écouter la scène'}
        </button>
      </div>
      {vu && parle === null && !enDialogue ? (
        <p className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-or-400 px-3 py-1 text-xs font-bold text-nuit-900 shadow-md motion-safe:animate-bounce sm:left-4 sm:top-4">
          <Hand className="h-3.5 w-3.5" aria-hidden /> Touchez un personnage
        </p>
      ) : null}
    </div>
  );
}

export default SceneVivante;
