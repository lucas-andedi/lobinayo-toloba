'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Loader2, Volume2, VolumeX, X } from 'lucide-react';

import { cleLecture, construireEtape, estNoteLecture } from '@/lib/langues/lecture';
import { jouerSon, prechargerSons, reglerSons, sonsActifs } from '@/lib/langues/sons';
import { Dessin } from '@/components/scenes/Dessin';
import { suivre } from '@/lib/suivi';
import { FournisseurVoix } from './Voix';
import { boutonPrincipal } from './Exercices';
import { Assembler, EtapeLettre, EtapeSyllabes, LireMot, LirePhrase, OrdreSyllabes, Question, SonInitial, Texte, TrouverLettre } from './ExercicesLecture';
import { useProgression } from './useProgression';

const BRAVO = ['Bravo !', 'Oui !', 'C’est ça !', 'Bien lu !', 'Exact !'];

/**
 * UNE ÉTAPE DE « LIRE ET ÉCRIRE », en plein écran. Même principe que les
 * leçons : pas de vies, une erreur ne coûte rien, l'exercice manqué revient
 * une fois à la fin. L'étape finie est gardée comme une leçon, sous la clé
 * « <langue>/lire-<etape> » : elle compte dans « Mon parcours » et suit le
 * compte.
 *
 * d : { langue: {cle, nom, couleur}, etape, inv, connues, reserve, audios,
 *       suivante, retour }
 */
export function JoueurLecture(d) {
  return (
    <FournisseurVoix audios={d.audios}>
      <Joueur {...d} />
    </FournisseurVoix>
  );
}

