import { notFound } from 'next/navigation';

import { languesOuvertes, lireCours, lireHistoire } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().filter((c) => c.aHistoire).map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const h = c && lireHistoire(c.langue);
  if (!h) return {};
  return metadonnees({ titre: `Histoire du ${c.meta.nom.toLowerCase()}`, description: h.chapeau, chemin: `/${c.langue}/histoire` });
}

export default function PageHistoire({ params }) {
  const c = lireCours(params.langue);
  const h = c && lireHistoire(c.langue);
  if (!h) notFound();
  return (
    <main className="pb-12">
      <EnteteLangue cours={c} actif="histoire" titre={`L’histoire du ${c.meta.nom.toLowerCase()}`} intro={h.chapeau} />
      <div className="mx-auto mt-8 grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="max-w-3xl">
          {h.sections.map((s) => (
            <section key={s.titre} className="mb-8">
              <h2 className="font-display text-2xl font-bold text-nuit-900">{s.titre}</h2>
              {s.paragraphes.map((p) => (
                <p key={p.slice(0, 40)} className="mt-3 text-lg leading-relaxed text-nuit-800">{p}</p>
              ))}
            </section>
          ))}
        </article>
        {h.reperes?.length > 0 && (
          <aside className="h-fit rounded-3xl bg-or-50 p-5 ring-1 ring-nuit-900/5 lg:sticky lg:top-6">
            <h2 className="font-display text-xl font-bold text-nuit-900">Quelques dates</h2>
            <ol className="mt-4 space-y-4">
              {h.reperes.map((r) => (
                <li key={r.date + r.texte.slice(0, 20)}>
                  <p className="inline-block rounded-full bg-paper px-3 py-0.5 text-sm font-bold text-nuit-900 shadow-soft">{r.date}</p>
                  <p className="mt-1 leading-snug text-nuit-800">{r.texte}</p>
                </li>
              ))}
            </ol>
          </aside>
        )}
      </div>
      {h.sources?.length > 0 && (
        <section className="mx-auto mt-4 w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
            <h2 className="font-display text-lg font-bold text-nuit-900">Pour aller plus loin</h2>
            <ul className="mt-2 space-y-1 text-sm text-ardoise">
              {h.sources.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
