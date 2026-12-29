'use client';

import Link from 'next/link';
import { BookOpen, Check, Flame, MessagesSquare, Puzzle, RotateCcw, Star, Target } from 'lucide-react';

import { OBJECTIFS, PLAFOND_REVISION, bilanMots, leconFaite, motsDuJour, points, semaine, serie } from '@/lib/langues/progression';
import { useProgression } from './useProgression';

// Le jour de la semaine d'une date AAAA-MM-JJ, lue en heure locale.
const jourSemaine = (j) => { const [a, m, d] = j.split('-').map(Number); return new Date(a, m - 1, d).getDay(); };

const ICONES = { vocabulaire: Star, grammaire: Puzzle, dialogue: MessagesSquare };
const TYPES = { vocabulaire: 'Mots', grammaire: 'Règle', dialogue: 'Scène' };
// Le zigzag du chemin : un decalage par position dans l'unite.
const DECALAGES = ['translate-x-0', 'translate-x-12 sm:translate-x-16', 'translate-x-0', '-translate-x-12 sm:-translate-x-16'];

/**
 * LE CHEMIN D'UNE LANGUE. Toutes les lecons sont ouvertes : le chemin
 * CONSEILLE la suivante (elle brille), il n'enferme personne. Celui qui sait
 * deja saluer en lingala n'a pas a le prouver pour aller au marche.
 *
 * unites : [{ id, titre, objectif, lecons: [{ id, titre, type }] }]
 */
