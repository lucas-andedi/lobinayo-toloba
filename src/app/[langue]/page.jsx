import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Flag } from 'lucide-react';

import { languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Chemin } from '@/components/langues/Chemin';
import { Scene } from '@/components/scenes/Scene';
import { Paragraphes } from '@/components/langues/Fiche';
import { AccueilZola } from '@/components/mascotte/AccueilZola';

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
        <AccueilZola langue={c.langue} nom={c.meta.nom} />
        <p className="mb-8 flex max-w-3xl items-start gap-3 rounded-2xl bg-or-50 px-4 py-3 text-nuit-800 ring-1 ring-or-200">
          <Flag className="mt-0.5 h-5 w-5 shrink-0 text-or-600" aria-hidden />
          <span>
            Ce cours vient d’ouvrir et des locuteurs le relisent. Si tu parles déjà le {c.meta.nom.toLowerCase()} et qu’une phrase te paraît fausse ou peu naturelle, touche « Signaler une erreur » après l’exercice : ta correction servira à tous les élèves.
          </span>
        </p>
        {c.aLecture && (
          <Link href={`/${c.langue}/lire`} className="group mb-8 flex max-w-3xl items-center gap-4 rounded-3xl bg-paper p-5 shadow-card ring-2 ring-nuit-900/5 transition hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none">
            <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl font-display text-3xl font-bold text-creme" style={{ background: c.meta.couleur }} aria-hidden>Aa</span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-xl font-bold text-nuit-900 sm:text-2xl">Apprendre à lire en {c.meta.nom.toLowerCase()}</span>
              <span className="mt-1 block text-nuit-700">Les lettres, les syllabes, les mots, comme à l’école primaire. Pour un enfant avec un parent, ou pour un adulte.</span>
            </span>
            <ArrowRight className="h-6 w-6 shrink-0 text-nuit-700 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
          </Link>
        )}
        <Chemin langue={{ cle: c.meta.cle, nom: c.meta.nom, couleur: c.meta.couleur }} unites={unites} vignettes={vignettes} />
      </div>
    </main>
  );
}
