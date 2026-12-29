import { notFound } from 'next/navigation';

import { languesOuvertes, lireCours } from '@/lib/langues';
import { donneesPratique } from '@/lib/langues/pratique-serveur';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Vocabulaire } from '@/components/langues/pratique/Pratiquer';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Mes mots de ${c.meta.nom.toLowerCase()}`, description: 'Ton vocabulaire, mot par mot, avec sa solidité.', chemin: `/${c.langue}/vocabulaire`, robots: { index: false, follow: true } });
}

export default function PageVocabulaire({ params }) {
  const d = donneesPratique(params.langue);
  if (!d) notFound();
  return (
    <main className="pb-10">
      <EnteteLangue cours={d.cours} actif="vocabulaire" titre="Mes mots" intro="Concentre-toi sur les mots difficiles. L’étoile garde un mot dans tes favoris." etapes={[{ href: `/${d.langue.cle}/pratiquer`, libelle: 'Pratiquer' }]} />
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Vocabulaire langue={d.langue} lexique={d.lexique} audios={d.audios} />
      </div>
    </main>
  );
}
