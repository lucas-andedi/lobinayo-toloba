import { notFound } from 'next/navigation';

import { languesOuvertes, lireCours, lireLecture } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { fontLecture } from '@/lib/fonts-lecture';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { CheminLecture } from '@/components/langues/CheminLecture';

export const dynamicParams = false;

export function generateStaticParams() {
  return languesOuvertes().filter((c) => c.aLecture).map((c) => ({ langue: c.langue }));
}

export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c?.aLecture) return {};
  return metadonnees({
    titre: `Apprendre à lire en ${c.meta.nom.toLowerCase()}`,
    description: `Lire et écrire en ${c.meta.nom.toLowerCase()} : les lettres et leurs sons, les syllabes, les mots, puis de petites phrases, dans l’ordre de l’école primaire. Pour un enfant, avec un parent, ou pour un adulte qui apprend.`,
    chemin: `/${c.langue}/lire`,
  });
}

export default function PageLire({ params }) {
  const c = lireCours(params.langue);
  const l = lireLecture(params.langue);
  if (!c || !l) notFound();
  const etapes = l.etapes.map((e) => ({ id: e.id, niveau: e.niveau, titre: e.titre, lettres: e.niveau === 'lettres' || e.niveau === 'syllabes' ? (e.lettres ?? []).map((x) => x.graphie) : [] }));
  return (
    <main className={`pb-12 ${fontLecture.variable}`}>
      <EnteteLangue
        cours={c}
        actif="lire"
        titre={`Lire et écrire en ${c.meta.nom.toLowerCase()}`}
        intro={`${l.titre}. Les lettres et leurs sons, puis les syllabes, les mots, les phrases et de petits textes, dans l’ordre de l’école primaire.`}
        etapes={[{ href: `/${c.langue}/lire`, libelle: 'Lire et écrire' }]}
      />
      <div className="mx-auto mt-8 grid w-full max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <CheminLecture langue={{ cle: c.meta.cle, nom: c.meta.nom, couleur: c.meta.couleur }} etapes={etapes} />
        <aside className="space-y-4 lg:sticky lg:top-24">
          <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5" aria-labelledby="t-parents">
            <h2 id="t-parents" className="font-display text-lg font-bold text-nuit-900">Avec un enfant</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-nuit-800">
              <li>Asseyez-vous à côté de lui. Une étape dure cinq à dix minutes : une par jour suffit.</li>
              <li>Faites-lui dire chaque son à voix haute, puis chaque syllabe. Quand le haut-parleur est là, écoutez ensemble.</li>
              <li>Laissez-le toucher lui-même. Une erreur ne coûte rien : l’exercice revient à la fin.</li>
              <li>Le lendemain, refaites l’étape d’avant avant d’en commencer une nouvelle.</li>
            </ul>
          </section>
          <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5" aria-labelledby="t-adultes">
            <h2 id="t-adultes" className="font-display text-lg font-bold text-nuit-900">Pour un adulte</h2>
            <p className="mt-2 text-nuit-800">Personne ne vous juge ici. Suivez le même chemin, à votre rythme : en {c.meta.nom.toLowerCase()}, chaque lettre se lit toujours de la même façon, et l’on peut lire tout le reste dès qu’on connaît les syllabes.</p>
          </section>
          <p className="rounded-2xl bg-or-50 px-4 py-3 text-sm text-nuit-800 ring-1 ring-or-200">L’ordre des lettres suit {l.source}.</p>
        </aside>
      </div>
    </main>
  );
}
