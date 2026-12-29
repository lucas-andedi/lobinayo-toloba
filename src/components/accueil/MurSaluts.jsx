'use client';

// Le mur des saluts : une rangée par langue, qui défile lentement. On touche une
// phrase, elle se dit à voix haute. Rien ne se télécharge tant qu'on ne touche pas.

import { useEffect, useRef, useState } from 'react';
import { precharger, son } from '@/lib/tts/version-sons';

export function MurSaluts({ rangees }) {
  const [actif, setActif] = useState(null); // `${cle}|${texte}`
  const [vu, setVu] = useState(null);
  const audio = useRef(null);
  useEffect(() => () => audio.current?.pause(), []);

  const dire = (rg, m) => {
    const id = `${rg.cle}|${m.texte}`;
    setVu({ ...m, nom: rg.nom, couleur: rg.couleur });
    audio.current?.pause();
    if (!m.src) { setActif(null); return; }
    const a = new Audio(son(m.src));
    audio.current = a;
    setActif(id);
    a.onended = () => setActif(null);
    a.onerror = () => setActif(null);
    a.play().catch(() => setActif(null));
  };

  return (
    <div>
      <div className="mur-saluts space-y-3" aria-label="Saluts dans les quatre langues">
        {rangees.map((rg, k) => (
          <div key={rg.cle} className="overflow-hidden" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' }}>
            <ul className={`mur-rangee flex w-max gap-3 ${k % 2 ? 'mur-inverse' : ''}`} style={{ animationDuration: `${60 + k * 9}s` }}>
              {[...rg.mots, ...rg.mots].map((m, n) => {
                const id = `${rg.cle}|${m.texte}`;
                const on = actif === id;
                return (
                  <li key={n} aria-hidden={n >= rg.mots.length ? 'true' : undefined}>
                    <button type="button" tabIndex={n >= rg.mots.length ? -1 : 0} onClick={() => dire(rg, m)}
                      onPointerEnter={(e) => { if (e.pointerType === 'mouse' && m.src) precharger([m.src], { prioritaire: true }); }}
                      className={`whitespace-nowrap rounded-2xl px-5 py-3 font-display text-2xl font-bold transition motion-reduce:transition-none sm:text-3xl ${on ? 'scale-105 text-creme shadow-lift' : 'bg-creme/[0.06] text-creme/85 ring-1 ring-creme/10 hover:bg-creme/15'}`}
                      style={on ? { background: rg.couleur } : { color: undefined }}>
                      <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: rg.couleur }} aria-hidden />
                      {m.texte}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 min-h-[1.75rem] text-center text-lg text-creme/80" aria-live="polite">
        {vu ? <><b style={{ color: vu.couleur === '#2F5A6E' ? '#9FC1D1' : vu.couleur }}>{vu.nom}</b> · « {vu.texte} » veut dire <i>{vu.fr}</i></> : 'Touche une phrase pour l’entendre.'}
      </p>
    </div>
  );
}
