import { notFound } from 'next/navigation';

import { audiosPour, languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Revision } from '@/components/langues/Revision';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Réviser mes mots de ${c.meta.nom.toLowerCase()}`, description: 'La révision espacée des mots appris.', chemin: `/${c.langue}/revision`, robots: { index: false, follow: true } });
}

export default function PageRevision({ params }) {
  const c = lireCours(params.langue);
  if (!c) notFound();
  const lexique = c.lexique.map(({ id, mot, fr, autresFr, nature }) => ({ id, mot, fr, autresFr, nature }));
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="pratiquer" titre="Réviser tes mots" intro="Chaque mot revient juste avant que tu l’oublies." />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Revision langue={{ cle: c.meta.cle, nom: c.meta.nom, couleur: c.meta.couleur }} lexique={lexique} audios={audiosPour(c.langue, c.lexique.map((m) => m.mot))} />
      </div>
    </main>
  );
}
