import { notFound } from 'next/navigation';

import { languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Discussion } from '@/components/langues/communaute/Discussion';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Discuter · ${c.meta.nom}`, description: 'Discuter avec un partenaire automatique, avec corrections.', chemin: `/${c.langue}/discuter`, robots: { index: false, follow: true } });
}

export default function Page({ params }) {
  const c = lireCours(params.langue);
  if (!c) notFound();
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="pratiquer" titre="Discuter" intro="Une conversation dans une situation de la vie, avec la traduction et les corrections." etapes={[{ href: `/${c.meta.cle}/pratiquer`, libelle: 'Pratiquer' }]} />
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Discussion langue={c.meta.cle} nom={c.meta.nom} glossaire={c.lexique.slice(0, 80).map(({ mot, fr }) => ({ mot, fr }))} />
      </div>
    </main>
  );
}
