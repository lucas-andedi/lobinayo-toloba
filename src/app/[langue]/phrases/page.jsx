import { notFound } from 'next/navigation';

import { languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { EspacePhrases } from '@/components/langues/communaute/Phrases';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({ titre: `Mes phrases · ${c.meta.nom}`, description: 'Des phrases libres corrigées par des locuteurs natifs.', chemin: `/${c.langue}/phrases`, robots: { index: false, follow: true } });
}

export default function Page({ params }) {
  const c = lireCours(params.langue);
  if (!c) notFound();
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="pratiquer" titre="Mes phrases" intro="Écris librement : un locuteur natif te corrige et t’explique." etapes={[{ href: `/${c.meta.cle}/pratiquer`, libelle: 'Pratiquer' }]} />
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <EspacePhrases langue={c.meta.cle} nom={c.meta.nom} lexique={c.lexique.slice(0, 300).map(({ id, mot, fr }) => ({ id, mot, fr }))} />
      </div>
    </main>
  );
}
