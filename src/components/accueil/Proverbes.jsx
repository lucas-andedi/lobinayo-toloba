'use client';

// Toloba. Les PROVERBES des quatre langues, qui tournent sur l'accueil.

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const DUREE = 10000;

export function Proverbes({ proverbes }) {
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  const calme = useRef(false);
  useEffect(() => {
    calme.current = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }, []);
  useEffect(() => {
    if (pause || calme.current || proverbes.length < 2) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % proverbes.length), DUREE);
    return () => clearTimeout(t);
  }, [i, pause, proverbes.length]);

  if (!proverbes.length) return null;
  const p = proverbes[i];
  const aller = (d) => setI((x) => (x + d + proverbes.length) % proverbes.length);
  return (
    <figure className="relative overflow-hidden rounded-[2rem] p-6 text-creme transition-colors duration-700 sm:p-10" style={{ background: p.couleur }} onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)}>
      <span aria-hidden className="pointer-events-none absolute -right-4 -top-16 select-none font-display text-[16rem] font-bold leading-none text-creme/10">“</span>
      <div key={i} className="fondu relative">
        <p className="text-xs font-bold uppercase tracking-wider text-creme/80">Proverbe en {p.nom.toLowerCase()}</p>
        <blockquote className="mt-3 font-display text-2xl font-bold leading-snug sm:text-4xl">« {p.texte} »</blockquote>
        <figcaption className="mt-4 max-w-3xl text-creme/90">
          <span className="block italic">{p.fr}</span>
          {p.sens ? <span className="mt-2 block">{p.sens}</span> : null}
        </figcaption>
      </div>
      <div className="relative mt-6 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => aller(-1)} aria-label="Proverbe précédent" className="grid h-11 w-11 place-items-center rounded-full bg-creme/15 hover:bg-creme/25"><ArrowLeft className="h-5 w-5" aria-hidden /></button>
        <button type="button" onClick={() => aller(1)} aria-label="Proverbe suivant" className="grid h-11 w-11 place-items-center rounded-full bg-creme/15 hover:bg-creme/25"><ArrowRight className="h-5 w-5" aria-hidden /></button>
        <span className="text-sm text-creme/80">{i + 1} / {proverbes.length}</span>
        <Link prefetch={false} href={`/${p.cle}/proverbes`} className="ml-auto inline-flex min-h-[44px] items-center gap-2 font-bold underline-offset-4 hover:underline">
          Tous les proverbes en {p.nom.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </figure>
  );
}
