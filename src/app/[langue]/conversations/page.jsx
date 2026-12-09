import Link from 'next/link';
import { notFound } from 'next/navigation';

import { languesOuvertes, lireConversations, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Scene } from '@/components/scenes/Scene';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().filter((c) => c.aConversations).map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Converser en ${c.meta.nom.toLowerCase()} : des situations à jouer`, description: `Joue un rôle dans de vraies conversations en ${c.meta.nom.toLowerCase()} : saluer une voisine, acheter au marché, prendre un taxi, aller chez le docteur…`, chemin: `/${c.langue}/conversations` });
}

export default function PageConversations({ params }) {
  const c = lireCours(params.langue);
  const conv = lireConversations(params.langue);
  if (!c || !conv.length) notFound();
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="conversations" titre="Les conversations" intro="Tu joues un rôle. L’autre te parle, tu choisis ta réponse : la conversation avance si tu dis ce qu’il faut." />
      <ul className="mx-auto mt-8 grid w-full max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {conv.map((x) => {
          const u = c.unites.find((y) => y.id === x.unite);
          return (
            <li key={x.id}>
              <Link href={`/${c.langue}/conversations/${x.id}`} className="flex h-full flex-col overflow-hidden rounded-3xl bg-paper shadow-soft ring-1 ring-nuit-900/5 transition hover:-translate-y-0.5 hover:shadow-card motion-reduce:transition-none">
                {x.scene && <Scene scene={x.scene} className="block h-auto w-full" />}
                <span className="flex flex-1 flex-col p-4">
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: c.meta.couleur }}>{u ? u.titre : ''}</span>
                  <span className="mt-1 font-display text-xl font-bold text-nuit-900">{x.titre}</span>
                  <span className="mt-1 text-nuit-700">{x.objectif}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
