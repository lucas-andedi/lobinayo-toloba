'use client';

// Toloba. L'ACCUEIL qui parle : les scenes de salutation des quatre langues,
// l'une apres l'autre. Les dessins sont rendus cote serveur (ils arrivent ici
// comme des noeuds React, rien de l'imagier ne part dans le JavaScript) ; ce
// composant les fait defiler, fait apparaitre les bulles une a une
// (globals.css, « .salut-actif ») et ecrit le dialogue en dessous.
//
// On l'ecoute : « Écouter la scène » dit les repliques l'une apres l'autre, et
// chaque ligne se touche pour etre dite seule. Les sons de la scene affichee
// sont telecharges en arriere-plan (Precharge) : au clic, ils partent tout de
// suite. Pendant l'ecoute, la scene ne change pas.
//
// Pas de defilement automatique pour qui a demande moins d'animations, ni
// tant que la souris ou le doigt est sur la scene.

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Pause, Volume2 } from 'lucide-react';
import { son } from '@/lib/tts/version-sons';
import { Precharge } from '@/components/tts/vitrine/Precharge';

const DUREE = 9000;
const LIGNES = 3;

export function SalutsAnimes({ scenes }) {
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  const [horsVue, setHorsVue] = useState(false);
  const [parle, setParle] = useState(null); // indice de la ligne dite
  const calme = useRef(false);
  const boite = useRef(null);
  const audio = useRef(null);
  const suite = useRef(null);

  useEffect(() => {
    calme.current = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    // Plus de changement de scene quand on a fait defiler la page plus bas.
    if (!boite.current || !('IntersectionObserver' in window)) return undefined;
    const o = new IntersectionObserver(([e]) => setHorsVue(!e.isIntersecting));
    o.observe(boite.current);
    return () => o.disconnect();
  }, []);

  const arreter = useCallback(() => {
    clearTimeout(suite.current);
    if (audio.current) {
      audio.current.onended = null;
      audio.current.pause();
    }
    setParle(null);
  }, []);

  useEffect(() => arreter, [arreter]);

  useEffect(() => {
    if (pause || horsVue || parle !== null || calme.current || scenes.length < 2) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % scenes.length), DUREE);
    return () => clearTimeout(t);
  }, [i, pause, horsVue, parle, scenes.length]);

  const s = scenes[i];
  const lignes = s.echange.slice(0, LIGNES);
  const avecSon = lignes.some((r) => r.src);

  const dire = useCallback(
    (k, enchainer) => {
      arreter();
      const r = lignes[k];
      if (!r?.src) return;
      const a = new Audio(son(r.src));
      audio.current = a;
      setParle(k);
      a.onended = () => {
        const n = lignes.findIndex((x, j) => j > k && x.src);
        if (enchainer && n > k) suite.current = setTimeout(() => dire(n, true), 350);
        else setParle(null);
      };
      a.onerror = () => setParle(null);
      a.play().catch(() => setParle(null));
    },
    [lignes, arreter],
  );

  const changer = (k) => {
    arreter();
    setI(k);
  };

  return (
    <div ref={boite} onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)} onFocus={() => setPause(true)} onBlur={() => setPause(false)}>
      <Precharge sources={lignes.map((r) => r.src).filter(Boolean)} immediat />
      <div className="relative overflow-hidden rounded-[2rem] shadow-lift ring-4 ring-creme/10" style={{ aspectRatio: '16 / 9' }}>
        {scenes.map((x, k) => (
          <div key={x.cle} aria-hidden={k !== i} className={`salut absolute inset-0 transition-opacity duration-700 ${k === i ? 'salut-actif opacity-100' : 'opacity-0'}`}>
            {x.dessin}
          </div>
        ))}
        <span className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-creme shadow-soft" style={{ background: s.couleur }}>
          {s.nom} · {s.ville}
        </span>
        {avecSon ? (
          <button
            type="button"
            onClick={() => (parle !== null ? arreter() : dire(lignes.findIndex((r) => r.src), true))}
            className="absolute bottom-3 right-3 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-or-400 px-4 text-sm font-bold text-nuit-900 shadow-glow transition hover:-translate-y-0.5 hover:bg-or-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200"
          >
            {parle !== null ? <Pause className="h-4 w-4" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
            {parle !== null ? 'Arrêter' : 'Écouter la scène'}
          </button>
        ) : null}
      </div>

      <ol key={s.cle} className="mt-4 space-y-2" aria-live="polite">
        {lignes.map((r, k) => {
          const dit = parle === k;
          const contenu = (
            <>
              <span className="text-xs font-bold uppercase tracking-wider text-or-300">{r.qui}</span>
              <span className="font-display text-lg font-bold text-creme">{r.texte}</span>
              <span className="text-sm text-creme/70">{r.fr}</span>
              {r.src ? (
                <span aria-hidden className={`ml-auto grid h-8 w-8 shrink-0 place-items-center self-center rounded-full transition ${dit ? 'bg-or-400 text-nuit-900' : 'bg-creme/10 text-or-300'}`}>
                  {dit ? <span className="onde-mini"><i /><i /><i /></span> : <Volume2 className="h-4 w-4" />}
                </span>
              ) : null}
            </>
          );
          const classe = `flex w-full flex-wrap items-baseline gap-x-2 rounded-2xl px-4 py-2 text-left ring-1 transition ${dit ? 'bg-creme/[0.14] ring-or-300/70' : 'bg-creme/[0.07] ring-creme/10'}`;
          return (
            <li key={k} className="ligne-salut" style={{ animationDelay: `${0.4 + k * 1.3}s` }}>
              {r.src ? (
                <button type="button" onClick={() => (dit ? arreter() : dire(k, false))} className={`${classe} hover:bg-creme/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-or-300`} aria-label={`Écouter : ${r.texte}`}>
                  {contenu}
                </button>
              ) : (
                <div className={classe}>{contenu}</div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {scenes.map((x, k) => (
          <button
            key={x.cle}
            type="button"
            onClick={() => changer(k)}
            aria-pressed={k === i}
            className={`min-h-[40px] rounded-full px-4 text-sm font-bold transition ${k === i ? 'text-creme shadow-soft' : 'bg-creme/10 text-creme/80 hover:bg-creme/20'}`}
            style={k === i ? { background: x.couleur } : undefined}
          >
            {x.nom}
          </button>
        ))}
        <Link prefetch={false} href={`/${s.cle}`} className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-or-300 underline-offset-4 hover:underline">
          Apprendre le {s.nom.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
