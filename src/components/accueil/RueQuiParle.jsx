'use client';

// « Au marché, tout le Congo se croise » : quatre personnes, quatre langues, dans
// la même scène. On touche quelqu'un : il te parle dans sa langue.

import { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import { Scene } from '@/components/scenes/Scene';
import { Precharge } from '@/components/tts/vitrine/Precharge';
import { son } from '@/lib/tts/version-sons';

export function RueQuiParle({ scene, lignes }) {
  const [parle, setParle] = useState(null);
  const [dits, setDits] = useState([]);
  const [tous, setTous] = useState(false);
  const audio = useRef(null);
  const jeton = useRef(0);

  useEffect(() => () => audio.current?.pause(), []);

  const dire = (i, n) => new Promise((fini) => {
    const r = lignes[i];
    setDits((d) => (d.includes(i) ? d : [...d, i]));
    audio.current?.pause();
    if (!r.src) { setTimeout(fini, 1400); return; }
    const a = new Audio(son(r.src));
    audio.current = a;
    setParle(i);
    const fin = () => { if (jeton.current === n) setParle(null); fini(); };
    a.onended = fin; a.onerror = fin;
    a.play().catch(fin);
  });

  const toucher = (i) => { jeton.current += 1; setTous(false); dire(i, jeton.current); };
  const toutLeMonde = async () => {
    jeton.current += 1;
    const n = jeton.current;
    if (tous) { audio.current?.pause(); setParle(null); setTous(false); return; }
    setTous(true);
    for (let i = 0; i < lignes.length; i += 1) {
      if (jeton.current !== n) return;
      await dire(i, n);
      await new Promise((r) => setTimeout(r, 300));
    }
    if (jeton.current === n) setTous(false);
  };

  const r = parle !== null ? lignes[parle] : dits.length ? lignes[dits[dits.length - 1]] : null;

  return (
    <div>
      <Precharge sources={lignes.map((x) => x.src).filter(Boolean)} />
      <div className="relative overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-nuit-900/10" style={{ aspectRatio: '16 / 9' }}>
        <Scene scene={scene} parle={parle} bulles={lignes.map((x, i) => (dits.includes(i) ? x.texte : null))} onPersonnage={toucher} className="h-full w-full" titre={scene.recit} />
        {!dits.length ? <span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 animate-pulse rounded-full bg-nuit-900/80 px-4 py-2 text-sm font-bold text-creme">Touche quelqu’un</span> : null}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {lignes.map((x, i) => (
          <button key={x.cle} type="button" onClick={() => toucher(i)} aria-pressed={parle === i}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-bold transition motion-reduce:transition-none ${parle === i ? 'text-creme shadow-card' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10 hover:ring-nuit-900/25'}`}
            style={parle === i ? { background: x.couleur } : undefined}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: x.couleur }} aria-hidden />{x.nom} · {x.langue}
          </button>
        ))}
        <button type="button" onClick={toutLeMonde} className="ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-full bg-nuit-900 px-5 text-sm font-bold text-creme hover:bg-nuit-800">
          {tous ? <Square className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}{tous ? 'Arrêter' : 'Tout le monde parle'}
        </button>
      </div>
      <p className="mt-3 min-h-[3rem] text-nuit-700" aria-live="polite">
        {r ? <><b style={{ color: r.couleur }}>{r.nom}</b>, en {r.langue.toLowerCase()} : « {r.texte} » <span className="text-ardoise">({r.fr})</span></> : <span className="text-ardoise">Quatre personnes, quatre langues, un seul marché.</span>}
      </p>
    </div>
  );
}
