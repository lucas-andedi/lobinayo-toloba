import Link from 'next/link';
import { ArrowRight, BookOpen, Heart, MessagesSquare, RotateCcw, Timer, WifiOff } from 'lucide-react';

import { LANGUES, lireCours } from '@/lib/langues';
import { Avancee } from '@/components/langues/Avancee';

export default function Accueil() {
  const langues = LANGUES.map((l) => ({ ...l, cours: lireCours(l.cle) }));
  const proverbe = langues.find((l) => l.cours?.proverbes?.length);
  return (
    <main>
      <section className="relative overflow-hidden bg-nuit-900 text-creme">
        <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-16">
          <p className="inline-flex rounded-full bg-creme/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-or-300 ring-1 ring-creme/15">Les quatre langues nationales</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight text-creme sm:text-5xl md:text-6xl">
            Parle comme on parle <span className="text-or-300">chez nous</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-creme/85">
            Le lingala de Kinshasa, le kiswahili de l’Est, le kikongo ya leta du Kongo-Central et du Kwilu, le tshiluba du Kasaï. Cinq minutes par jour, la grammaire expliquée en français, des scènes de marché, de taxi et de famille.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {langues.map((l) => {
              const total = l.cours ? l.cours.unites.reduce((s, u) => s + u.lecons.length, 0) : 0;
              const contenu = (
                <>
                  <span className="text-xs font-bold uppercase tracking-wider text-creme/75">{l.ou}</span>
                  <span className="mt-1 block font-display text-3xl font-bold">{l.nom}</span>
                  <span className="mt-2 block min-h-[3rem] leading-snug text-creme/90">{l.cours?.accroche ?? 'Le cours arrive bientôt.'}</span>
                  <span className="mt-4 block">{l.cours ? <Avancee langue={l.cle} total={total} /> : <span className="text-sm font-semibold text-creme/80">Bientôt</span>}</span>
                  {l.cours && <span className="mt-4 inline-flex items-center gap-2 font-bold">Commencer <ArrowRight className="h-4 w-4" aria-hidden /></span>}
                </>
              );
              return (
                <li key={l.cle}>
                  {l.cours ? (
                    <Link href={`/${l.cle}`} className="flex h-full flex-col rounded-3xl p-5 shadow-card transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none" style={{ background: l.couleur }}>{contenu}</Link>
                  ) : (
                    <div className="flex h-full flex-col rounded-3xl p-5 opacity-70" style={{ background: l.couleur }}>{contenu}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6" aria-labelledby="pourquoi">
        <h2 id="pourquoi" className="font-display text-3xl font-bold text-nuit-900">Une langue, ça s’apprend en la parlant</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            [Timer, 'Cinq minutes par jour', 'Une leçon tient dans un trajet de taxi-bus. Ce qui compte, c’est de revenir demain.'],
            [BookOpen, 'La règle, expliquée', 'Pourquoi « na- » veut dire « je », comment marchent les pluriels : chaque règle a sa fiche, en français, avec des exemples.'],
            [MessagesSquare, 'La vraie vie', 'Saluer une maman au marché, marchander, prendre un taxi, demander son chemin. Des phrases qu’on entend vraiment.'],
            [RotateCcw, 'Revoir au bon moment', 'Un mot revient le lendemain, puis trois jours après, puis une semaine : juste avant que tu l’oublies.'],
            [Heart, 'Se tromper ne coûte rien', 'Pas de vies à perdre. Une erreur revient à la fin de la leçon, avec l’explication, et c’est tout.'],
            [WifiOff, 'Léger', 'Pas de vidéo, pas de publicité : des pages qui s’ouvrent même avec peu de réseau.'],
          ].map(([Icone, titre, texte]) => (
            <li key={titre} className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
              <Icone className="h-7 w-7 text-teal-700" aria-hidden />
              <h3 className="mt-3 font-display text-xl font-bold text-nuit-900">{titre}</h3>
              <p className="mt-1 leading-relaxed text-nuit-700">{texte}</p>
            </li>
          ))}
        </ul>
      </section>

      {proverbe && (
        <section className="mx-auto w-full max-w-6xl px-4 sm:px-6" aria-label="Un proverbe">
          <figure className="rounded-3xl p-6 text-creme sm:p-10" style={{ background: proverbe.couleur }}>
            <blockquote className="font-display text-2xl font-bold leading-snug sm:text-3xl">« {proverbe.cours.proverbes[0].texte} »</blockquote>
            <figcaption className="mt-4 text-creme/90">
              <span className="block italic">{proverbe.cours.proverbes[0].fr}</span>
              <span className="mt-2 block">{proverbe.cours.proverbes[0].sens}</span>
              <Link href={`/${proverbe.cle}/proverbes`} className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-bold text-creme underline-offset-4 hover:underline">
                D’autres proverbes en {proverbe.nom.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </figcaption>
          </figure>
        </section>
      )}
    </main>
  );
}
