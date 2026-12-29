import { notFound } from 'next/navigation';

import { languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Tournoi } from '@/components/langues/communaute/Communaute';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Tournoi de la semaine · ${c.meta.nom}`, description: 'Le classement de la semaine entre apprenants.', chemin: `/${c.langue}/tournoi`, robots: { index: false, follow: true } });
}

export default function Page({ params }) {
  const c = lireCours(params.langue);
  if (!c) notFound();
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="pratiquer" titre="Tournoi de la semaine" intro="Les points de la semaine, entre ceux qui ont choisi d’y participer. Tout repart à zéro chaque lundi." etapes={[{ href: `/${c.meta.cle}/pratiquer`, libelle: 'Pratiquer' }]} />
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <div className="py-6"><Tournoi langue={c.meta.cle} complet /></div>
      </div>
    </main>
  );
}
