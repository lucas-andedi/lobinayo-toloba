import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

import { metadonnees } from '@/lib/seo';
import progres from '@/lib/traducteur-progres.json';

// Les scores du traducteur, version apres version. Le fichier JSON est produit par
// corpus/traduction/publier_progres.py a partir du journal d'entrainement.

export const metadata = { ...metadonnees({
  titre: 'Les progrès du traducteur Toloba',
  description: 'Les scores du traducteur de Toloba en lingala, kiswahili, kikongo ya leta et tshiluba, mesurés sur les mêmes phrases à chaque nouvelle version.',
  chemin: '/traduire/progres',
}), robots: { index: false, follow: false } };

const NOMS = { lingala: 'Lingala', kiswahili: 'Kiswahili', kikongo: 'Kikongo ya leta', tshiluba: 'Tshiluba' };
const fr1 = (n) => n.toFixed(1).replace('.', ',');
const DANS = { lingala: 'le lingala', kiswahili: 'le kiswahili', kikongo: 'le kikongo', tshiluba: 'le tshiluba' };

function dateFr(iso) {
  const [a, m, j] = iso.split('-').map(Number);
  return new Date(a, m - 1, j).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function Barre({ valeur, ton }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-3 flex-1 overflow-hidden rounded-full bg-nuit-900/10" aria-hidden>
        <div className={`h-full rounded-full ${ton}`} style={{ width: `${Math.max(0, Math.min(100, valeur))}%` }} />
      </div>
      <span className="w-10 text-right text-sm font-bold tabular-nums text-nuit-900">{fr1(valeur)}</span>
    </div>
  );
}

