// Toloba. L'ECOLE DES LANGUES sur l'accueil de la voix de synthese : on y joue tout de suite
// (« Devine le mot » dans un telephone), on choisit sa langue par sa salutation, on voit une scene
// de lecon qui parle. Composant serveur : les donnees sont preparees par la page.

import Link from 'next/link';
import { ArrowRight, BookOpen, Flame, Languages, MessagesSquare, Music, RotateCcw } from 'lucide-react';

import { DevineMot } from '@/components/accueil/DevineMot';
import { SceneApprendre } from './ScenesParlantes';

const HALOS = 'radial-gradient(30rem 22rem at 0% 10%, rgba(19,133,113,0.30), transparent 70%), radial-gradient(28rem 20rem at 100% 40%, rgba(224,169,60,0.18), transparent 70%), radial-gradient(26rem 18rem at 30% 100%, rgba(174,69,39,0.22), transparent 70%)';
const nombre = (n) => new Intl.NumberFormat('fr-FR').format(n);

const ATOUTS = [
  [BookOpen, 'Chaque leçon est une scène', 'Au marché, à l’école, dans la cour : on voit qui parle, à qui, et ce qu’on se dit.'],
  [MessagesSquare, 'Des conversations à jouer', 'C’est vous qui répondez, comme dans la vraie vie.'],
  [RotateCcw, 'Revoir au bon moment', 'Un mot revient le lendemain, puis trois jours après, puis une semaine.'],
  [Languages, 'Un traducteur', 'Le cours et le dictionnaire de Toloba d’abord, la machine ensuite.'],
];

function Flottante({ className, icone: Icone, couleur, titre, texte }) {
  return (
    <div aria-hidden className={`absolute z-10 hidden items-center gap-3 rounded-2xl bg-paper px-4 py-3 text-nuit-900 shadow-lift lg:flex ${className}`}>
      <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: `${couleur}22`, color: couleur }}><Icone className="h-5 w-5" /></span>
      <span className="leading-tight"><b className="block font-display text-sm">{titre}</b><span className="text-xs text-ardoise">{texte}</span></span>
    </div>
  );
}

/**
 * langues : [{ cle, nom, couleur, ou, salut }] ; chiffres : { lecons, mots, conversations, chansons } ;
 * jeu : les questions de « Devine le mot » ; ecole : une scene vitrine (ou null).
 */
export function EcoleToloba({ langues, chiffres, jeu, ecole }) {
  return (
    <section className="relative overflow-hidden bg-nuit-900 py-16 text-creme sm:py-20" style={{ backgroundImage: HALOS }} aria-labelledby="titre-apprendre">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-or-300">Toloba, l’école des langues</p>
          <h2 id="titre-apprendre" className="mt-2 text-3xl text-creme sm:text-5xl sm:leading-[1.08]">
            Et si vous appreniez <span className="soulignage text-or-300">ces langues</span> ?
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-creme/85">
            Toloba est d’abord une école, gratuite et qui le restera : des leçons de cinq minutes sur le téléphone, du premier bonjour jusqu’aux discussions du marché et de la famille.
          </p>

          <ul className="mt-7 grid grid-cols-2 gap-3">
            {langues.map((l) => (
              <li key={l.cle}>
                <Link prefetch={false} href={`/${l.cle}`} className="group relative flex h-full flex-col overflow-hidden rounded-2xl p-4 text-creme shadow-card transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200" style={{ background: l.couleur }}>
                  <span aria-hidden className="pointer-events-none absolute -right-5 -top-6 h-20 w-20 rounded-full bg-creme/10 transition-transform duration-500 group-hover:scale-150" />
                  <span className="relative text-[11px] font-bold uppercase tracking-wider text-creme/75">{l.ou}</span>
                  <span className="relative font-display text-xl font-bold">{l.nom}</span>
                  {l.salut ? <span className="relative mt-2 inline-flex w-fit max-w-full truncate rounded-2xl rounded-bl-sm bg-creme px-3 py-1 font-display text-sm font-bold text-nuit-900 transition-transform duration-300 group-hover:-rotate-2">{l.salut}</span> : null}
                  <span className="relative mt-auto inline-flex items-center gap-1 pt-3 text-sm font-bold">Commencer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            {[
              [chiffres.lecons, 'leçons'],
              [chiffres.mots, 'mots'],
              [chiffres.conversations, 'conversations'],
              [chiffres.chansons, 'chansons'],
            ].filter(([n]) => n > 0).map(([n, libelle]) => (
              <div key={libelle}>
                <dt className="sr-only">{libelle}</dt>
                <dd><b className="block font-display text-3xl text-creme">{nombre(n)}</b><span className="text-sm text-creme/70">{libelle}</span></dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link prefetch={false} href="/apprendre" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-or-400 px-7 font-bold text-nuit-900 shadow-glow transition hover:-translate-y-0.5 hover:bg-or-300">
              <BookOpen className="h-5 w-5" aria-hidden /> Commencer à apprendre
            </Link>
            <Link prefetch={false} href="/traduire" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-creme/10 px-6 font-bold text-creme ring-1 ring-creme/20 transition hover:bg-creme/20">
              <Languages className="h-5 w-5" aria-hidden /> Traduire une phrase
            </Link>
          </div>
        </div>

        {jeu.length ? (
          <div className="relative mx-auto w-full max-w-[380px]">
            <Flottante className="-left-36 -top-8 animate-float" icone={Flame} couleur="#C85A37" titre="5 jours de suite" texte="une leçon par jour" />
            <Flottante className="-right-36 top-[40%] animate-float-slow" icone={RotateCcw} couleur="#0F7C6C" titre="Révision du jour" texte="les mots qui s’effacent" />
            <Flottante className="-left-36 -bottom-8 animate-float [animation-delay:-3s]" icone={Music} couleur="#A6711C" titre="Des chansons" texte="pour retenir en chantant" />
            <div className="rounded-[2.75rem] bg-nuit-950 p-2.5 shadow-lift ring-1 ring-creme/10">
              <div className="relative overflow-hidden rounded-[2.25rem] bg-creme text-nuit-900">
                <span aria-hidden className="absolute left-1/2 top-2.5 h-5 w-24 -translate-x-1/2 rounded-full bg-nuit-950" />
                <div className="px-5 pb-2 pt-10">
                  <p className="text-xs font-bold uppercase tracking-wider text-brique-500">Une minute, sans compte</p>
                  <p className="font-display text-2xl font-bold text-nuit-900">Devine le mot</p>
                </div>
                <div className="px-2.5 pb-3">
                  <DevineMot langues={jeu} compact />
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div className="mx-auto mt-14 grid w-full max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        {ecole ? (
          <figure>
            <SceneApprendre scene={ecole} />
            <figcaption className="mt-2 text-sm text-creme/60">Une scène d’une leçon de lingala : chaque personnage parle quand on le touche.</figcaption>
          </figure>
        ) : null}
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {ATOUTS.map(([Icone, titre, texte]) => (
            <li key={titre} className="flex gap-3 rounded-2xl bg-creme/5 p-4 ring-1 ring-creme/10">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-500/20 text-teal-200"><Icone className="h-5 w-5" aria-hidden /></span>
              <span><b className="block font-display text-creme">{titre}</b><span className="text-sm text-creme/75">{texte}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
