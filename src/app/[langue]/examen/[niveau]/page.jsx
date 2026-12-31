import { notFound } from 'next/navigation';

import { languesOuvertes, lireCours } from '@/lib/langues';
import { NIVEAUX } from '@/lib/langues/pratique';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { ExamenNiveau } from '@/components/langues/ExamenNiveau';

// L'examen final d'un niveau (components/langues/ExamenNiveau.jsx). La page
// est statique : les questions sont tirees par le serveur au clic.
export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().flatMap((c) => NIVEAUX.map((n) => ({ langue: c.langue, niveau: n.code })));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const nv = NIVEAUX.find((n) => n.code === params.niveau);
  if (!c || !nv) return {};
  return metadonnees({
    titre: `Examen final : ${c.meta.nom}, niveau ${nv.nom.toLowerCase()}`,
    description: 'Vingt questions sur le vocabulaire du niveau : seize bonnes réponses donnent une attestation.',
    chemin: `/${c.langue}/examen/${nv.code}`,
    robots: { index: false, follow: true },
  });
}

export default function PageExamen({ params }) {
  const c = lireCours(params.langue);
  const nv = NIVEAUX.find((n) => n.code === params.niveau);
  if (!c || !nv) notFound();
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="chemin" titre="Examen final" intro={`Niveau ${nv.nom.toLowerCase()} : montre ce que tu as appris, et reçois ton attestation.`} />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <ExamenNiveau langue={{ cle: c.meta.cle, nom: c.meta.nom }} niveau={nv.code} />
      </div>
    </main>
  );
}
