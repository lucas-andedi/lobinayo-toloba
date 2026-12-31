'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { BookMarked, ChevronRight, Flame, Grid3x3, Headphones, Layers, Link2, Mic, PenLine, RotateCcw, Search, ListChecks, Shuffle, Target } from 'lucide-react';

import { motsDuJour, serie } from '@/lib/langues/progression';
import { ajouterMot, bilanNiveaux, difficiles, favoris, force, mesMots, MODES, SOURCES } from '@/lib/langues/pratique';
import { ecrire, lire } from '@/lib/langues/progression';
import { Dessin } from '@/components/scenes/Dessin';
import { BoutonVoix, FournisseurVoix } from '../Voix';
import { useProgression } from '../useProgression';
import { Etoile } from './Jeux';
import { DefiSemaine, PortesCommunaute, RappelQuotidien, Tournoi } from '../communaute/Communaute';

const ICONES = { cartes: Layers, ecoute: Headphones, ecriture: PenLine, parler: Mic, meles: Grid3x3, lettres: Shuffle, paires: Link2 };
const TEINTES = { cartes: 'bg-or-100 text-or-700', ecoute: 'bg-teal-50 text-teal-700', ecriture: 'bg-sable text-nuit-800', parler: 'bg-red-50 text-red-600', meles: 'bg-teal-50 text-teal-700', lettres: 'bg-or-100 text-or-700', paires: 'bg-sable text-nuit-800' };

