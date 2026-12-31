'use client';

// PROPOSITION 3 : « La carte qui parle ». La RDC se dessine a l'ouverture ; chaque region s'allume
// dans sa langue. On touche une ville : la voix part de la, des ondes en sortent au rythme REEL
// de la voix (analyse du son en direct), et le texte s'ecrit mot a mot pres de la ville.
import Link from 'next/link';
import { ArrowRight, Loader2, Play, Square } from 'lucide-react';
import { CARTE, PROVINCES, VILLES } from './carte-rdc';
import { VOIX_CARTE as VOIX_HERO } from './voixHero';
import { motsDits, useVoixHero } from './useVoixHero';
import { Precharge } from '../Precharge';

const TEINTE = { lingala: '#E0A93C', kiswahili: '#2E9C86', kikongo: '#C85A37', tshiluba: '#789AAB' };
const ZONES = ['lingala', 'kiswahili', 'kikongo', 'tshiluba'];

export function HeroCarte({ studio }) {
  const l = useVoixHero(VOIX_HERO, { analyse: true });
  const v = l.voixCourante;
  const zone = v && TEINTE[v.langue] ? v.langue : v ? 'lingala' : null; // le francais part de Kinshasa
  const parle = l.joue && !l.charge;
  const { mots, n } = v ? motsDits(v.texte, l.progres) : { mots: [], n: 0 };
  const ville = zone ? VILLES[zone] : null;

  return (
    <section className="relative overflow-hidden bg-nuit-950 text-creme" aria-labelledby="titre-carte">
      <Precharge sources={VOIX_HERO.map((v) => v.src)} immediat />
      <style>{`
        @keyframes tracer { from { stroke-dashoffset: 1600 } to { stroke-dashoffset: 0 } }
        @keyframes onde { from { transform: scale(.2); opacity: .9 } to { transform: scale(1); opacity: 0 } }
        @keyframes appel { 0%,100% { transform: scale(1) } 50% { transform: scale(1.35) } }
        .carte-province { stroke-dasharray: 1600; animation: tracer 2.6s cubic-bezier(.4,0,.2,1) both }
        .carte-onde { transform-box: fill-box; transform-origin: center; animation: onde 1.8s ease-out infinite }
        .carte-appel { transform-box: fill-box; transform-origin: center; animation: appel 2.2s ease-in-out infinite }
        .carte-ville { font-size: 26px } .carte-langue { font-size: 20px }
        @media (max-width: 640px) { .carte-ville { font-size: 46px } .carte-langue { font-size: 34px } }
        @media (prefers-reduced-motion: reduce) { .carte-province, .carte-onde, .carte-appel { animation: none } }
      `}</style>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(55% 45% at 60% 55%, ${zone ? TEINTE[zone] : '#2F5A6E'}33, transparent 70%)`, transition: 'background 600ms' }} />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:order-1 order-2">
          <h1 id="titre-carte" className="text-creme text-4xl leading-[1.04] sm:text-6xl">
            Le Congo a <span className="text-or-300">quatre voix</span>. Toloba les parle toutes.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-creme/80">
            Touchez une ville sur la carte : votre texte part de là, dans la langue qu’on y parle. Et en français, pour tout le pays.
          </p>

          <div className="mt-6 rounded-[1.5rem] bg-creme/[0.06] p-5 ring-1 ring-creme/10" aria-live="polite">
            <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: zone ? TEINTE[zone] : 'rgba(250,245,236,.5)' }}>
              {v ? `${v.nom} · ${v.voix}${ville && v.langue !== 'francais' ? ` · ${ville.nom}` : ''}` : 'Choisissez une ville'}
              {l.charge ? <Loader2 className="ml-2 inline h-3.5 w-3.5 animate-spin" aria-hidden /> : null}
            </p>
            <p className="mt-3 min-h-[5.5rem] font-display text-2xl leading-snug">
              {v ? mots.map((m, k) => <span key={k} className={k < n ? 'text-creme' : 'text-creme/20'}>{m} </span>)
                : <span className="text-creme/35">Kinshasa, Goma, Matadi, Kananga…</span>}
            </p>
            <p className="min-h-[1.25rem] text-sm text-creme/55">{v?.fr ? `« ${v.fr} »` : '\u00a0'}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {VOIX_HERO.map((x, i) => (
                <button key={x.langue} type="button" onClick={() => l.jouer(i)} aria-pressed={l.courant === i && l.joue}
                  className={`min-h-[38px] rounded-full px-3.5 text-sm font-bold transition motion-reduce:transition-none ${l.courant === i && l.joue ? 'text-nuit-900' : 'bg-creme/10 text-creme/85 hover:bg-creme/20'}`}
                  style={l.courant === i && l.joue ? { background: TEINTE[x.langue] || '#FAF5EC' } : undefined}>
                  {x.nom}
                </button>
              ))}
              <button type="button" onClick={() => (l.joue ? l.arreter() : l.jouer(0, true))}
                className="ml-auto inline-flex min-h-[38px] items-center gap-2 rounded-full bg-creme px-4 text-sm font-bold text-nuit-900 hover:bg-or-100">
                {l.joue ? <Square className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}{l.joue ? 'Arrêter' : 'Tout le pays'}
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link prefetch={false} href={studio} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-or-400 px-7 font-bold text-nuit-900 transition hover:-translate-y-0.5 hover:bg-or-300 motion-reduce:transition-none">
              Essayer gratuitement <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <span className="text-sm text-creme/60">Deux minutes offertes, sans carte.</span>
          </div>
        </div>

        {/* La carte */}
        <div className="order-1 lg:order-2">
          <svg viewBox={`-20 -20 ${CARTE.largeur + 40} ${CARTE.hauteur + 40}`} className="mx-auto block h-auto w-full max-w-[720px] overflow-visible" role="img" aria-label="Carte de la RD Congo : les régions du lingala, du kiswahili, du kikongo ya leta et du tshiluba">
            <defs>
              <filter id="lueur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
            </defs>
            {PROVINCES.map((p, k) => {
              const actif = zone === p.zone;
              return (
                <path key={p.nom} d={p.d} className="carte-province" style={{
                  animationDelay: `${k * 60}ms`,
                  fill: TEINTE[p.zone],
                  fillOpacity: actif ? 0.42 + l.niveau * 0.5 : zone ? 0.08 : 0.16,
                  stroke: actif ? '#FAF5EC' : TEINTE[p.zone], strokeOpacity: actif ? 0.9 : 0.55, strokeWidth: 1.4,
                  transition: 'fill-opacity 120ms linear, stroke 300ms',
                  cursor: 'pointer',
                }} onClick={() => l.jouer(VOIX_HERO.findIndex((x) => x.langue === p.zone))}>
                  <title>{p.nom}</title>
                </path>
              );
            })}
            {ZONES.map((z) => {
              const vi = VILLES[z];
              const [x, y] = vi.xy;
              const i = VOIX_HERO.findIndex((q) => q.langue === z);
              const actif = zone === z;
              return (
                <g key={z} onClick={() => l.jouer(i)} style={{ cursor: 'pointer' }}>
                  {actif && parle ? [0, 0.6, 1.2].map((d) => (
                    <circle key={d} cx={x} cy={y} r={70 + l.niveau * 120} fill="none" stroke={TEINTE[z]} strokeWidth="3" className="carte-onde" style={{ animationDelay: `${d}s` }} />
                  )) : null}
                  <circle cx={x} cy={y} r={actif ? 26 + l.niveau * 30 : 18} fill={TEINTE[z]} opacity="0.35" filter="url(#lueur)" />
                  <circle cx={x} cy={y} r="9" fill={actif ? '#FAF5EC' : TEINTE[z]} className={!v ? 'carte-appel' : ''} />
                  <text x={x + 16} y={y + 6} className="carte-ville" fontWeight="700" fill="#FAF5EC" style={{ paintOrder: 'stroke', stroke: '#04141D', strokeWidth: 6 }}>{vi.nom}</text>
                  <text x={x + 16} y={y + 40} className="carte-langue" fill={TEINTE[z]} style={{ paintOrder: 'stroke', stroke: '#04141D', strokeWidth: 5 }}>{VOIX_HERO[i].nom}</text>
                </g>
              );
            })}
          </svg>
          <p className="mt-2 text-center text-[11px] text-creme/50">Contours des provinces : geoBoundaries, CC BY 4.0</p>
        </div>
      </div>
    </section>
  );
}
