'use client';

// PROPOSITION 2 : « Le poste radio ». Au Congo, la radio parle toutes les langues : ici, chaque station
// est une langue. On tourne l'aiguille (ou on touche une station) : un souffle, puis la voix ;
// le cadran affiche le texte, mot a mot.
import Link from 'next/link';
import { useRef } from 'react';
import { ArrowRight, Loader2, Radio, Square } from 'lucide-react';
import { VOIX_RADIO as VOIX_HERO } from './voixHero';
import { motsDits, useVoixHero } from './useVoixHero';
import { Precharge } from '../Precharge';

const MIN = 87.5;
const MAX = 108;
const pos = (f) => ((Number(f) - MIN) / (MAX - MIN)) * 100;

/** Le souffle entre deux stations (bruit filtre, tres court). */
function souffle(ctxRef) {
  try {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const ctx = ctxRef.current || (ctxRef.current = new C());
    const n = Math.floor(ctx.sampleRate * 0.35);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = ctx.createBufferSource();
    s.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.value = 0.06;
    s.connect(f).connect(g).connect(ctx.destination);
    s.start();
  } catch { /* sans Web Audio : pas de souffle */ }
}

export function HeroRadio({ studio, balise: Balise = 'h2' }) {
  const l = useVoixHero(VOIX_HERO, { analyse: true });
  const ctx = useRef(null);
  const v = l.courant !== null ? VOIX_HERO[l.courant] : null;
  const aiguille = v ? pos(v.freq) : 3;
  const { mots, n } = v ? motsDits(v.texte, l.progres) : { mots: [], n: 0 };

  const regler = (i, enchainer = false) => {
    souffle(ctx);
    l.jouer(i, enchainer);
  };

  return (
    <section className="relative overflow-hidden bg-nuit-900 text-creme" aria-labelledby="titre-radio">
      <Precharge sources={VOIX_HERO.map((v) => v.src)} />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 50% at 50% 0%, rgba(224,169,60,0.16), transparent 70%)' }} />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <Balise id="titre-radio" className="text-creme mx-auto max-w-4xl text-center text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
          Votre radio, <span className="text-or-300">dans toutes les langues</span>.
        </Balise>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-creme/80">
          Flash d’information, météo, avis à la population : tournez le bouton, chaque station est une langue dite par Toloba.
        </p>

        {/* Le poste */}
        <div className="mx-auto mt-10 max-w-5xl rounded-[2.25rem] bg-gradient-to-b from-[#3a2417] to-[#24160d] p-3 shadow-lift ring-1 ring-black/40 sm:p-5">
          <div className="rounded-[1.75rem] bg-[#140d06] p-5 ring-1 ring-or-700/30 sm:p-8">
            {/* Le cadran : ce qui se dit */}
            <div className="flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.2em] text-or-300/80">
              <span>{v ? `${v.freq} FM · ${v.nom}` : 'Toloba FM'}</span>
              <span className="inline-flex items-center gap-2">
                {l.charge ? <><Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> Réglage…</> : l.joue ? <><span className="h-2 w-2 animate-pulse rounded-full bg-brique-300" /> À l’antenne</> : 'En attente'}
              </span>
            </div>
            <p className="mt-4 min-h-[6.5rem] font-display text-2xl leading-snug text-or-100 sm:min-h-[5rem] sm:text-4xl" aria-live="polite">
              {v ? mots.map((m, k) => (
                <span key={k} className={`transition-colors duration-150 ${k < n ? 'text-or-100' : 'text-or-100/20'}`}>{m} </span>
              )) : <span className="text-or-100/35">Touchez une station.</span>}
            </p>
            <p className="mt-1 min-h-[1.25rem] text-sm text-or-200/60">{v ? `${v.voix}${v.fr ? ` · « ${v.fr} »` : ''}` : '\u00a0'}</p>

            {/* La bande FM */}
            <div className="-mx-2 mt-6 overflow-x-auto px-2 pb-1">
              <div className="relative h-24 min-w-[560px]">
                <div aria-hidden className="absolute inset-x-0 top-8 h-6"
                  style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(247,228,188,0.45) 0 1px, transparent 1px 2%), repeating-linear-gradient(90deg, rgba(247,228,188,0.9) 0 2px, transparent 2px 10%)', backgroundSize: '100% 50%, 100% 100%', backgroundRepeat: 'no-repeat', backgroundPosition: 'bottom, bottom' }} />
                <div aria-hidden className="absolute top-0 h-20 w-[3px] -translate-x-1/2 rounded-full bg-brique-300 transition-[left] duration-700 ease-[cubic-bezier(.2,.9,.25,1.15)] motion-reduce:transition-none"
                  style={{ left: `${aiguille}%`, filter: `drop-shadow(0 0 ${4 + l.niveau * 14}px rgba(217,123,85,0.95))` }} />
                {VOIX_HERO.map((x, i) => (
                  <button key={x.langue} type="button" onClick={() => regler(i)} aria-pressed={l.courant === i && l.joue}
                    style={{ left: `${pos(x.freq)}%` }}
                    className={`absolute top-[3.75rem] -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1.5 text-center text-xs font-bold transition motion-reduce:transition-none ${
                      l.courant === i && l.joue ? 'bg-or-400 text-nuit-900' : 'text-or-100/80 hover:bg-or-100/10'}`}>
                    <span className="block font-mono text-[10px] opacity-70">{x.freq}</span>{x.nom}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Les boutons du poste */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-4 sm:px-4">
            {/* Le vu-metre : il suit la voix en direct */}
            <div aria-hidden className="flex h-10 flex-1 items-end gap-[3px] rounded-xl bg-black/30 px-3 py-2">
              {Array.from({ length: 28 }, (_, k) => {
                const allume = k / 28 < l.niveau * 1.2;
                return <span key={k} className="flex-1 rounded-sm transition-colors duration-75"
                  style={{ height: `${30 + (k / 28) * 70}%`, background: allume ? (k > 22 ? '#D97B55' : k > 16 ? '#E8B355' : '#5BB6A4') : 'rgba(247,228,188,0.08)' }} />;
              })}
            </div>
            <button type="button" onClick={() => (l.joue ? l.arreter() : regler(0, true))}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 shadow-glow hover:bg-or-300">
              {l.joue ? <Square className="h-4 w-4" aria-hidden /> : <Radio className="h-4 w-4" aria-hidden />}
              {l.joue ? 'Couper' : 'Balayer les stations'}
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link prefetch={false} href={studio} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-or-400 px-7 font-bold text-nuit-900 transition hover:-translate-y-0.5 hover:bg-or-300 motion-reduce:transition-none">
            Écrire mon texte <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <p className="text-sm text-creme/65">Deux minutes de voix offertes, sans carte.</p>
        </div>
      </div>
    </section>
  );
}
