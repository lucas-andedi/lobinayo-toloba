import { notFound } from 'next/navigation';

import { languesOuvertes, lireChansons, lireCours } from '@/lib/langues';
import { melodie } from '@/lib/musique/melodies';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { LecteurChanson } from '@/components/langues/LecteurChanson';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().flatMap((c) => lireChansons(c.langue).filter((x) => melodie(x.melodie)).map((x) => ({ langue: c.langue, chanson: x.cle })));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const x = lireChansons(params.langue).find((y) => y.cle === params.chanson);
  if (!c || !x) return {};
  return metadonnees({ titre: `${x.titre} : chanson en ${c.meta.nom.toLowerCase()}`, description: x.note ?? `Une chanson pour apprendre le ${c.meta.nom.toLowerCase()}.`, chemin: `/${c.langue}/chansons/${x.cle}` });
}

export default function PageChanson({ params }) {
  const c = lireCours(params.langue);
  const x = lireChansons(params.langue).find((y) => y.cle === params.chanson);
  const m = x && melodie(x.melodie);
  if (!c || !x || !m) notFound();
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="chansons" titre={x.titre} intro={x.genre === 'traditionnelle' ? 'Un chant traditionnel congolais.' : 'Une chanson pour apprendre.'} etapes={[{ href: `/${c.langue}/chansons`, libelle: 'Chansons' }]} />
      <div className="mx-auto mt-6 w-full max-w-6xl px-4 sm:px-6">
        <LecteurChanson langue={params.langue} cle={x.cle} chanson={{ titre: x.titre, vers: x.vers, note: x.note ?? null }} melodie={{ musique: m.musique, tempo: m.tempo, titre: m.titre, origine: m.origine, droits: m.droits }} couleur={c.meta.couleur} />
      </div>
    </main>
  );
}
