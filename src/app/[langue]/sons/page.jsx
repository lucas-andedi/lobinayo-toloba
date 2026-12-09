import { notFound } from 'next/navigation';

import { audiosPour, languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Paragraphes } from '@/components/langues/Fiche';
import { BoutonVoix, FournisseurVoix } from '@/components/langues/Voix';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Prononcer le ${c.meta.nom.toLowerCase()} : les sons et les tons`, description: `Comment se lisent les lettres du ${c.meta.nom.toLowerCase()}, avec des exemples.`, chemin: `/${c.langue}/sons` });
}

export default function PageSons({ params }) {
  const c = lireCours(params.langue);
  if (!c) notFound();
  const p = c.prononciation;
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="sons" titre="Les sons et les tons" intro={`Comment se lit le ${c.meta.nom.toLowerCase()}.`} />
      <FournisseurVoix audios={audiosPour(c.langue, p.sons.map((s) => s.exemple))}>
        <div className="mx-auto mt-8 w-full max-w-3xl space-y-8 px-4 sm:px-6">
          <div className="space-y-3 text-lg leading-relaxed text-nuit-800"><Paragraphes texte={p.intro} /></div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {p.sons.map((s) => (
              <li key={s.graphie + s.exemple} className="flex items-center gap-4 rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-2xl font-bold text-creme" style={{ background: c.meta.couleur }}>{s.graphie}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-nuit-800">se dit comme {s.comme}</span>
                  {s.exemple && <span className="mt-1 block"><strong className="text-nuit-900">{s.exemple}</strong>{s.fr ? <span className="text-ardoise"> · {s.fr}</span> : null}</span>}
                </span>
                {s.exemple && <BoutonVoix texte={s.exemple} lent />}
              </li>
            ))}
          </ul>
          {p.tons && (
            <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 sm:p-7">
              <h2 className="font-display text-2xl font-bold text-nuit-900">Les tons</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-nuit-800"><Paragraphes texte={p.tons} /></div>
            </section>
          )}
        </div>
      </FournisseurVoix>
    </main>
  );
}
