'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Check, Flame, Loader2, Volume2, VolumeX, X } from 'lucide-react';

import { construireLecon, construireRevision, estNote } from '@/lib/langues/exercices';
import { aujourdhui, points, serie } from '@/lib/langues/progression';
import { jouerSon, prechargerSons, reglerSons, sonsActifs } from '@/lib/langues/sons';
import { FournisseurVoix } from './Voix';
import { Choix, Decouverte, Ecrire, EtapeDialogue, EtapeFiche, EtapeScene, ImageChoix, Paires, Situation, Tuiles, boutonPrincipal } from './Exercices';
import { Scene } from '@/components/scenes/Scene';
import { Dessin } from '@/components/scenes/Dessin';
import { FicheGrammaire, Paragraphes } from './Fiche';
import { Signaler } from './Signaler';
import { useProgression } from './useProgression';
import { suivre } from '@/lib/suivi';
import { Zola, ZolaBulle } from '@/components/mascotte/Zola';
import { bonneReponse, erreur as zolaErreur, finDeLecon } from '@/lib/zola';
import { InviteCompte } from './InviteCompte';


/**
 * LE LECTEUR D'UNE LECON (ou d'une seance de revision), en plein ecran.
 *
 * Pas de vies, pas d'energie : une erreur ne coute rien, l'exercice rate
 * revient simplement a la fin de la lecon (une fois). La precision compte
 * les bonnes reponses du premier coup.
 *
 * d : { langue: {cle, nom, couleur}, lecon, nouveaux, connus, autresPhrases,
 *       fiche, audios, avance, suivante, retour, culture, revision, seance }
 *
 * `seance` : des exercices deja prets (la seance preparee par le serveur,
 * RevisionIA.jsx). Elle se joue et s'enregistre comme une revision.
 */
export function JoueurLecon(d) {
  return (
    <FournisseurVoix audios={d.audios}>
      {!d.revision && !d.seance && <InviteCompte langue={d.langue} lecon={d.lecon} />}
      <Joueur {...d} />
    </FournisseurVoix>
  );
}

