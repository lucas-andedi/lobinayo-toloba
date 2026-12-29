'use client';

// « Ta première leçon, ici » : trois répliques d'une vraie leçon. On écoute, on
// choisit ce que ça veut dire, l'appli répond avec ses sons. Rien à installer.

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw, Volume2, X } from 'lucide-react';
import { jouerSon, prechargerSons } from '@/lib/langues/sons';
import { son } from '@/lib/tts/version-sons';
import { Precharge } from '@/components/tts/vitrine/Precharge';

export function EssaiLecon({ langues }) {
  const [li, setLi] = useState(0);
  const [q, setQ] = useState(0);
  const [choix, setChoix] = useState(null);
  const [bons, setBons] = useState(0);
  const [joue, setJoue] = useState(false);
  const audio = useRef(null);
  const touche = useRef(false); // le visiteur a deja agi : on peut lancer la voix seul

  const l = langues[li];
  const fini = q >= l.questions.length;
  const question = fini ? null : l.questions[q];

  const ecouter = (src) => {
    if (!src) return;
    audio.current?.pause();
    const a = new Audio(son(src));
    audio.current = a;
    setJoue(true);
    a.onended = () => setJoue(false);
    a.onerror = () => setJoue(false);
    a.play().catch(() => setJoue(false));
  };

  useEffect(() => () => audio.current?.pause(), []);
  // Nouvelle question : la voix la dit d'elle-meme, si le visiteur a deja touche le jeu.
  useEffect(() => {
    if (touche.current && question?.src) ecouter(question.src);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [li, q]);

  const changer = (k) => {
    touche.current = true;
    audio.current?.pause();
    setLi(k); setQ(0); setChoix(null); setBons(0); setJoue(false);
  };

  const repondre = (k) => {
    if (choix !== null) return;
    touche.current = true;
    setChoix(k);
    const juste = question.choix[k] === question.fr;
    if (juste) setBons((b) => b + 1);
    jouerSon(juste ? 'juste' : 'faux');
  };

  const suivant = () => {
    const n = q + 1;
    setChoix(null);
    setQ(n);
    if (n >= l.questions.length) {
      audio.current?.pause();
      setTimeout(() => jouerSon('fin'), 150);
    }
  };

  return (
    <div onPointerOver={prechargerSons} onTouchStart={prechargerSons} onFocus={prechargerSons}
      className="overflow-hidden rounded-[2rem] bg-paper shadow-lift ring-1 ring-nuit-900/5">
      <Precharge sources={l.questions.map((x) => x.src).filter(Boolean)} />
      <div className="flex flex-wrap gap-1.5 border-b border-nuit-900/5 p-3" role="tablist" aria-label="Langue">
        {langues.map((x, k) => (
          <button key={x.cle} type="button" role="tab" aria-selected={k === li} onClick={() => changer(k)}
            className={`min-h-[40px] rounded-full px-4 text-sm font-bold transition motion-reduce:transition-none ${k === li ? 'text-creme' : 'bg-sable/60 text-nuit-800 hover:bg-sable'}`}
            style={k === li ? { background: x.couleur } : undefined}>
            {x.nom}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex gap-1.5" aria-hidden>
          {l.questions.map((_, k) => (
            <span key={k} className="h-2.5 flex-1 overflow-hidden rounded-full bg-sable">
              <span className="block h-full rounded-full transition-all duration-500" style={{ width: k < q ? '100%' : '0%', background: l.couleur }} />
            </span>
          ))}
        </div>

        {fini ? (
          <div className="py-6 text-center" aria-live="polite">
            <p className="font-display text-5xl font-bold" style={{ color: l.couleur }}>{bons} / {l.questions.length}</p>
            <p className="mt-3 text-xl font-bold text-nuit-900">{bons === l.questions.length ? 'Sans faute !' : bons ? 'Bien joué !' : 'C’est en se trompant qu’on retient.'}</p>
            <p className="mx-auto mt-2 max-w-md text-nuit-700">Tu viens de faire le début d’une vraie leçon de {l.nom.toLowerCase()}. La suite t’attend, avec les mots, la règle qui va avec et les dialogues.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link prefetch={false} href={l.lien} className="inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 font-bold text-creme shadow-card transition hover:-translate-y-0.5 motion-reduce:transition-none" style={{ background: l.couleur }}>
                Continuer la leçon <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
              <button type="button" onClick={() => changer(li)} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-sable/70 px-5 font-bold text-nuit-800 hover:bg-sable">
                <RotateCcw className="h-4 w-4" aria-hidden /> Rejouer
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="mt-6 text-sm font-bold uppercase tracking-wider text-ardoise">Écoute, puis choisis ce que ça veut dire</p>
            <div className="mt-3 flex items-center gap-4">
              <button type="button" onClick={() => { touche.current = true; ecouter(question.src); }} disabled={!question.src}
                aria-label="Écouter la phrase"
                className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-creme shadow-card transition hover:-translate-y-0.5 disabled:opacity-40 motion-reduce:transition-none"
                style={{ background: l.couleur }}>
                {joue ? <span className="onde-mini" aria-hidden><i /><i /><i /></span> : <Volume2 className="h-7 w-7" aria-hidden />}
              </button>
              <p className="font-display text-2xl font-bold leading-tight text-nuit-900 sm:text-3xl" lang={l.code}>{question.texte}</p>
            </div>

            <ul className="mt-6 grid gap-2.5">
              {question.choix.map((c, k) => {
                const juste = c === question.fr;
                const etat = choix === null ? '' : juste ? 'juste' : choix === k ? 'faux' : 'eteint';
                return (
                  <li key={c}>
                    <button type="button" onClick={() => repondre(k)} disabled={choix !== null}
                      className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-2xl px-4 text-left font-semibold ring-2 transition motion-reduce:transition-none ${
                        etat === 'juste' ? 'bg-teal-50 text-teal-800 ring-teal-600'
                          : etat === 'faux' ? 'essai-secoue bg-brique-50 text-brique-600 ring-brique-500'
                            : etat === 'eteint' ? 'bg-creme text-nuit-700/50 ring-transparent'
                              : 'bg-creme text-nuit-900 ring-nuit-900/10 hover:-translate-y-0.5 hover:ring-nuit-900/25'}`}>
                      {c}
                      {etat === 'juste' ? <Check className="h-5 w-5 shrink-0" aria-hidden /> : etat === 'faux' ? <X className="h-5 w-5 shrink-0" aria-hidden /> : null}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex min-h-[52px] items-center justify-between gap-3" aria-live="polite">
              <p className="text-sm text-ardoise">{choix === null ? `Question ${q + 1} sur ${l.questions.length}` : question.choix[choix] === question.fr ? 'Exact.' : `Non : « ${question.fr} »`}</p>
              {choix !== null ? (
                <button type="button" onClick={suivant} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800">
                  Continuer <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