function Carte({ href, icone: I, teinte, titre, detail, compte }) {
  return (
    <Link href={href} className="group flex items-center gap-4 rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5 transition hover:-translate-y-0.5 hover:shadow-card">
      <span className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${teinte}`}><I className="h-7 w-7" aria-hidden /></span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg font-bold text-nuit-900">{titre}</span>
        <span className="block text-sm leading-snug text-ardoise">{detail}</span>
      </span>
      {compte !== undefined && <span className="rounded-full bg-nuit-900 px-3 py-1 text-sm font-bold text-creme">{compte}</span>}
      <ChevronRight className="h-5 w-5 text-ardoise transition group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

/** Les barres de solidite d'un mot (0 a 4). */
export function Barres({ n }) {
  const couleur = ['bg-nuit-900/15', 'bg-red-400', 'bg-or-500', 'bg-or-400', 'bg-teal-500'][n];
  return (
    <span className="inline-flex items-end gap-0.5" aria-label={`Solidité ${n} sur 4`} title={['Pas encore vu', 'Fragile', 'En cours', 'Solide', 'Ancré'][n]}>
      {[1, 2, 3, 4].map((k) => <span key={k} className={`w-1.5 rounded-sm ${k <= n ? couleur : 'bg-nuit-900/15'}`} style={{ height: 6 + k * 4 }} />)}
    </span>
  );
}

export function Pratiquer({ langue, lexique }) {
  const { etat } = useProgression();
  const [source, setSource] = useState('jour');
  if (!etat) return <div className="min-h-[60vh]" />;
  const dus = motsDuJour(etat, langue.cle).length;
  const diff = difficiles(etat, langue.cle).length;
  const fav = favoris(etat, langue.cle).length;
  const appris = mesMots(etat, langue.cle).filter((m) => m.vu).length;
  const s = serie(etat);
  const niveaux = bilanNiveaux(etat, langue.cle, lexique);
  const q = source === 'jour' ? '' : `?mots=${source}`;
  const sources = [...SOURCES, ...niveaux.map((n) => ({ cle: `niveau-${n.n}`, nom: `Niveau ${n.n}` }))];

  return (
    <div className="space-y-10 py-6">
      <section aria-labelledby="t-jour">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="t-jour" className="font-display text-2xl font-bold text-nuit-900">Aujourd’hui</h2>
          <p className="inline-flex items-center gap-2 rounded-full bg-or-100 px-4 py-1.5 font-bold text-nuit-900"><Flame className="h-5 w-5 text-or-600" aria-hidden /> {s.jours} jour{s.jours > 1 ? 's' : ''} de suite</p>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Carte href={`/${langue.cle}/revision`} icone={RotateCcw} teinte="bg-or-100 text-or-700" titre="Révision du jour" detail="Les mots qui allaient s’effacer, au bon moment." compte={dus} />
          <Carte href={`/${langue.cle}/pratiquer/cartes?mots=difficiles`} icone={Target} teinte="bg-red-50 text-red-600" titre="Mes mots difficiles" detail="Ceux que tu rates le plus, rien qu’eux." compte={diff} />
          <Carte href={`/${langue.cle}/revision/seance`} icone={ListChecks} teinte="bg-teal-50 text-teal-700" titre="Séance sur mesure" detail="Des exercices tirés de tes leçons, qui reprennent tes erreurs." />
        </div>
      </section>

      <section aria-label="Ta semaine" className="grid gap-3 md:grid-cols-2">
        <DefiSemaine />
        <RappelQuotidien langue={langue.cle} />
      </section>

      <section aria-label="Parler avec d’autres">
        <PortesCommunaute langue={langue.cle} />
      </section>

      <section aria-labelledby="t-reviser">
        <h2 id="t-reviser" className="font-display text-2xl font-bold text-nuit-900">Tu choisis comment réviser</h2>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="radiogroup" aria-label="Quels mots">
          {sources.map((x) => (
            <button key={x.cle} type="button" role="radio" aria-checked={source === x.cle} onClick={() => setSource(x.cle)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${source === x.cle ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10 hover:bg-sable/50'}`}>
              {x.nom}{x.cle === 'favoris' ? ` (${fav})` : x.cle === 'difficiles' ? ` (${diff})` : ''}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {MODES.filter((m) => m.famille === 'reviser').map((m) => <Carte key={m.cle} href={`/${langue.cle}/pratiquer/${m.cle}${q}`} icone={ICONES[m.cle]} teinte={TEINTES[m.cle]} titre={m.nom} detail={m.detail} />)}
        </div>
        <h3 className="mt-8 font-display text-xl font-bold text-nuit-900">Jeux de mots</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {MODES.filter((m) => m.famille === 'jeu').map((m) => <Carte key={m.cle} href={`/${langue.cle}/pratiquer/${m.cle}${q}`} icone={ICONES[m.cle]} teinte={TEINTES[m.cle]} titre={m.nom} detail={m.detail} />)}
        </div>
      </section>

      <Tournoi langue={langue.cle} />

      <section aria-labelledby="t-stats" className="rounded-[2rem] bg-nuit-900 p-5 text-creme sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="t-stats" className="font-display text-2xl font-bold">Tes progrès, niveau par niveau</h2>
          <Link href={`/${langue.cle}/vocabulaire`} className="inline-flex items-center gap-2 rounded-full bg-creme/10 px-4 py-2 font-bold hover:bg-creme/20"><BookMarked className="h-5 w-5" aria-hidden /> Mes mots ({appris})</Link>
        </div>
        <ul className="mt-5 space-y-3">
          {niveaux.map((n) => (
            <li key={n.n} className={`rounded-2xl p-4 ${n.appris ? 'bg-creme/10' : 'bg-creme/5'}`}>
              <div className="flex items-center gap-3">
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${n.appris ? 'bg-or-400 text-nuit-900' : 'bg-creme/15'}`}>{n.code}</span>
                <span className="font-display text-lg font-bold">{n.nom}</span>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-creme/15"><div className="h-full rounded-full bg-or-400" style={{ width: `${n.progression}%` }} /></div>
              <div className="mt-2 flex flex-wrap justify-between gap-2 text-sm text-creme/75">
                <span>Progression · {n.progression} %</span>
                <span><strong className="text-creme">{n.appris}</strong> / {n.total} mots · <strong className="text-creme">{n.dus}</strong> à pratiquer</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const FILTRES = [
  { cle: 'tous', nom: 'Tous mes mots' },
  { cle: 'favoris', nom: 'Favoris' },
  { cle: 'difficiles', nom: 'Difficiles' },
  { cle: 'faciles', nom: 'Bien ancrés' },
  { cle: 'cours', nom: 'Tout le cours' },
];

/** Mon vocabulaire : chaque mot, sa solidite, l'etoile, et la recherche. */
export function Vocabulaire({ langue, lexique, audios }) {
  const { etat } = useProgression();
  const [filtre, setFiltre] = useState('tous');
  const [q, setQ] = useState('');
  const [max, setMax] = useState(120);
  const lex = useMemo(() => new Map(lexique.map((m) => [m.id, m])), [lexique]);
  if (!etat) return <div className="min-h-[60vh]" />;
  const miens = new Map(mesMots(etat, langue.cle).map((m) => [m.id, m]));
  const diff = new Set(difficiles(etat, langue.cle));
  let liste;
  if (filtre === 'cours') liste = lexique;
  else {
    liste = [...miens.values()].filter((f) => lex.has(f.id) && (filtre === 'tous' || (filtre === 'favoris' && f.f) || (filtre === 'difficiles' && diff.has(f.id)) || (filtre === 'faciles' && f.b >= 4))).map((f) => lex.get(f.id));
  }
  const n = q.trim().toLowerCase();
  if (n) liste = liste.filter((m) => m.mot.toLowerCase().includes(n) || m.fr.toLowerCase().includes(n) || (m.autresFr || []).some((x) => x.toLowerCase().includes(n)));
  const compte = { tous: miens.size, favoris: [...miens.values()].filter((f) => f.f).length, difficiles: diff.size, faciles: [...miens.values()].filter((f) => f.b >= 4).length, cours: lexique.length };

  return (
    <FournisseurVoix audios={audios}>
      <div className="py-6">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {FILTRES.map((f) => (
            <button key={f.cle} type="button" onClick={() => { setFiltre(f.cle); setMax(120); }} aria-pressed={filtre === f.cle}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${filtre === f.cle ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10'}`}>
              {f.nom} ({compte[f.cle]})
            </button>
          ))}
        </div>
        <label className="mt-4 flex items-center gap-3 rounded-2xl bg-paper px-4 ring-1 ring-nuit-900/10 focus-within:ring-2 focus-within:ring-teal-500">
          <Search className="h-5 w-5 text-ardoise" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Chercher un mot, en français ou en langue" className="min-h-[52px] flex-1 bg-transparent focus:outline-none" />
        </label>
        {!liste.length && (
          <p className="mt-8 rounded-3xl bg-paper p-6 text-center text-nuit-700 shadow-soft">
            {filtre === 'favoris' ? 'Touche l’étoile d’un mot pour le garder ici.' : filtre === 'tous' ? 'Tes mots arrivent ici dès ta première leçon. Tu peux aussi en ajouter depuis « Tout le cours ».' : 'Rien ici pour le moment.'}
          </p>
        )}
        <ul className="mt-4 space-y-2">
          {liste.slice(0, max).map((m) => {
            const f = miens.get(m.id);
            return (
              <li key={m.id} className="flex items-center gap-3 rounded-2xl bg-paper p-3 shadow-soft ring-1 ring-nuit-900/5">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sable/50">
                  {m.image ? <Dessin cle={m.image} className="h-11 w-11" titre={m.fr} /> : <span className="font-display text-xl font-bold text-nuit-700">{m.mot.slice(0, 1).toUpperCase()}</span>}
                </span>
                <span className="min-w-0 flex-1">
                  <span lang="x-cible" className="block truncate font-display text-lg font-bold text-nuit-900">{m.mot}</span>
                  <span className="block truncate text-sm text-ardoise">{m.fr}</span>
                </span>
                <BoutonVoix texte={m.mot} lent={false} />
                {f ? <Barres n={force(f)} /> : (
                  <button type="button" onClick={() => ecrire(ajouterMot(lire(), langue.cle, m.id))} className="rounded-full bg-teal-50 px-3 py-1.5 text-sm font-bold text-teal-800 ring-1 ring-teal-600/20 hover:bg-teal-100">+ Ajouter</button>
                )}
                <Etoile langue={langue.cle} id={m.id} />
              </li>
            );
          })}
        </ul>
        {liste.length > max && <button type="button" onClick={() => setMax((x) => x + 200)} className="mx-auto mt-4 block rounded-2xl px-5 py-3 font-bold text-teal-800 ring-2 ring-teal-600/20">Voir plus ({liste.length - max})</button>}
      </div>
    </FournisseurVoix>
  );
}