function Joueur({ langue, etape, inv, connues, reserve, suivante, retour }) {
  const { enregistrer } = useProgression();
  const [items, setItems] = useState(null);
  const [i, setI] = useState(0);
  const [retourEx, setRetourEx] = useState(null);
  const [barre, setBarre] = useState(null);
  const [fini, setFini] = useState(null);
  const [sons, setSons] = useState(true);
  const stats = useRef({ notes: 0, justes: 0, rejoues: new Set() });
  const cle = cleLecture(etape.id);

  // Fabriquée après le montage : le hasard ne doit pas différer entre serveur et navigateur.
  useEffect(() => {
    setSons(sonsActifs());
    prechargerSons();
    setItems(construireEtape({ lecture: { langue: langue.cle, etapes: [etape] }, index: 0, inv, connues: new Set(connues), reserve }));
    suivre('lecon-debut', { l: langue.cle, k: cle });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const item = items?.[i];
  const notables = useMemo(() => (items ?? []).filter(estNoteLecture).length, [items]);

  const avancer = useCallback(() => {
    setRetourEx(null);
    if (i + 1 < items.length) {
      setI(i + 1);
      return;
    }
    const s = stats.current;
    const precision = s.notes ? s.justes / s.notes : 1;
    const gagnes = 10 + (s.notes && s.justes === s.notes ? 5 : 0);
    enregistrer({ langue: langue.cle, lecon: cle, gagnes, precision });
    jouerSon('fin');
    suivre('lecon-fin', { l: langue.cle, k: cle, n: precision * 100 });
    setFini({ gagnes, precision });
  }, [i, items, enregistrer, langue.cle, cle]);

  const repondre = useCallback(
    (r) => {
      if (r.neutre) {
        avancer();
        return;
      }
      const s = stats.current;
      const premiereFois = !s.rejoues.has(item.cle);
      if (premiereFois) {
        s.notes += 1;
        if (r.juste) s.justes += 1;
      }
      if (!r.juste && premiereFois) {
        s.rejoues.add(item.cle);
        setItems((t) => [...t, { ...item, cle: `${item.cle}-encore`, encore: true }]);
        s.rejoues.add(`${item.cle}-encore`);
      }
      if (sons) jouerSon(r.juste ? 'juste' : 'faux');
      setRetourEx({ ...r, titre: r.juste ? BRAVO[Math.floor(Math.random() * BRAVO.length)] : 'Regarde bien' });
    },
    [item, avancer, sons],
  );

  // Entrée : vérifier ou continuer, sans la souris.
  useEffect(() => {
    const f = (e) => {
      if (e.key !== 'Enter' || e.target.closest?.('input,textarea,a')) return;
      const b = document.querySelector('[data-action="continuer"], [data-action="verifier"]:not(:disabled)');
      if (b) {
        e.preventDefault();
        b.click();
      }
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, []);

  if (!items) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-creme">
        <Loader2 className="h-8 w-8 animate-spin text-ardoise motion-reduce:animate-none" aria-label="Préparation" />
      </div>
    );
  }

  if (fini) return <Bilan fini={fini} etape={etape} langue={langue} suivante={suivante} retour={retour} />;

  const faits = items.slice(0, i).filter(estNoteLecture).length + (retourEx ? 1 : 0);
  const progres = Math.min(1, (i + (retourEx ? 1 : 0)) / items.length);
  const props = { item, verrouille: Boolean(retourEx), onRepondre: repondre, barre, Dessin, couleur: langue.couleur };
  const VUES = { lettre: EtapeLettre, syllabes: EtapeSyllabes, trouverLettre: TrouverLettre, sonInitial: SonInitial, assembler: Assembler, lireMot: LireMot, ordreSyllabes: OrdreSyllabes, lirePhrase: LirePhrase, texte: Texte, question: Question };
  const Vue = VUES[item.type];

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-creme" role="dialog" aria-modal="true" aria-label={`Lire et écrire : ${etape.titre}`}>
      <header className="mx-auto flex w-full max-w-2xl items-center gap-3 px-4 pt-4 sm:px-6">
        <Link href={retour} className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-ardoise hover:bg-sable/60" aria-label="Quitter l’étape">
          <X className="h-7 w-7" aria-hidden />
        </Link>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-sable" role="progressbar" aria-valuemin={0} aria-valuemax={notables} aria-valuenow={faits} aria-label="Avancée de l’étape">
          <div className="h-full rounded-full bg-teal-500 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${Math.max(4, progres * 100)}%` }} />
        </div>
        <button
          type="button"
          onClick={() => {
            reglerSons(!sons);
            setSons(!sons);
          }}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-ardoise hover:bg-sable/60"
          aria-pressed={sons}
          aria-label={sons ? 'Couper les petits sons' : 'Remettre les petits sons'}
        >
          {sons ? <Volume2 className="h-6 w-6" aria-hidden /> : <VolumeX className="h-6 w-6" aria-hidden />}
        </button>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-4 pb-6 pt-5 sm:px-6 sm:pt-8">
        {item.encore && <p className="mb-3 inline-flex rounded-full bg-or-100 px-3 py-1 text-sm font-bold text-or-700">Encore une fois</p>}
        <div key={item.cle}>{Vue ? <Vue {...props} /> : null}</div>
      </main>

      <footer className={`border-t-2 transition-colors motion-reduce:transition-none ${retourEx ? (retourEx.juste ? 'border-teal-200 bg-teal-50' : 'border-brique-200 bg-brique-50') : 'border-nuit-900/10 bg-creme'}`}>
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
          {retourEx ? (
            <>
              <div className="min-w-0 flex-1" aria-live="assertive">
                <p className={`flex items-center gap-2 font-display text-2xl font-bold ${retourEx.juste ? 'text-teal-800' : 'text-brique-600'}`}>
                  {retourEx.juste ? <Check className="h-7 w-7" aria-hidden /> : <X className="h-7 w-7" aria-hidden />}
                  {retourEx.titre}
                </p>
                {!retourEx.juste && retourEx.bonne && <p className="mt-1 font-lecture text-xl text-nuit-900">{retourEx.bonne}</p>}
              </div>
              <button type="button" onClick={avancer} className={boutonPrincipal} data-action="continuer" autoFocus>
                Continuer
              </button>
            </>
          ) : (
            <div ref={setBarre} className="flex w-full justify-end" />
          )}
        </div>
      </footer>
    </div>
  );
}

function Bilan({ fini, etape, langue, suivante, retour }) {
  const pct = Math.round(fini.precision * 100);
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-creme" role="dialog" aria-modal="true" aria-label="Étape terminée">
      <div className="mx-auto flex min-h-full w-full max-w-xl flex-col items-center px-5 py-10 text-center">
        <p className="font-display text-4xl font-bold text-nuit-900">Étape finie !</p>
        <p className="mt-3 font-lecture text-3xl font-bold" style={{ color: langue.couleur }}>{etape.titre}</p>
        <dl className="mt-8 grid w-full max-w-sm grid-cols-2 gap-3">
          <div className="rounded-2xl bg-or-400 p-1">
            <dt className="py-1 text-xs font-bold uppercase text-nuit-900">Points</dt>
            <dd className="rounded-xl bg-paper py-3 font-display text-2xl font-bold text-nuit-900">+{fini.gagnes}</dd>
          </div>
          <div className="rounded-2xl bg-teal-500 p-1">
            <dt className="py-1 text-xs font-bold uppercase text-white">Du premier coup</dt>
            <dd className="rounded-xl bg-paper py-3 font-display text-2xl font-bold text-nuit-900">{pct} %</dd>
          </div>
        </dl>
        <p className="mt-6 max-w-md text-lg text-nuit-800">
          {pct >= 90 ? 'Tu peux passer à la suite.' : 'Tu peux refaire cette étape demain : on apprend à lire en répétant.'}
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          {suivante && <Link href={suivante} className={boutonPrincipal}>Étape suivante</Link>}
          <Link href={retour} className="inline-flex min-h-[56px] items-center justify-center rounded-2xl px-6 font-display text-lg font-bold text-nuit-900 ring-2 ring-nuit-900/15 hover:bg-paper">
            Retour au chemin
          </Link>
        </div>
      </div>
    </div>
  );
}
