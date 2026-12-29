'use client';

import { TexteTouchable } from './TexteTouchable';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';

import { melanger } from '@/lib/langues/exercices';
import { jouerSon } from '@/lib/langues/sons';
import { suivre } from '@/lib/suivi';
import { BoutonVoix, FournisseurVoix, useVoix } from './Voix';
import { useProgression } from './useProgression';

/**
 * UNE CONVERSATION A JOUER. L'eleve tient un role : a chaque tour, l'autre
 * personnage parle, puis l'eleve choisit sa reponse parmi trois. Une mauvaise
 * reponse est expliquee et l'eleve reessaie ; la bonne s'affiche dans le fil et
 * la scene avance. A la fin, on peut relire toute la conversation, traduite.
 *
 * illustration : la scene deja dessinee par le serveur (un element React).
 */
export function JoueurConversation(props) {
  return (
    <FournisseurVoix audios={props.audios}>
      <Conversation {...props} />
    </FournisseurVoix>
  );
}

function Bulle({ cote, qui, texte, fr, voirFr, couleur }) {
  const moi = cote === 'moi';
  return (
    <li className={`flex ${moi ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-soft ${moi ? 'rounded-tr-sm text-white' : 'rounded-tl-sm bg-paper ring-1 ring-nuit-900/10'}`} style={moi ? { background: couleur } : undefined}>
        <p className={`text-xs font-bold uppercase tracking-wide ${moi ? 'text-white/80' : 'text-ardoise'}`}>{qui}</p>
        <div className="mt-0.5 flex items-start gap-2">
          {!moi && <BoutonVoix texte={texte} lent={false} />}
          <p className="text-lg font-semibold leading-snug">{moi ? texte : <TexteTouchable texte={texte} />}</p>
        </div>
        {voirFr && <p className={`mt-0.5 text-sm ${moi ? 'text-white/85' : 'text-ardoise'}`}>{fr}</p>}
      </div>
    </li>
  );
}