function Joueur({ langue, lecon, nouveaux, connus, autresPhrases, fiche, audios, avance, suivante, retour, culture, revision, seance, plusLoin, acquis }) {
  const { enregistrer } = useProgression();
  const [items, setItems] = useState(null);
  const [i, setI] = useState(0);
  const [retourEx, setRetourEx] = useState(null); // la correction affichee
  const [barre, setBarre] = useState(null);
  const [fini, setFini] = useState(null);
  const [voirRegle, setVoirRegle] = useState(false);
  const [sons, setSons] = useState(true);
  const [combo, setCombo] = useState(0);
  const stats = useRef({ notes: 0, justes: 0, resultats: {}, rejoues: new Set() });

  // Fabriquee apres le montage : le hasard ne doit pas differer entre serveur et navigateur.
  useEffect(() => {
    setSons(sonsActifs());
    prechargerSons();
    if (seance) setItems(seance);
    else if (revision) setItems(construireRevision(revision.mots, connus, audios));
    else {
      setItems(construireLecon({ lecon: { ...lecon, fiche }, nouveaux, connus, autresPhrases, audios, avance }));
      suivre('lecon-debut', { l: langue.cle, k: lecon.id });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const item = items?.[i];
  const notables = useMemo(() => (items ?? []).filter(estNote).length, [items]);

  const avancer = useCallback(() => {
    setRetourEx(null);
    if (i + 1 < items.length) {
      setI(i + 1);
      return;
    }
    // Fin de lecon : on enregistre une fois, et on montre le bilan.
    const s = stats.current;
    const precision = s.notes ? s.justes / s.notes : 1;
    const gagnes = revision ? 5 + Math.min(10, s.justes) : 10 + (s.notes && s.justes === s.notes ? 5 : 0);
    for (const m of nouveaux ?? []) if (!(m.id in s.resultats)) s.resultats[m.id] = true;
    const avant = serie(lireEtatSur()).jours;
    const etat = enregistrer({ langue: langue.cle, lecon: revision ? null : lecon.id, gagnes, precision, resultats: s.resultats });
    jouerSon('fin');
    // la serie de jours s'allonge : un second son, une fois le premier fini
    if (serie(etat).jours > avant) setTimeout(() => jouerSon('serie'), 2100);
    suivre(revision ? 'revision-fin' : 'lecon-fin', { l: langue.cle, k: revision ? undefined : lecon.id, n: precision * 100 });
    setFini({ gagnes, precision, serie: serie(etat), avant, jour: points(etat).jour, objectif: etat.objectif });
  }, [i, items, enregistrer, langue.cle, lecon, nouveaux, revision]);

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
        for (const id of item.motIds ?? []) {
          const juste = r.juste && !(r.motsFaux ?? []).includes(id);
          s.resultats[id] = (s.resultats[id] ?? true) && juste;
        }
      }
      // Rate du premier coup : il revient a la fin (sauf les paires, deja refaites sur place).
      if (!r.juste && premiereFois && !r.paires) {
        s.rejoues.add(item.cle);
        setItems((t) => [...t, { ...item, cle: `${item.cle}-encore`, encore: true }]);
        s.rejoues.add(`${item.cle}-encore`);
      }
      const suite = r.juste ? combo + 1 : 0;
      setCombo(suite);
      // 3, 5, 10 bonnes reponses d'affilee : le son de la serie remplace le son simple
      if (sons) jouerSon(r.juste && [3, 5, 10, 15, 20].includes(suite) ? 'combo' : r.juste || r.paires ? 'juste' : 'faux');
      // Zola reagit : fier sur une bonne reponse, encourageant sur une erreur (jamais de reproche).
      setRetourEx({
        ...r,
        titre: r.juste ? (r.presque ? 'Presque parfait !' : bonneReponse(langue.cle, suite)) : r.paires ? 'Toutes les paires sont reliées' : 'Pas tout à fait',
        zola: !r.juste && !r.paires ? zolaErreur(langue.cle) : null,
      });
    },
    [item, avancer, sons, combo, langue.cle],
  );

  // Entree : verifier ou continuer, sans la souris.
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
        <Loader2 className="h-8 w-8 animate-spin text-ardoise motion-reduce:animate-none" aria-label="Préparation de la leçon" />
      </div>
    );
  }

  if (fini) return <Bilan fini={fini} langue={langue} lecon={lecon} suivante={suivante} retour={retour} culture={culture} revision={revision} plusLoin={plusLoin} acquis={acquis} />;

  const faits = items.slice(0, i).filter(estNote).length + (retourEx ? 1 : 0);
  const progres = Math.min(1, (items.slice(0, i).length + (retourEx ? 1 : 0)) / items.length);
  const props = { item, verrouille: Boolean(retourEx), onRepondre: repondre, barre, reponseDonnee: retourEx?.choisi };
  let vue;
  if (item.type === 'decouverte') vue = <Decouverte {...props} Dessin={Dessin} />;
  else if (item.type === 'scene') vue = <EtapeScene {...props} Illustration={Scene} />;
  else if (item.type === 'situation') vue = <Situation {...props} />;
  else if (item.type === 'image') vue = <ImageChoix {...props} Dessin={Dessin} />;
  else if (item.type === 'fiche') vue = <EtapeFiche {...props} couleur={langue.couleur} />;
  else if (item.type === 'dialogue') vue = <EtapeDialogue {...props} scene={item.scene} Illustration={Scene} />;
  else if (item.type === 'paires') vue = <Paires {...props} />;
  else if (item.type === 'tuiles') vue = <Tuiles {...props} connus={connus} />;
  else if (item.type === 'ecrire') vue = <Ecrire {...props} />;
  else vue = <Choix {...props} />;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-creme" role="dialog" aria-modal="true" aria-label={revision ? 'Révision' : `Leçon : ${lecon.titre}`}>
      <header className="mx-auto flex w-full max-w-3xl items-center gap-3 px-4 pt-4 sm:px-6">
        <Link href={retour} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ardoise hover:bg-sable/60" aria-label="Quitter la leçon">
          <X className="h-6 w-6" aria-hidden />
        </Link>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-sable" role="progressbar" aria-valuemin={0} aria-valuemax={notables} aria-valuenow={faits} aria-label="Avancée de la leçon">
          <div className="h-full rounded-full bg-teal-500 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${Math.max(4, progres * 100)}%` }} />
        </div>
        {combo >= 3 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-or-100 px-2.5 py-1 text-sm font-bold text-or-700" aria-live="polite">
            <Flame className="h-4 w-4 text-brique-500" aria-hidden /> {combo}<span className="sr-only"> bonnes réponses d’affilée</span>
          </span>
        )}
        {fiche && item.type !== 'fiche' && (
          <button type="button" onClick={() => setVoirRegle(true)} className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-teal-700 hover:bg-teal-50">
            <BookOpen className="h-5 w-5" aria-hidden /> <span className="hidden sm:inline">La règle</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            reglerSons(!sons);
            setSons(!sons);
          }}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ardoise hover:bg-sable/60"
          aria-pressed={sons}
          aria-label={sons ? 'Couper les petits sons' : 'Remettre les petits sons'}
        >
          {sons ? <Volume2 className="h-5 w-5" aria-hidden /> : <VolumeX className="h-5 w-5" aria-hidden />}
        </button>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 overflow-y-auto px-4 pb-6 pt-6 sm:px-6 sm:pt-10">
        {item.encore && <p className="mb-3 inline-flex rounded-full bg-or-100 px-3 py-1 text-sm font-bold text-or-700">On y revient</p>}
        <div key={item.cle}>{vue}</div>
      </main>

      <footer
        className={`border-t-2 transition-colors motion-reduce:transition-none ${retourEx ? (retourEx.juste || retourEx.paires ? 'border-teal-200 bg-teal-50' : 'border-brique-200 bg-brique-50') : 'border-nuit-900/10 bg-creme'}`}
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
          {retourEx ? (
            <>
              <Zola humeur={retourEx.juste || retourEx.paires ? 'fier' : 'encourage'} className="zola-arrive hidden h-20 w-20 shrink-0 self-start sm:block" />
              <div className="min-w-0 flex-1" aria-live="assertive">
                <p className={`flex items-center gap-2 font-display text-xl font-bold ${retourEx.juste || retourEx.paires ? 'text-teal-800' : 'text-brique-600'}`}>
                  <Zola humeur={retourEx.juste || retourEx.paires ? 'fier' : 'encourage'} className="zola-arrive h-12 w-12 shrink-0 sm:hidden" anime={false} />
                  {retourEx.juste || retourEx.paires ? <Check className="hidden h-6 w-6 sm:block" aria-hidden /> : <X className="hidden h-6 w-6 sm:block" aria-hidden />}
                  {retourEx.titre}
                </p>
                {retourEx.zola && <p className="mt-1 text-nuit-700"><span className="sr-only">Zola : </span>{retourEx.zola}</p>}
                {!retourEx.juste && retourEx.bonne && (
                  <p className="mt-1 text-nuit-800">La bonne réponse : <strong className="text-nuit-900">{retourEx.bonne}</strong></p>
                )}
                {retourEx.presque && <p className="mt-1 text-nuit-800">Attention à l’orthographe : <strong>{retourEx.bonne}</strong></p>}
                {retourEx.traduction && retourEx.juste && <p className="mt-1 text-nuit-700">« {retourEx.traduction} »</p>}
                {retourEx.explication && <div className="mt-1 leading-relaxed text-nuit-800"><Paragraphes texte={retourEx.explication} /></div>}
                <Signaler langue={langue.cle} lecon={lecon?.id ?? 'revision'} item={item} />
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

      {voirRegle && fiche && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-nuit-950/50 sm:items-center" onClick={() => setVoirRegle(false)} role="presentation">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-creme p-5 sm:rounded-3xl sm:p-7" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={fiche.titre}>
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-2xl font-bold text-nuit-900">{fiche.titre}</h2>
              <button type="button" onClick={() => setVoirRegle(false)} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-sable/60" aria-label="Fermer la règle">
                <X className="h-6 w-6" aria-hidden />
              </button>
            </div>
            <div className="mt-4"><FicheGrammaire fiche={fiche} couleur={langue.couleur} /></div>
          </div>
        </div>
      )}
    </div>
  );
}