function Mesure({ titre, avant, apres }) {
  const ecart = apres != null ? apres - avant : null;
  return (
    <div className="rounded-2xl bg-creme p-4">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-nuit-800">{titre}</p>
        {ecart != null && (
          <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${ecart >= 0 ? 'bg-teal-700/10 text-teal-700' : 'bg-brique-600/10 text-brique-600'}`}>
            {ecart >= 0 ? '+' : ''}{fr1(ecart)}
          </span>
        )}
      </div>
      <div className="mt-3 grid gap-2">
        <div className="grid grid-cols-[5.5rem_1fr] items-center gap-2 text-xs text-ardoise"><span>Version 1</span><Barre valeur={avant} ton="bg-nuit-900/40" /></div>
        {apres != null && <div className="grid grid-cols-[5.5rem_1fr] items-center gap-2 text-xs text-ardoise"><span>Version 2</span><Barre valeur={apres} ton="bg-brique-600" /></div>}
      </div>
    </div>
  );
}

function Courbe({ points }) {
  if (points.length < 2) return null;
  const L = 640, H = 220, m = { g: 40, d: 12, h: 14, b: 30 };
  const maxPas = Math.max(...points.map((p) => p.pas));
  const scores = points.map((p) => p.score);
  const bas = Math.floor(Math.min(...scores) - 2), haut = Math.ceil(Math.max(...scores) + 1);
  const x = (pas) => m.g + (pas / maxPas) * (L - m.g - m.d);
  const y = (s) => m.h + (1 - (s - bas) / (haut - bas)) * (H - m.h - m.b);
  const trace = points.map((p, i) => `${i ? 'L' : 'M'}${x(p.pas).toFixed(1)},${y(p.score).toFixed(1)}`).join(' ');
  const graduations = [bas, Math.round((bas + haut) / 2), haut];
  return (
    <svg viewBox={`0 0 ${L} ${H}`} className="h-auto w-full" role="img" aria-label={`Score global de ${points[0].score} au départ à ${points[points.length - 1].score} au dernier point mesuré`}>
      {graduations.map((g) => (
        <g key={g}>
          <line x1={m.g} x2={L - m.d} y1={y(g)} y2={y(g)} stroke="currentColor" className="text-nuit-900/10" />
          <text x={m.g - 8} y={y(g) + 4} textAnchor="end" className="fill-ardoise text-[11px]">{g}</text>
        </g>
      ))}
      <path d={trace} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" className="text-brique-600" />
      {points.map((p) => <circle key={p.pas} cx={x(p.pas)} cy={y(p.score)} r="4" className="fill-brique-600" />)}
      <text x={m.g} y={H - 8} className="fill-ardoise text-[11px]">Départ</text>
      <text x={L - m.d} y={H - 8} textAnchor="end" className="fill-ardoise text-[11px]">{maxPas.toLocaleString('fr-FR')} pas d’entraînement</text>
    </svg>
  );
}

// Masquee a la demande de Lucas (31/12/2026) : passer MASQUEE a false pour la rouvrir.
const MASQUEE = true;

export default function PageProgres() {
  if (MASQUEE) notFound();
  const [v1, v2] = progres.versions;
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <h1 className="font-display text-3xl font-bold text-nuit-900 sm:text-4xl">Les progrès du traducteur</h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-nuit-700">
        À chaque nouvelle version, le traducteur de Toloba repasse le même examen : les phrases du cours, et {progres.testModerne} phrases de la vie courante par langue qu’il n’a jamais vues pendant son apprentissage. Le score, sur 100, dit à quel point sa traduction ressemble à celle d’un traducteur humain, lettre par lettre et mot par mot.
      </p>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]" aria-labelledby="titre-global">
        <div className="rounded-[1.5rem] bg-nuit-900 p-6 text-creme sm:p-8">
          <h2 id="titre-global" className="text-2xl text-creme">Score global</h2>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-creme/5 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-creme/60">{v1.nom}</p>
              <p className="mt-1 font-display text-4xl">{fr1(v1.score)}</p>
              <p className="mt-2 text-xs leading-snug text-creme/70">{v1.detail}</p>
            </div>
            {v2 && (
              <div className="rounded-2xl bg-or-400/15 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-or-300">{v2.nom}{v2.enCours ? ' · en cours' : ''}</p>
                <p className="mt-1 font-display text-4xl text-or-300">{fr1(v2.score)}</p>
                <p className="mt-2 text-xs leading-snug text-creme/70">{v2.detail}</p>
              </div>
            )}
          </div>
          <p className="mt-5 text-xs text-creme/60">
            Dernière mesure le {dateFr(progres.maj)}.{v2?.enCours ? ' L’entraînement de la version 2 continue : ce score est le meilleur atteint jusqu’ici.' : ''}
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-paper p-6 ring-1 ring-nuit-900/10">
          <h2 className="text-xl">Pendant l’entraînement</h2>
          <p className="mt-1 text-sm text-ardoise">Le score global, mesuré tous les 1 000 pas.</p>
          <div className="mt-4"><Courbe points={progres.courbe} /></div>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="titre-langues">
        <h2 id="titre-langues" className="text-2xl sm:text-3xl">Langue par langue</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {progres.langues.map((l) => {
            const a = v1.scores[l], b = v2?.scores[l];
            return (
              <li key={l} className="rounded-[1.5rem] bg-paper p-5 ring-1 ring-nuit-900/10">
                <h3 className="text-xl">{NOMS[l]}</h3>
                <div className="mt-4 grid gap-3">
                  <Mesure titre={`Vie courante, du français vers ${DANS[l]}`} avant={a.moderne[0]} apres={b?.moderne[0]} />
                  <Mesure titre={`Vie courante, ${DANS[l].replace('le ', 'du ')} vers le français`} avant={a.moderne[1]} apres={b?.moderne[1]} />
                  <Mesure titre={`Phrases du cours, du français vers ${DANS[l]}`} avant={a.cours[0]} apres={b?.cours[0]} />
                  <Mesure titre={`Phrases du cours, ${DANS[l].replace('le ', 'du ')} vers le français`} avant={a.cours[1]} apres={b?.cours[1]} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-12 flex flex-wrap items-center gap-4 rounded-[1.5rem] bg-sable/40 p-6">
        <p className="flex-1 text-nuit-800">Une traduction vous semble fausse ? Proposez la vôtre depuis le traducteur.</p>
        <Link prefetch={false} href="/traduire" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800">
          Ouvrir le traducteur <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </main>
  );
}
