import { notFound } from 'next/navigation';

import { languesOuvertes, lireCours } from '@/lib/langues';
import { donneesPratique } from '@/lib/langues/pratique-serveur';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Pratiquer } from '@/components/langues/pratique/Pratiquer';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Pratiquer le ${c.meta.nom.toLowerCase()} : cartes, écoute, jeux de mots`, description: `Cartes illustrées, écoute, écriture, prononciation et jeux de mots pour retenir le vocabulaire du ${c.meta.nom.toLowerCase()}.`, chemin: `/${c.langue}/pratiquer` });
}

export default function PagePratiquer({ params }) {
  const d = donneesPratique(params.langue);
  if (!d) notFound();
  return (
    <main className="pb-10">
      <EnteteLangue cours={d.cours} actif="pratiquer" titre="Pratiquer" intro="Cartes, écoute, écriture, prononciation et jeux : chaque partie fait avancer tes mots." />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Pratiquer langue={d.langue} lexique={d.lexique} />
      </div>
    </main>
  );
}
