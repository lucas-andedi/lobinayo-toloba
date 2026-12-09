import Link from 'next/link';
import { notFound } from 'next/navigation';

import { languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Grammaire du ${c.meta.nom.toLowerCase()} expliquée en français`, description: `Les règles du ${c.meta.nom.toLowerCase()}, une par une, avec des tableaux et des exemples : ${c.grammaire.map((f) => f.titre.toLowerCase()).slice(0, 5).join(', ')}…`, chemin: `/${c.langue}/grammaire` });
}

export default function PageGrammaire({ params }) {
  const c = lireCours(params.langue);
  if (!c) notFound();
  // L'unite ou chaque fiche apparait, pour la situer dans le chemin.
  const unite = (id) => c.unites.findIndex((u) => (u.grammaire ?? []).includes(id) || u.lecons.some((l) => l.fiche === id));
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="grammaire" titre={`La grammaire du ${c.meta.nom.toLowerCase()}`} intro="Chaque règle expliquée simplement, avec des tableaux et des exemples. À lire avant, pendant ou après les leçons." />
      <ol className="mx-auto mt-8 grid w-full max-w-6xl gap-3 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {c.grammaire.map((f, i) => {
          const u = unite(f.id);
          return (
            <li key={f.id}>
              <Link href={`/${c.langue}/grammaire/${f.id}`} className="flex h-full flex-col rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 transition hover:-translate-y-0.5 hover:shadow-card motion-reduce:transition-none">
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: c.meta.couleur }}>Règle {i + 1}{u >= 0 ? ` · unité ${u + 1}` : ''}</span>
                <span className="mt-1 font-display text-xl font-bold text-nuit-900">{f.titre}</span>
                <span className="mt-2 text-nuit-700">{f.resume}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
