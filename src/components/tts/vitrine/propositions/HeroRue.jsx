'use client';

// PROPOSITION 1 : « La rue qui parle ». Une rue de Kinshasa en grand ; chaque passant parle une langue.
// On touche un passant (ou son nom) : il dit son texte, les mots s'allument pendant qu'il parle.
import Link from 'next/link';
import { ArrowRight, Loader2, Play, Square } from 'lucide-react';
import { Scene, placer } from '@/components/scenes/Scene';
import { VOIX_RUE as VOIX_HERO } from './voixHero';
import { motsDits, useVoixHero } from './useVoixHero';
import { Precharge } from '../Precharge';

const PASSANTS = VOIX_HERO.filter((v) => v.perso);
const SCENE = { decor: 'rue', moment: 'soir', paysage: 'immeubles', personnages: PASSANTS.map((v) => v.perso), objets: [] };
const XS = placer(SCENE.personnages).map((q) => (q.x / 800) * 100);

function court(t) {
  const premiere = t.split(/(?<=[!?.])\s/)[0];
  return premiere.length <= 30 ? premiere : `${premiere.slice(0, 28)}…`;
}

export function HeroRue({ studio, balise: Balise = 'h2' }) {
  const l = useVoixHero(VOIX_HERO);
  const v = l.voixCourante;
  const iPassant = v ? PASSANTS.findIndex((p) => p.langue === v.langue) : -1;
  const bulles = PASSANTS.map((p, i) => (l.joue && i === iPassant ? court(v?.texte || p.texte) : null));
  const { mots, n } = v ? motsDits(v.texte, l.progres) : { mots: [], n: 0 };

  return (
    <section className="relative overflow-hidden bg-nuit-900 text-creme" aria-labelledby="titre-rue">
      <Precharge sources={VOIX_HERO.map((v) => v.src)} />
      <div className="mx-auto w-full max-w-6xl px-4 pt-14 text-center sm:px-6 md:pt-20">
        <Balise id="titre-rue" className="text-creme mx-auto max-w-4xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
          Dans la rue, <span className="text-or-300">chacun sa langue</span>.
        </Balise>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-creme/80">
          Au marché, on vend, on marchande, on indique le chemin. Touchez un passant : il vous répond dans sa langue, avec la voix de Toloba.
        </p>
      </div>

      <div className="mx-auto mt-10 w-full max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-creme/10">
          <Scene scene={SCENE} className="block h-auto w-full" titre="Une rue de Kinshasa, le soir" parle={l.joue && iPassant >= 0 ? iPassant : null}
            bulles={bulles} onPersonnage={(i) => l.jouer(VOIX_HERO.indexOf(PASSANTS[i]))} />
          <div className="pointer-events-none absolute inset-x-0 bottom-3 hidden h-8 sm:block">
            {PASSANTS.map((p, i) => (
              <button key={p.langue} type="button" onClick={() => l.jouer(VOIX_HERO.indexOf(p))}
                style={{ left: `${XS[i]}%` }}
                className={`pointer-events-auto absolute top-0 -translate-x-1/2 rounded-full px-3 py-1.5 text-xs font-bold shadow-md transition motion-reduce:transition-none ${
                  i === iPassant && l.joue ? 'bg-or-400 text-nuit-900' : 'bg-nuit-900/80 text-creme backdrop-blur hover:bg-nuit-900'}`}>
                {p.nom}
              </button>
            ))}
          </div>
        </div>

        {/* Ce qui se dit : les mots s'allument au rythme de la voix */}
        <div className="mt-4 rounded-[1.75rem] bg-creme/[0.06] p-5 ring-1 ring-creme/10 sm:p-6" aria-live="polite">
          <div className="flex flex-wrap items-center gap-2">
            {VOIX_HERO.map((x, i) => (
              <button key={x.langue} type="button" onClick={() => l.jouer(i)} aria-pressed={l.courant === i && l.joue}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-sm font-bold transition motion-reduce:transition-none ${
                  l.courant === i && l.joue ? 'bg-or-400 text-nuit-900' : 'bg-creme/10 text-creme/85 hover:bg-creme/20'}`}>
                {l.courant === i && l.charge ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : null}
                {x.nom}
              </button>
            ))}
            <button type="button" onClick={() => (l.joue ? l.arreter() : l.jouer(0, true))}
              className="ml-auto inline-flex min-h-[40px] items-center gap-2 rounded-full bg-creme px-4 text-sm font-bold text-nuit-900 hover:bg-or-100">
              {l.joue ? <Square className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
              {l.joue ? 'Arrêter' : 'Écouter tout le monde'}
            </button>
          </div>
          <p className="mt-5 min-h-[4.5rem] font-display text-2xl leading-snug sm:text-3xl">
            {v ? mots.map((m, k) => (
              <span key={k} className={`transition-colors duration-150 ${k < n ? 'text-creme' : 'text-creme/25'}`}>{m} </span>
            )) : <span className="text-creme/40">Choisissez une langue, ou touchez un passant.</span>}
          </p>
          <p className="mt-2 min-h-[1.5rem] text-sm text-creme/60">
            {v ? `${v.nom} · ${v.voix}${v.fr ? ` · « ${v.fr} »` : ''}` : '\u00a0'}
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 py-12 sm:flex-row sm:justify-center">
          <Link prefetch={false} href={studio} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-or-400 px-7 font-bold text-nuit-900 transition hover:-translate-y-0.5 hover:bg-or-300 motion-reduce:transition-none">
            Essayer gratuitement <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <p className="text-sm text-creme/65">Deux minutes de voix offertes, sans carte.</p>
        </div>
      </div>
    </section>
  );
}
