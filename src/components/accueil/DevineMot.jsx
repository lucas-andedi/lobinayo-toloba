'use client';

// Toloba. « DEVINE LE MOT » : un avant-gout de lecon sur l'accueil, sans
// compte. Un dessin, trois mots, on touche. Les dessins et l'ordre des choix
// sont prepares cote serveur (meme rendu au serveur et au navigateur).

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';

import { suivre } from '@/lib/suivi';
import { jouerSon, prechargerSons } from '@/lib/langues/sons';

/** compact : dans un cadre etroit (le telephone de l'accueil), toujours sur une colonne. */
export function DevineMot({ langues, compact = false }) {
  // Les sons (54 Ko) arrivent pendant que la page se pose, pas au premier clic.
  useEffect(() => {
    const t = setTimeout(prechargerSons, 2500);
    return () => clearTimeout(t);
  }, []);
  const [li, setLi] = useState(0);
  const [q, setQ] = useState(0);
  const [choix, setChoix] = useState(null);
  const [bons, setBons] = useState(0);

  const l = langues[li];
  const fin = q >= l.questions.length;
  const x = l.questions[q];

  const changer = (k) => {
    setLi(k);
    setQ(0);
    setChoix(null);
    setBons(0);
  };
  const repondre = (m) => {
    if (choix) return;
    setChoix(m);
    jouerSon(m === x.mot ? 'juste' : 'faux');
    if (m === x.mot) setBons((b) => b + 1);
  };
  const suivant = () => {
    // Fin de partie : le score en pourcentage, pour la mesure d'audience.
    if (q + 1 >= l.questions.length) {
      suivre('jeu', { l: l.cle, n: (bons / l.questions.length) * 100 });
      jouerSon('fin');
    }
    setChoix(null);
    setQ((n) => n + 1);
  };

  return (
    <div className="overflow-hidden rounded-[2rem] bg-paper shadow-card ring-1 ring-nuit-900/5">
      <div className="flex flex-wrap gap-2 border-b border-nuit-900/5 p-3" role="tablist" aria-label="Langue du jeu">
        {langues.map((x2, k) => (
          <button key={x2.cle} type="button" role="tab" aria-selected={k === li} onClick={() => changer(k)} className={`min-h-[40px] rounded-full px-4 text-sm font-bold transition ${k === li ? 'text-creme' : 'bg-sable/60 text-nuit-700 hover:bg-sable'}`} style={k === li ? { background: x2.couleur } : undefined}>
            {x2.nom}
          </button>
        ))}
      </div>

      {fin ? (
        <div className="grid place-items-center gap-4 p-8 text-center">
          <p className="pop font-display text-5xl font-bold" style={{ color: l.couleur }}>{bons}/{l.questions.length}</p>
          <p className="max-w-sm text-lg text-nuit-700">{bons === l.questions.length ? 'Sans faute ! ' : ''}Tu viens de voir {l.questions.length} mots en {l.nom.toLowerCase()}. La première leçon t’en apprend d’autres, avec les phrases qui vont autour.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={`/${l.cle}`} className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 font-bold text-creme shadow-soft transition hover:-translate-y-0.5" style={{ background: l.couleur }}>
              Commencer le {l.nom.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <button type="button" onClick={() => changer(li)} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-sable/70 px-5 font-bold text-nuit-800 hover:bg-sable">
              <RotateCcw className="h-4 w-4" aria-hidden /> Rejouer
            </button>
          </div>
        </div>
      ) : (
        <div className={compact ? 'grid gap-4 p-4' : 'grid gap-5 p-5 sm:grid-cols-[minmax(0,13rem)_1fr] sm:items-center sm:p-7'}>
          <div key={`${l.cle}${q}`} className={`pop mx-auto grid aspect-square place-items-center rounded-[1.75rem] ${compact ? 'w-36' : 'w-44 sm:w-full'}`} style={{ background: `${l.couleur}1A` }}>
            <div className="dessin-vit h-[78%] w-[78%]">{x.dessin}</div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-ardoise">Question {q + 1} sur {l.questions.length}</p>
            <h3 className="mt-1 text-2xl">Comment dit-on <span style={{ color: l.couleur }}>« {x.fr} »</span> ?</h3>
            <ul className="mt-4 grid gap-2">
              {x.choix.map((m) => {
                const juste = m === x.mot;
                const etat = !choix ? '' : juste ? 'bg-teal-50 ring-teal-500 text-teal-800' : m === choix ? 'secoue bg-brique-50 ring-brique-400 text-brique-600' : 'opacity-50';
                return (
                  <li key={m}>
                    <button type="button" onClick={() => repondre(m)} disabled={!!choix} className={`flex min-h-[52px] w-full items-center justify-between rounded-2xl bg-creme px-4 text-left font-display text-xl font-bold text-nuit-900 ring-2 ring-nuit-900/10 transition hover:ring-nuit-900/30 disabled:cursor-default ${etat}`}>
                      {m}
                      {choix && juste ? <Check className="h-5 w-5" aria-label="bonne réponse" /> : null}
                      {choix && !juste && m === choix ? <X className="h-5 w-5" aria-label="mauvaise réponse" /> : null}
                    </button>
                  </li>
                );
              })}
            </ul>
            {choix ? (
              <div className="pop mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-nuit-700" aria-live="polite">
                  {choix === x.mot ? 'Bravo !' : 'Presque.'} <b className="text-nuit-900">{x.mot}</b> : {x.fr}.{x.note ? <span className="block text-sm text-ardoise">{x.note}</span> : null}
                </p>
                <button type="button" onClick={suivant} autoFocus className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-nuit-900 px-5 font-bold text-creme hover:bg-nuit-800">
                  Suivant <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
