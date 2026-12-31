import { notFound } from 'next/navigation';

import { audiosPour, languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { RevisionIA } from '@/components/langues/RevisionIA';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Une séance de ${c.meta.nom.toLowerCase()} faite pour toi`, description: 'Des exercices tirés de tes leçons, qui reviennent sur tes erreurs.', chemin: `/${c.langue}/revision/seance`, robots: { index: false, follow: true } });
}

export default function PageSeance({ params }) {
  const c = lireCours(params.langue);
  if (!c) notFound();
  const lexique = c.lexique.map(({ id, mot, fr, autresFr, nature }) => ({ id, mot, fr, autresFr, nature }));
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="pratiquer" titre="Séance sur mesure" intro="Tes leçons, tes erreurs, une séance pour les reprendre." />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <RevisionIA langue={{ cle: c.meta.cle, nom: c.meta.nom, couleur: c.meta.couleur }} lexique={lexique} audios={audiosPour(c.langue, c.lexique.flatMap((m) => [m.mot, m.exemple?.texte].filter(Boolean)))} />
      </div>
    </main>
  );
}
