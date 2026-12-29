import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export const ONGLETS = [
  { cle: 'chemin', libelle: 'Le chemin', chemin: '' },
  { cle: 'pratiquer', libelle: 'Pratiquer', chemin: '/pratiquer' },
  { cle: 'lire', libelle: 'Lire et écrire', chemin: '/lire' },
  { cle: 'conversations', libelle: 'Conversations', chemin: '/conversations' },
  { cle: 'chansons', libelle: 'Chansons', chemin: '/chansons' },
  { cle: 'grammaire', libelle: 'Grammaire', chemin: '/grammaire' },
  { cle: 'lexique', libelle: 'Les mots', chemin: '/lexique' },
  { cle: 'dictionnaire', libelle: 'Dictionnaire', chemin: '/dictionnaire' },
  { cle: 'sons', libelle: 'Sons et tons', chemin: '/sons' },
  { cle: 'proverbes', libelle: 'Proverbes', chemin: '/proverbes' },
  { cle: 'histoire', libelle: 'Histoire', chemin: '/histoire' },
  { cle: 'vocabulaire', libelle: 'Mes mots', chemin: '/vocabulaire' },
];

/**
 * Le bandeau d'une langue, a sa couleur, avec les onglets de la langue.
 * etapes : [{ href, libelle }] apres le nom de la langue (fil d'Ariane).
 */
export function EnteteLangue({ cours, actif = 'chemin', titre, intro, etapes = [], enfants }) {
  const l = cours.meta;
  return (
    <div className="text-creme" style={{ background: l.couleur }}>
      <div className="relative overflow-hidden">
        <MotifKuba />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-6 pt-6 sm:px-6 sm:pt-8">
          <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-1 text-sm text-creme/80">
            <Link href="/apprendre" className="hover:text-creme">Accueil</Link>
            <ChevronRight className="h-4 w-4" aria-hidden />
            <Link href={`/${l.cle}`} className="hover:text-creme">{l.nom}</Link>
            {etapes.map((e) => (
              <span key={e.href} className="inline-flex items-center gap-1">
                <ChevronRight className="h-4 w-4" aria-hidden />
                <Link href={e.href} className="hover:text-creme">{e.libelle}</Link>
              </span>
            ))}
          </nav>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-creme sm:text-4xl">{titre ?? l.nom}</h1>
          {intro && <p className="mt-2 max-w-2xl text-base leading-relaxed text-creme/85 sm:text-lg">{intro}</p>}
          {enfants}
        </div>
      </div>
      <nav aria-label={`Rubriques du ${l.nom}`} className="bg-black/15">
        <ul className="mx-auto flex w-full max-w-6xl gap-1 overflow-x-auto px-2 sm:px-4">
          {ONGLETS.filter((o) => (o.cle !== 'proverbes' || cours.proverbes.length > 0) && (o.cle !== 'dictionnaire' || cours.aDictionnaire) && (o.cle !== 'conversations' || cours.aConversations) && (o.cle !== 'chansons' || cours.aChansons) && (o.cle !== 'lire' || cours.aLecture) && (o.cle !== 'histoire' || cours.aHistoire)).map((o) => (
            <li key={o.cle} className="shrink-0">
              <Link
                href={`/${l.cle}${o.chemin}`}
                aria-current={actif === o.cle ? 'page' : undefined}
                className={`inline-flex min-h-[48px] items-center border-b-4 px-3 text-sm font-semibold ${actif === o.cle ? 'border-creme text-creme' : 'border-transparent text-creme/75 hover:text-creme'}`}
              >
                {o.libelle}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

// Un motif de losanges facon velours du Kasai (raphia kuba), tres discret.
function MotifKuba() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute -right-6 top-0 h-full w-[460px] max-w-[75%] opacity-[0.10]" viewBox="0 0 240 160" preserveAspectRatio="xMaxYMid slice">
      <defs>
        <pattern id="kuba" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M20 2 L38 20 L20 38 L2 20 Z" fill="none" stroke="#FFFDF8" strokeWidth="3" />
          <path d="M20 12 L28 20 L20 28 L12 20 Z" fill="#FFFDF8" />
        </pattern>
      </defs>
      <rect width="240" height="160" fill="url(#kuba)" />
    </svg>
  );
}
