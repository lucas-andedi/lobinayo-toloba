'use client';

// Toloba. L'ACCUEIL qui parle : les scenes de salutation des quatre langues,
// l'une apres l'autre. Les dessins sont rendus cote serveur (ils arrivent ici
// comme des noeuds React, rien de l'imagier ne part dans le JavaScript) ; ce
// composant ne fait que les faire defiler, faire apparaitre les bulles une a
// une (globals.css, « .salut-actif ») et ecrire le dialogue en dessous.
//
// Pas de defilement automatique pour qui a demande moins d'animations, ni
// tant que la souris ou le doigt est sur la scene.

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const DUREE = 9000;

export function SalutsAnimes({ scenes }) {
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  const [horsVue, setHorsVue] = useState(false);
  const calme = useRef(false);
  const boite = useRef(null);

  useEffect(() => {
    calme.current = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    // Plus de changement de scene quand on a fait defiler la page plus bas.
    if (!boite.current || !('IntersectionObserver' in window)) return undefined;
    const o = new IntersectionObserver(([e]) => setHorsVue(!e.isIntersecting));
    o.observe(boite.current);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    if (pause || horsVue || calme.current || scenes.length < 2) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % scenes.length), DUREE);
    return () => clearTimeout(t);
  }, [i, pause, horsVue, scenes.length]);

  const s = scenes[i];
  return (
    <div ref={boite} onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)} onFocus={() => setPause(true)} onBlur={() => setPause(false)}>
      <div className="relative overflow-hidden rounded-[2rem] shadow-lift ring-4 ring-creme/10" style={{ aspectRatio: '16 / 9' }}>
        {scenes.map((x, k) => (
          <div key={x.cle} aria-hidden={k !== i} className={`salut absolute inset-0 transition-opacity duration-700 ${k === i ? 'salut-actif opacity-100' : 'opacity-0'}`}>
            {x.dessin}
          </div>
        ))}
        <span className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-creme shadow-soft" style={{ background: s.couleur }}>
          {s.nom} · {s.ville}
        </span>
      </div>

      <ol key={s.cle} className="mt-4 space-y-2" aria-live="polite">
        {s.echange.slice(0, 3).map((r, k) => (
          <li key={k} className="ligne-salut flex flex-wrap items-baseline gap-x-2 rounded-2xl bg-creme/[0.07] px-4 py-2 ring-1 ring-creme/10" style={{ animationDelay: `${0.4 + k * 1.3}s` }}>
            <span className="text-xs font-bold uppercase tracking-wider text-or-300">{r.qui}</span>
            <span className="font-display text-lg font-bold text-creme">{r.texte}</span>
            <span className="text-sm text-creme/70">{r.fr}</span>
          </li>
        ))}
      </ol>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {scenes.map((x, k) => (
          <button
            key={x.cle}
            type="button"
            onClick={() => setI(k)}
            aria-pressed={k === i}
            className={`min-h-[40px] rounded-full px-4 text-sm font-bold transition ${k === i ? 'text-creme shadow-soft' : 'bg-creme/10 text-creme/80 hover:bg-creme/20'}`}
            style={k === i ? { background: x.couleur } : undefined}
          >
            {x.nom}
          </button>
        ))}
        <Link href={`/${s.cle}`} className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-or-300 underline-offset-4 hover:underline">
          Apprendre le {s.nom.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