// La serie AVANT la lecon, pour fêter le jour ou elle s'allonge.
function lireEtatSur() {
  try {
    return JSON.parse(window.localStorage.getItem('lobinayo:langues')) ?? { jours: {} };
  } catch {
    return { jours: {} };
  }
}

function Bilan({ fini, langue, lecon, suivante, retour, culture, revision, plusLoin = [], acquis = [] }) {
  const pct = Math.round(fini.precision * 100);
  const allonge = fini.serie.jours > fini.avant;
  const objectifAtteint = fini.jour >= fini.objectif;
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-creme" role="dialog" aria-modal="true" aria-label="Leçon terminée">
      <div className="mx-auto flex min-h-full w-full max-w-xl flex-col items-center px-5 py-10 text-center">
        <ZolaBulle humeur="fier" taille="h-28 w-28" className="zola-arrive mb-6 text-left" fond="bg-or-50">
          <p className="font-semibold">{finDeLecon({ precision: fini.precision, serieAllongee: allonge, jours: fini.serie.jours, revision })}</p>
        </ZolaBulle>
        <p className="font-display text-4xl font-bold text-nuit-900">{revision ? 'Révision faite !' : 'Leçon terminée !'}</p>
        <p className="mt-2 text-lg text-nuit-700">{revision ? 'Ces mots tiendront plus longtemps.' : lecon.titre}</p>
        <dl className="mt-8 grid w-full grid-cols-3 gap-3">
          <div className="rounded-2xl bg-or-400 p-1">
            <dt className="py-1 text-xs font-bold uppercase text-nuit-900">Points</dt>
            <dd className="rounded-xl bg-paper py-3 font-display text-2xl font-bold text-nuit-900">+{fini.gagnes}</dd>
          </div>
          <div className="rounded-2xl bg-teal-500 p-1">
            <dt className="py-1 text-xs font-bold uppercase text-white">Précision</dt>
            <dd className="rounded-xl bg-paper py-3 font-display text-2xl font-bold text-nuit-900">{pct} %</dd>
          </div>
          <div className="rounded-2xl bg-brique-400 p-1">
            <dt className="py-1 text-xs font-bold uppercase text-white">Série</dt>
            <dd className="flex items-center justify-center gap-1 rounded-xl bg-paper py-3 font-display text-2xl font-bold text-nuit-900">
              <Flame className="h-6 w-6 text-brique-500" aria-hidden /> {fini.serie.jours}
            </dd>
          </div>
        </dl>
        <p className="mt-6 text-lg text-nuit-800">
          {allonge && fini.serie.jours > 1 ? `${fini.serie.jours} jours d’affilée. Ta série grandit ! ` : allonge ? 'Ta série commence aujourd’hui. ' : ''}
          {objectifAtteint ? 'Objectif du jour atteint.' : `Encore ${fini.objectif - fini.jour} points pour l’objectif du jour.`}
        </p>
        {acquis.length > 0 && (
          <section className="mt-8 w-full rounded-3xl p-5 text-left text-creme shadow-card" style={{ background: langue.couleur }} aria-labelledby="acquis">
            <h2 id="acquis" className="font-display text-lg font-bold text-creme">Ce que tu sais dire maintenant</h2>
            <ul className="mt-3 space-y-2">
              {acquis.map((p) => (
                <li key={p.texte}>
                  <span className="block text-lg font-semibold">{p.texte}</span>
                  <span className="block text-creme/80">{p.fr}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {plusLoin.length > 0 && (
          <section className="mt-8 w-full rounded-3xl bg-paper p-5 text-left shadow-soft ring-1 ring-nuit-900/5" aria-labelledby="plus-loin">
            <h2 id="plus-loin" className="font-display text-lg font-bold text-nuit-900">Pour aller plus loin</h2>
            <p className="mt-1 text-sm text-ardoise">D’autres mots du même thème, à garder en tête.</p>
            <ul className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
              {plusLoin.map((m) => (
                <li key={m.mot} className="flex gap-2"><strong className="text-nuit-900">{m.mot}</strong><span className="text-nuit-700">{m.fr}</span></li>
              ))}
            </ul>
          </section>
        )}
        {culture && (
          <aside className="mt-8 w-full rounded-3xl bg-paper p-5 text-left shadow-card ring-1 ring-nuit-900/5">
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: langue.couleur }}>Le savais-tu ?</p>
            <h2 className="mt-1 font-display text-xl font-bold text-nuit-900">{culture.titre}</h2>
            <div className="mt-2 space-y-2 leading-relaxed text-nuit-800"><Paragraphes texte={culture.texte} /></div>
          </aside>
        )}
        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          {suivante && (
            <Link href={suivante} className={boutonPrincipal}>Leçon suivante</Link>
          )}
          <Link href={retour} className="inline-flex min-h-[52px] items-center justify-center rounded-2xl px-6 font-display text-lg font-bold text-nuit-900 ring-2 ring-nuit-900/15 hover:bg-paper">
            Retour au chemin
          </Link>
        </div>
        <p className="mt-6 text-xs text-ardoise">Enregistré sur cet appareil, le {aujourdhui().split('-').reverse().join('/')}.</p>
      </div>
    </div>
  );
}
