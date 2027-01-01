import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Music } from 'lucide-react';

import { languesOuvertes, lireChansons, lireCours } from '@/lib/langues';
import { melodie } from '@/lib/musique/melodies';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().filter((c) => c.aChansons).map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Apprendre le ${c.meta.nom.toLowerCase()} en chantant`, description: `Des chansons pour retenir les mots du ${c.meta.nom.toLowerCase()} : compter, saluer, la famille, le corps…, et des chants traditionnels.`, chemin: `/${c.langue}/chansons` });
}

export default function PageChansons({ params }) {
  const c = lireCours(params.langue);
  const ch = lireChansons(params.langue);
  if (!c || !ch.length) notFound();
  const groupes = [['traditionnelle', 'Chants traditionnels'], ['apprendre', 'Chansons pour apprendre'], ['celebre', 'Chansons célèbres, traduites']];
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="chansons" titre="Apprendre en chantant" intro="Écoute l’air, suis les syllabes qui s’allument et chante avec. Une chanson se retient bien mieux qu’une liste de mots." />
      <div className="mx-auto mt-8 w-full max-w-6xl space-y-10 px-4 sm:px-6">
        {groupes.map(([g, nom]) => {
          const liste = ch.filter((x) => x.genre === g);
          if (!liste.length) return null;
          return (
            <section key={g} aria-labelledby={`g-${g}`}>
              <h2 id={`g-${g}`} className="font-display text-2xl font-bold text-nuit-900">{nom}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {liste.map((x) => (
                  <li key={x.cle}>
                    <Link href={`/${c.langue}/chansons/${x.cle}`} className="flex h-full items-start gap-3 rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 transition hover:-translate-y-0.5 hover:shadow-card motion-reduce:transition-none">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-creme" style={{ background: c.meta.couleur }}><Music className="h-6 w-6" aria-hidden /></span>
                      <span>
                        <span className="block font-display text-lg font-bold text-nuit-900">{x.titre}</span>
                        <span className="mt-0.5 block text-sm text-ardoise">{x.vers[0]?.paroles.replace(/·|_/g, '')}…</span>
                        <span className="mt-1 block text-xs text-ardoise">Air : {melodie(x.melodie)?.titre}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
