import { notFound } from 'next/navigation';

import { audiosPour, languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { BoutonVoix, FournisseurVoix } from '@/components/langues/Voix';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().filter((c) => c.proverbes.length > 0).map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Proverbes en ${c.meta.nom.toLowerCase()}, traduits et expliqués`, description: `${c.proverbes.length} proverbes en ${c.meta.nom.toLowerCase()}, mot à mot et ce qu’ils veulent dire.`, chemin: `/${c.langue}/proverbes` });
}

export default function PageProverbes({ params }) {
  const c = lireCours(params.langue);
  if (!c || !c.proverbes.length) notFound();
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="proverbes" titre="Les proverbes" intro="La sagesse des anciens, mot à mot, puis ce qu’elle veut dire." />
      <FournisseurVoix audios={audiosPour(c.langue, c.proverbes.map((p) => p.texte))}>
        <ul className="mx-auto mt-8 grid w-full max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-2">
          {c.proverbes.map((p) => (
            <li key={p.texte} className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
              <div className="flex items-start gap-3">
                <BoutonVoix texte={p.texte} lent={false} />
                <p className="font-display text-xl font-bold leading-snug text-nuit-900">« {p.texte} »</p>
              </div>
              <p className="mt-3 italic text-nuit-700">Mot à mot : {p.fr}</p>
              <p className="mt-2 leading-relaxed text-nuit-800">{p.sens}</p>
            </li>
          ))}
        </ul>
      </FournisseurVoix>
    </main>
  );
}
