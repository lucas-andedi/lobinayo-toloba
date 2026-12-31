'use client';

// « Quelle langue veux-tu parler ? » sur la carte du pays : on touche une région,
// elle s'allume, on entend son salut, et la fiche de la langue s'ouvre à côté.

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, MessagesSquare, Music, PenLine, Volume2 } from 'lucide-react';
import { CARTE, PROVINCES, VILLES } from '@/components/tts/vitrine/propositions/carte-rdc';
import { Precharge } from '@/components/tts/vitrine/Precharge';
import { son } from '@/lib/tts/version-sons';
import { Avancee } from '@/components/langues/Avancee';

export function CarteLangues({ langues }) {
  const [i, setI] = useState(0);
  const [joue, setJoue] = useState(false);
  const audio = useRef(null);
  const l = langues[i];

  const dire = (k) => {
    const x = langues[k];
    audio.current?.pause();
    if (!x.src) { setJoue(false); return; }
    const a = new Audio(son(x.src));
    audio.current = a;
    setJoue(true);
    a.onended = () => setJoue(false);
    a.onerror = () => setJoue(false);
    a.play().catch(() => setJoue(false));
  };
  const choisir = (k) => { setI(k); dire(k); };
  useEffect(() => () => audio.current?.pause(), []);

  const k = (cle) => langues.findIndex((x) => x.cle === cle);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <Precharge sources={langues.map((x) => x.src).filter(Boolean)} />
      <div>
        <div role="tablist" aria-label="Langue" className="mb-4 flex flex-wrap gap-2">
          {langues.map((x, n) => (
            <button key={x.cle} type="button" role="tab" aria-selected={n === i} onClick={() => choisir(n)}
              className={`min-h-[44px] rounded-full px-4 text-sm font-bold transition motion-reduce:transition-none ${n === i ? 'text-creme shadow-card' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10 hover:ring-nuit-900/25'}`}
              style={n === i ? { background: x.couleur } : undefined}>
              {x.nom}
            </button>
          ))}
        </div>
        <svg viewBox={`-20 -20 ${CARTE.largeur + 40} ${CARTE.hauteur + 40}`} className="mx-auto block h-auto w-full max-w-[560px] overflow-visible" role="img"
          aria-label="Carte de la RD Congo : où l’on parle le lingala, le kiswahili, le kikongo ya leta et le tshiluba">
          {PROVINCES.map((p, n) => {
            const x = langues[k(p.zone)];
            if (!x) return null;
            const actif = x.cle === l.cle;
            return (
              <path key={p.nom} d={p.d} className="carte-trace" onClick={() => choisir(k(p.zone))}
                style={{ animationDelay: `${n * 50}ms`, fill: x.couleur, fillOpacity: actif ? (joue ? 0.85 : 0.7) : 0.16, stroke: actif ? '#FFFDF8' : x.couleur, strokeOpacity: actif ? 1 : 0.5, strokeWidth: actif ? 2 : 1.4, cursor: 'pointer', transition: 'fill-opacity 300ms, stroke 300ms' }}>
                <title>{`${p.nom} · ${x.nom}`}</title>
              </path>
            );
          })}
          {langues.map((x, n) => {
            const v = VILLES[x.cle];
            if (!v) return null;
            const [cx, cy] = v.xy;
            const actif = n === i;
            return (
              <g key={x.cle} onClick={() => choisir(n)} style={{ cursor: 'pointer' }}>
                <circle cx={cx} cy={cy} r={actif ? 13 : 9} fill={actif ? '#FFFDF8' : x.couleur} stroke={x.couleur} strokeWidth="4" className={actif ? '' : 'carte-pouls'} />
                <text x={cx + 18} y={cy + 8} fontSize="30" fontWeight="700" fill="#0B1F2A" style={{ paintOrder: 'stroke', stroke: '#FAF5EC', strokeWidth: 7 }}>{v.nom}</text>
              </g>
            );
          })}
        </svg>
        <p className="mt-2 text-center text-[11px] text-ardoise/70">Contours des provinces : geoBoundaries, CC BY 4.0</p>
        <p className="mt-2 text-center text-xs text-ardoise">Zones indicatives : la langue nationale la plus parlée dans chaque province.</p>
      </div>

      <div key={l.cle} className="animate-fade-up rounded-[1.75rem] p-6 text-creme shadow-lift sm:p-8" style={{ background: l.couleur }} aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-wider text-creme/75">{l.ou}</p>
        <h3 className="mt-1 font-display text-4xl font-bold text-creme sm:text-5xl">{l.nom}</h3>
        {l.salut ? (
          <button type="button" onClick={() => dire(i)} className="mt-5 inline-flex items-center gap-3 rounded-2xl rounded-bl-sm bg-creme px-4 py-3 text-left text-nuit-900 shadow-soft transition hover:-rotate-1 hover:scale-[1.02] motion-reduce:transition-none">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-creme" style={{ background: l.couleur }}>
              {joue ? <span className="onde-mini" aria-hidden><i /><i /><i /></span> : <Volume2 className="h-5 w-5" aria-hidden />}
            </span>
            <span>
              <b className="block font-display text-xl">{l.salut}</b>
              {l.salutFr ? <span className="block text-sm text-ardoise">{l.salutFr}</span> : null}
            </span>
          </button>
        ) : null}
        <p className="mt-5 text-lg leading-relaxed text-creme/90">{l.accroche}</p>
        <ul className="mt-5 grid grid-cols-2 gap-2 text-sm font-semibold">
          <li><Link prefetch={false} href={`/${l.cle}`} className="flex min-h-[44px] items-center gap-2 rounded-xl bg-creme/10 px-3 hover:bg-creme/20"><BookOpen className="h-4 w-4" aria-hidden /> {l.lecons} leçons</Link></li>
          {l.conversations ? <li><Link prefetch={false} href={`/${l.cle}/conversations`} className="flex min-h-[44px] items-center gap-2 rounded-xl bg-creme/10 px-3 hover:bg-creme/20"><MessagesSquare className="h-4 w-4" aria-hidden /> {l.conversations} conversations</Link></li> : null}
          {l.chansons ? <li><Link prefetch={false} href={`/${l.cle}/chansons`} className="flex min-h-[44px] items-center gap-2 rounded-xl bg-creme/10 px-3 hover:bg-creme/20"><Music className="h-4 w-4" aria-hidden /> {l.chansons} chansons</Link></li> : null}
          {l.lire ? <li><Link prefetch={false} href={`/${l.cle}/lire`} className="flex min-h-[44px] items-center gap-2 rounded-xl bg-creme/10 px-3 hover:bg-creme/20"><PenLine className="h-4 w-4" aria-hidden /> Apprendre à lire</Link></li> : null}
        </ul>
        <div className="mt-5"><Avancee langue={l.cle} total={l.lecons} /></div>
        <Link prefetch={false} href={`/${l.cle}`} className="mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-creme px-6 font-bold text-nuit-900 shadow-card transition hover:-translate-y-0.5 motion-reduce:transition-none">
          Commencer le {l.nom.toLowerCase().replace('kikongo ya leta', 'kikongo')} <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