function Conversation({ langue, conversation, illustration }) {
  const c = conversation;
  const { enregistrer } = useProgression();
  useEffect(() => {
    suivre('conversation', { l: langue.cle, k: c.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c.id]);
  const { jouer } = useVoix();
  const [tour, setTour] = useState(0);
  const [fil, setFil] = useState([]); // ce qui a ete dit
  const [rates, setRates] = useState(new Set()); // reponses deja ecartees pour ce tour
  const [explication, setExplication] = useState(null);
  const [premierCoup, setPremierCoup] = useState(0);
  const [voirFr, setVoirFr] = useState(false);
  const [fini, setFini] = useState(false);
  const bas = useRef(null);

  // L'ordre des reponses est tire au sort une fois par tour, apres le montage.
  const [ordres, setOrdres] = useState(null);
  useEffect(() => {
    setOrdres(c.tours.map((t) => melanger(t.reponses.map((_, i) => i), Math.random)));
  }, [c]);

  const t = c.tours[tour];
  // L'autre parle au debut de chaque tour.
  useEffect(() => {
    if (!t || fini) return;
    if (t.qui && t.texte) {
      setFil((f) => (f.some((x) => x.tour === tour && x.cote === 'autre') ? f : [...f, { tour, cote: 'autre', qui: t.qui, texte: t.texte, fr: t.fr }]));
      jouer(t.texte);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour, fini]);
  useEffect(() => {
    bas.current?.scrollIntoView?.({ block: 'end', behavior: 'smooth' });
  }, [fil, explication, fini]);

  const repondre = (i) => {
    const r = t.reponses[i];
    if (!r.juste) {
      jouerSon('faux');
      setRates(new Set([...rates, i]));
      setExplication(r.pourquoi);
      return;
    }
    jouerSon('juste');
    if (rates.size === 0) setPremierCoup((n) => n + 1);
    setFil((f) => [...f, { tour, cote: 'moi', qui: c.toi, texte: r.texte, fr: r.fr }]);
    setRates(new Set());
    setExplication(null);
    if (tour + 1 < c.tours.length) setTimeout(() => setTour(tour + 1), 450);
    else {
      setTimeout(() => {
        if (c.fin) {
          setFil((f) => [...f, { tour: 'fin', cote: 'autre', qui: c.fin.qui, texte: c.fin.texte, fr: c.fin.fr }]);
          jouer(c.fin.texte);
        }
        setFini(true);
        jouerSon('fin');
        enregistrer({ langue: langue.cle, lecon: null, gagnes: 10, precision: 1, resultats: {} });
      }, 450);
    }
  };

  const recommencer = () => {
    setTour(0);
    setFil([]);
    setRates(new Set());
    setExplication(null);
    setPremierCoup(0);
    setFini(false);
    setOrdres(c.tours.map((x) => melanger(x.reponses.map((_, i) => i), Math.random)));
  };

  return (
    <div className="mx-auto max-w-2xl">
      {illustration && <div className="-mx-4 overflow-hidden bg-sable/40 sm:mx-0 sm:rounded-3xl sm:shadow-card">{illustration}</div>}
      <p className="mt-4 leading-relaxed text-nuit-800">{c.scene?.recit}</p>
      <p className="mt-2 rounded-2xl bg-or-50 px-4 py-2.5 text-nuit-800 ring-1 ring-or-200">
        Tu es <strong>{c.toi}</strong>. {c.objectif}
      </p>
      <div className="mt-4 flex justify-end">
        <button type="button" onClick={() => setVoirFr(!voirFr)} aria-pressed={voirFr} className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-paper px-4 text-sm font-semibold text-nuit-800 ring-1 ring-nuit-900/15">
          {voirFr ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />} {voirFr ? 'Cacher la traduction' : 'Voir la traduction'}
        </button>
      </div>
      <ol className="mt-3 space-y-3" aria-live="polite" aria-label="La conversation">
        {fil.map((m, k) => <Bulle key={k} {...m} voirFr={voirFr || fini} couleur={langue.couleur} />)}
      </ol>

      {!fini && t && ordres && (
        <section className="mt-6" aria-label="Ta réponse">
          <p className="text-sm font-bold uppercase tracking-wider text-ardoise">Que réponds-tu ?</p>
          <ul className="mt-2 grid gap-2">
            {ordres[tour].map((i) => {
              const r = t.reponses[i];
              const ecartee = rates.has(i);
              return (
                <li key={i}>
                  <button
                    type="button"
                    disabled={ecartee}
                    onClick={() => repondre(i)}
                    className={`flex min-h-[56px] w-full flex-col items-start justify-center rounded-2xl px-4 py-2 text-left transition motion-reduce:transition-none ${ecartee ? 'bg-brique-50 text-brique-600 line-through ring-1 ring-brique-200' : 'bg-paper text-nuit-900 shadow-[0_3px_0_rgba(12,42,58,0.12)] ring-2 ring-nuit-900/10 hover:bg-white'}`}
                  >
                    <span className="text-lg font-semibold">{r.texte}</span>
                    {voirFr && <span className="text-sm text-ardoise">{r.fr}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
          {explication && <p className="mt-3 rounded-2xl bg-brique-50 px-4 py-3 text-nuit-800 ring-1 ring-brique-200" role="status">{explication} Essaie une autre réponse.</p>}
        </section>
      )}

      {fini && (
        <section className="mt-8 rounded-3xl p-6 text-center text-creme shadow-card" style={{ background: langue.couleur }}>
          <p className="font-display text-2xl font-bold text-creme">Conversation réussie !</p>
          <p className="mt-1 text-creme/90">{premierCoup} réponse{premierCoup > 1 ? 's' : ''} sur {c.tours.length} trouvée{premierCoup > 1 ? 's' : ''} du premier coup · +10 points</p>
          <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
            <button type="button" onClick={recommencer} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-creme px-5 font-bold text-nuit-900">
              <RotateCcw className="h-4 w-4" aria-hidden /> Rejouer
            </button>
            <Link href={`/${langue.cle}/conversations`} className="inline-flex min-h-[48px] items-center justify-center rounded-2xl px-5 font-bold text-creme ring-2 ring-creme/50">
              Autres conversations
            </Link>
          </div>
        </section>
      )}
      <div ref={bas} />
    </div>
  );
}
