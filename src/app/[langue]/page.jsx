import { notFound } from 'next/navigation';
import { Flag } from 'lucide-react';

import { languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Chemin } from '@/components/langues/Chemin';
import { Scene } from '@/components/scenes/Scene';
import { Paragraphes } from '@/components/langues/Fiche';

export const dynamicParams = false;

export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}

export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({
    titre: `Apprendre le ${c.meta.nom.toLowerCase()} : le cours gratuit`,
    description: `${c.accroche} Dix unités de leçons courtes : saluer, se présenter, la famille, le marché, la ville… avec la grammaire expliquée en français.`,
    chemin: `/${c.langue}`,
  });
}

export default function PageLangue({ params }) {
  const c = lireCours(params.langue);
  if (!c) notFound();
  const unites = c.unites.map((u) => ({ id: u.id, titre: u.titre, objectif: u.objectif, lecons: u.lecons.map((l) => ({ id: l.id, titre: l.titre, type: l.type })) }));
  // Les vignettes des unites sont dessinees ici, sur le serveur : le chemin
  // (composant client) les recoit toutes faites, sans embarquer la boite a dessins.
  const vignettes = Object.fromEntries(
    c.unites.filter((u) => u.lecons[0]?.scene).map((u) => [u.id, <Scene key={u.id} scene={u.lecons[0].scene} className="block h-auto w-full" />]),
  );
  return (
    <main className="pb-10">
      <EnteteLangue
        cours={c}
        titre={`${c.meta.nom} · ${c.autonyme}`}
        intro={c.accroche}
        enfants={
          <details className="group mt-4 max-w-2xl rounded-2xl bg-black/15 ring-1 ring-creme/20">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center px-4 text-sm font-bold [&::-webkit-details-marker]:hidden">
              Pourquoi apprendre le {c.meta.nom.toLowerCase()} ?
            </summary>
            <div className="space-y-3 px-4 pb-4 leading-relaxed text-creme/90"><Paragraphes texte={c.presentation} /></div>
          </details>
        }
      />
      <div className="mx-auto mt-8 w-full max-w-6xl px-4 sm:px-6">
        <p className="mb-8 flex max-w-3xl items-start gap-3 rounded-2xl bg-or-50 px-4 py-3 text-nuit-800 ring-1 ring-or-200">
          <Flag className="mt-0.5 h-5 w-5 shrink-0 text-or-600" aria-hidden />
          <span>
            Ce cours vient d’ouvrir et des locuteurs le relisent. Si tu parles déjà le {c.meta.nom.toLowerCase()} et qu’une phrase te paraît fausse ou peu naturelle, touche « Signaler une erreur » après l’exercice : ta correction servira à tous les élèves.
          </span>
        </p>
        <Chemin langue={{ cle: c.meta.cle, nom: c.meta.nom, couleur: c.meta.couleur }} unites={unites} vignettes={vignettes} />
      </div>
    </main>
  );
}
