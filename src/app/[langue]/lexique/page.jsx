import { notFound } from 'next/navigation';

import { audiosPour, languesOuvertes, leconsAPlat, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Lexique } from '@/components/langues/Lexique';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Vocabulaire ${c.meta.nom.toLowerCase()}–français : ${c.lexique.length} mots essentiels`, description: `Les ${c.lexique.length} mots du cours de ${c.meta.nom.toLowerCase()}, avec leur pluriel, un exemple et la leçon où on les apprend.`, chemin: `/${c.langue}/lexique` });
}

export default function PageLexique({ params }) {
  const c = lireCours(params.langue);
  if (!c) notFound();
  const ou = new Map();
  for (const l of leconsAPlat(c)) for (const id of l.nouveaux ?? []) ou.set(id, { id: l.id, titre: l.titre });
  const mots = c.lexique.map((m) => ({ ...m, aVerifier: undefined, lecon: ou.get(m.id) ?? null }));
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="lexique" titre="Les mots du cours" intro={`Les ${c.lexique.length} mots que les leçons t’apprennent, à chercher en français ou en ${c.meta.nom.toLowerCase()}.`} />
      <div className="mx-auto mt-4 w-full max-w-6xl px-4 sm:px-6">
        <Lexique langue={{ cle: c.meta.cle, nom: c.meta.nom }} mots={mots} audios={audiosPour(c.langue, c.lexique.map((m) => m.mot))} />
      </div>
    </main>
  );
}