export function Chemin({ langue, unites, vignettes = {} }) {
  const { etat } = useProgression();
  const toutes = unites.flatMap((u) => u.lecons);
  const prochaine = etat ? toutes.find((l) => !leconFaite(etat, langue.cle, l.id))?.id : toutes[0]?.id;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
      <ol className="space-y-10" aria-label="Les unités">
        {unites.map((u, iu) => {
          const faites = etat ? u.lecons.filter((l) => leconFaite(etat, langue.cle, l.id)).length : 0;
          return (
            <li key={u.id}>
              {(iu === 0 || iu === 10 || iu === 20 || iu === 27) && (
                <p className="mb-4 text-sm font-bold uppercase tracking-wider text-ardoise">
                  {iu === 0 ? 'Niveau 1 · Découverte' : iu === 10 ? 'Niveau 2 · Le monde autour de toi' : iu === 20 ? 'Niveau 3 · Les thèmes de l’école' : 'Niveau 4 · La vie de tous les jours'}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 overflow-hidden rounded-3xl p-5 text-creme shadow-card sm:flex-nowrap" style={{ background: langue.couleur }}>
                {vignettes[u.id] && (
                  <div className="-mx-5 -mt-5 mb-1 w-[calc(100%+2.5rem)] sm:order-last sm:m-0 sm:-my-5 sm:-mr-5 sm:w-56 sm:shrink-0" aria-hidden="true">
                    {vignettes[u.id]}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-creme/80">Unité {iu + 1} · {faites}/{u.lecons.length}</p>
                  <h2 className="mt-0.5 font-display text-2xl font-bold text-creme">{u.titre}</h2>
                  <p className="mt-1 text-creme/85">{u.objectif}</p>
                </div>
                <Link href={`/${langue.cle}/unite/${u.id}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-black/20 px-4 text-sm font-bold text-creme ring-1 ring-creme/30 hover:bg-black/30">
                  <BookOpen className="h-4 w-4" aria-hidden /> Le guide
                </Link>
              </div>
              <ol className="mt-6 flex flex-col items-center gap-5" aria-label={`Leçons de l’unité ${iu + 1}`}>
                {u.lecons.map((l, il) => {
                  const fait = etat ? leconFaite(etat, langue.cle, l.id) : false;
                  const conseillee = l.id === prochaine;
                  const Icone = fait ? Check : ICONES[l.type] ?? Star;
                  return (
                    <li key={l.id} className={`relative flex flex-col items-center transition-transform ${DECALAGES[il % 4]}`}>
                      {conseillee && (
                        <span className="mb-2 animate-bounce rounded-xl bg-paper px-3 py-1 text-sm font-bold shadow-soft ring-1 ring-nuit-900/10 motion-reduce:animate-none" style={{ color: langue.couleur }}>
                          {fait ? 'À revoir' : faites || iu ? 'Continuer' : 'Commencer'}
                        </span>
                      )}
                      <Link
                        href={`/${langue.cle}/lecon/${l.id}`}
                        className={`relative inline-flex h-[72px] w-[72px] items-center justify-center rounded-full transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 active:translate-y-[3px] motion-reduce:transition-none ${
                          fait ? 'bg-or-400 text-nuit-900 shadow-[0_6px_0_#A8761C]' : conseillee ? 'text-white shadow-[0_6px_0_rgba(0,0,0,0.25)] ring-4 ring-offset-4 ring-offset-creme' : 'bg-sable text-nuit-600 shadow-[0_6px_0_#D9CDB4] hover:bg-[#E6DAC2]'
                        }`}
                        style={conseillee && !fait ? { background: langue.couleur, '--tw-ring-color': `${langue.couleur}55` } : undefined}
                        aria-label={`${l.titre} (${TYPES[l.type] ?? l.type})${fait ? ', faite' : ''}${conseillee ? ', conseillée' : ''}`}
                      >
                        <Icone className="h-8 w-8" aria-hidden />
                      </Link>
                      <span className="mt-2 max-w-[11rem] text-center text-sm font-semibold leading-tight text-nuit-800">{l.titre}</span>
                    </li>
                  );
                })}
              </ol>
            </li>
          );
        })}
      </ol>

      <aside className="grid gap-4 lg:sticky lg:top-24">
        <Tableau langue={langue} etat={etat} />
      </aside>
    </div>
  );
}

/** Le tableau de bord de la langue : la serie, l'objectif du jour, la revision. */
export function Tableau({ langue, etat }) {
  const { changerObjectif } = useProgression();
  if (!etat) return <div className="h-64 animate-pulse rounded-3xl bg-sable/50 motion-reduce:animate-none" aria-hidden />;
  const s = serie(etat);
  const p = points(etat);
  const a = motsDuJour(etat, langue.cle).length;
  const b = bilanMots(etat, langue.cle);
  const pct = Math.min(100, Math.round((p.jour / etat.objectif) * 100));
  const jours = semaine(etat);
  return (
    <>
      <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5" aria-label="Ta série">
        <div className="flex items-center gap-3">
          <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${s.faiteAujourdhui ? 'bg-or-100 text-brique-500' : 'bg-sable text-ardoise'}`}>
            <Flame className="h-7 w-7" aria-hidden />
          </span>
          <div>
            <p className="font-display text-2xl font-bold text-nuit-900">{s.jours} jour{s.jours > 1 ? 's' : ''}</p>
            <p className="text-sm text-ardoise">{s.faiteAujourdhui ? 'Ta série continue aujourd’hui.' : s.jours ? 'Une leçon aujourd’hui la prolonge.' : 'Une leçon aujourd’hui la commence.'}</p>
          </div>
        </div>
        <ol className="mt-4 grid grid-cols-7 gap-1.5" aria-label="Les sept derniers jours">
          {jours.map((j) => (
            <li key={j.jour} className="flex flex-col items-center gap-1">
              <span className={`h-7 w-7 rounded-full ${j.points ? 'bg-or-400' : 'bg-sable'}`} title={`${j.jour.split('-').reverse().join('/')} : ${j.points} points`} />
              <span className="text-[11px] text-ardoise" aria-hidden>{['D', 'L', 'M', 'M', 'J', 'V', 'S'][jourSemaine(j.jour)]}</span>
              <span className="sr-only">{j.jour} : {j.points ? `${j.points} points` : 'rien'}</span>
            </li>
          ))}
        </ol>
        {s.pardonnes > 0 && <p className="mt-3 text-xs text-ardoise">Un jour manqué t’a été pardonné : ça arrive, la série tient.</p>}
      </section>

      <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5" aria-label="L’objectif du jour">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-teal-700" aria-hidden />
          <h2 className="font-display text-lg font-bold text-nuit-900">Objectif du jour</h2>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-sable" role="progressbar" aria-valuemin={0} aria-valuemax={etat.objectif} aria-valuenow={p.jour} aria-label="Points du jour">
          <div className="h-full rounded-full bg-or-400" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-sm text-nuit-800"><strong>{p.jour}</strong> / {etat.objectif} points{pct >= 100 ? ' · atteint !' : ''}</p>
        <label className="mt-3 block text-sm text-ardoise">
          <span className="sr-only">Choisir l’objectif</span>
          <select value={etat.objectif} onChange={(e) => changerObjectif(Number(e.target.value))} className="min-h-[40px] w-full rounded-xl border border-nuit-900/15 bg-white px-3 text-sm text-nuit-900">
            {OBJECTIFS.map((o) => <option key={o.points} value={o.points}>{o.nom} : {o.points} points ({o.detail})</option>)}
          </select>
        </label>
      </section>

      <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5" aria-label="La révision">
        <div className="flex items-center gap-2">
          <RotateCcw className="h-5 w-5 text-teal-700" aria-hidden />
          <h2 className="font-display text-lg font-bold text-nuit-900">Tes mots</h2>
        </div>
        <p className="mt-2 text-sm text-nuit-800">{b.appris} appris, dont {b.ancres} bien ancrés.</p>
        {a > 0 ? (
          <Link href={`/${langue.cle}/revision`} className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-teal-500 px-4 font-bold text-white shadow-[0_4px_0_#0E6B5A] hover:bg-teal-400">
            Réviser {Math.min(a, PLAFOND_REVISION)} mot{a > 1 ? 's' : ''}
          </Link>
        ) : (
          <p className="mt-2 text-sm text-ardoise">{b.appris ? 'Rien à revoir aujourd’hui. Tes mots reviendront juste avant que tu les oublies.' : 'Les mots de tes leçons viendront ici, au bon moment pour les revoir.'}</p>
        )}
        <Link href={`/${langue.cle}/pratiquer`} className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-2xl px-4 font-bold text-nuit-900 ring-2 ring-nuit-900/15 hover:bg-sable/50">
          Cartes, écoute et jeux de mots
        </Link>
      </section>
    </>
  );
}
