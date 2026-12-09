import Link from 'next/link';
import { notFound } from 'next/navigation';

import { audiosPour, languesOuvertes, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { FicheGrammaire } from '@/components/langues/Fiche';
import { BoutonVoix, FournisseurVoix } from '@/components/langues/Voix';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().flatMap((c) => c.grammaire.map((f) => ({ langue: c.langue, fiche: f.id })));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const f = c?.grammaire.find((x) => x.id === params.fiche);
  if (!f) return {};
  return metadonnees({ titre: `${c.meta.nom} : ${f.titre}`, description: f.resume, chemin: `/${c.langue}/grammaire/${f.id}` });
}

export default function PageFiche({ params }) {
  const c = lireCours(params.langue);
  const k = c ? c.grammaire.findIndex((x) => x.id === params.fiche) : -1;
  if (k < 0) notFound();
  const f = c.grammaire[k];
  const exemples = f.blocs.flatMap((b) => (b.type === 'exemples' ? b.exemples.map((x) => x.texte) : []));
  const lecon = c.unites.flatMap((u) => u.lecons).find((l) => l.fiche === f.id);
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="grammaire" titre={f.titre} intro={f.resume} etapes={[{ href: `/${c.langue}/grammaire`, libelle: 'Grammaire' }]} />
      <FournisseurVoix audios={audiosPour(c.langue, exemples)}>
        <article className="mx-auto mt-8 w-full max-w-3xl px-4 sm:px-6">
          <FicheGrammaire fiche={f} Voix={BoutonVoix} couleur={c.meta.couleur} />
          {lecon && (
            <Link href={`/${c.langue}/lecon/${lecon.id}`} className="mt-8 flex min-h-[52px] items-center justify-center rounded-2xl bg-teal-500 px-4 font-display text-lg font-bold text-white shadow-[0_4px_0_#0E6B5A] hover:bg-teal-400">
              S’exercer sur cette règle
            </Link>
          )}
          <nav className="mt-8 flex justify-between gap-3 text-sm font-semibold" aria-label="Règles voisines">
            {c.grammaire[k - 1] ? <Link href={`/${c.langue}/grammaire/${c.grammaire[k - 1].id}`} className="text-teal-700">← {c.grammaire[k - 1].titre}</Link> : <span />}
            {c.grammaire[k + 1] ? <Link href={`/${c.langue}/grammaire/${c.grammaire[k + 1].id}`} className="text-right text-teal-700">{c.grammaire[k + 1].titre} →</Link> : <span />}
          </nav>
        </article>
      </FournisseurVoix>
    </main>
  );
}
