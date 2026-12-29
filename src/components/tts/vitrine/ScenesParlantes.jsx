'use client';

// Les scenes vivantes de la vitrine : la scene du haut (une par langue, a onglets),
// et la petite scene de chaque metier (on la touche, elle dit son message).

import { useMemo, useState } from 'react';
import { SceneVivante } from '@/components/scenes/SceneVivante';
import { NOM_LANGUE_TTS, NOM_VOIX_TTS } from '@/lib/tts/vitrine';

export function SceneHaut({ scenes }) {
  const [i, setI] = useState(0);
  if (!scenes.length) return null;
  const s = scenes[i];
  const noms = s.scene.personnages.map((p) => p.nom);
  return (
    <div className="rounded-[1.75rem] bg-creme/[0.06] p-3 ring-1 ring-creme/15 sm:p-4">
      <div role="tablist" aria-label="Langue de la scène" className="mb-3 flex flex-wrap gap-1.5">
        {scenes.map((x, k) => (
          <button key={`${x.langue}-${x.lecon}`} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)}
            className={`min-h-[36px] rounded-full px-3 text-xs font-bold transition motion-reduce:transition-none ${k === i ? 'bg-or-400 text-nuit-900' : 'bg-creme/10 text-creme/85 hover:bg-creme/20'}`}>
            {NOM_LANGUE_TTS[x.langue]}
          </button>
        ))}
      </div>
      <SceneVivante key={`${s.langue}-${s.lecon}`} scene={s.scene} repliques={s.repliques} className="overflow-hidden rounded-2xl" titre={s.scene.recit} sombre superpose />
      <p className="mt-3 px-1 text-xs leading-relaxed text-creme/65">
        {noms.join(' et ')} · {[...new Set(s.repliques.map((r) => NOM_VOIX_TTS[r.voix] || r.voix))].join(', ')} · voix Toloba, sans retouche
      </p>
    </div>
  );
}

export function SceneMetier({ usage }) {
  const repliques = useMemo(
    () => (usage.texte ? [{ qui: 0, texte: usage.bulle || usage.texte, fr: usage.fr, src: `/tts/usages/${usage.cle}.mp3` }] : []),
    [usage],
  );
  return <SceneVivante scene={usage.scene} repliques={repliques} auto={false} titre={usage.titre} className="overflow-hidden rounded-2xl" />;
}

export function SceneApprendre({ scene }) {
  if (!scene) return null;
  return <SceneVivante scene={scene.scene} repliques={scene.repliques} className="overflow-hidden rounded-2xl shadow-card" titre={scene.scene.recit} superpose />;
}
