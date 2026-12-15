import { notFound } from 'next/navigation';

import { audiosPour, languesOuvertes, lireCours, lireLecture } from '@/lib/langues';
import { connuesJusqua, inventaire, reserveImages, textesEtape } from '@/lib/langues/lecture';
import { metadonnees } from '@/lib/seo';
import { fontLecture } from '@/lib/fonts-lecture';
import { JoueurLecture } from '@/components/langues/JoueurLecture';

export const dynamicParams = false;

export function generateStaticParams() {
  return languesOuvertes().flatMap((c) => (lireLecture(c.langue)?.etapes ?? []).map((e) => ({ langue: c.langue, etape: e.id })));
}

export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const e = lireLecture(params.langue)?.etapes.find((x) => x.id === params.etape);
  if (!c || !e) return {};
  return metadonnees({
    titre: `Lire en ${c.meta.nom.toLowerCase()} : ${e.titre}`,
    description: `Une étape du parcours « Lire et écrire » en ${c.meta.nom.toLowerCase()} : ${e.titre}.`,
    chemin: `/${c.langue}/lire/${e.id}`,
    robots: { index: false, follow: true },
  });
}

export default function PageEtapeLecture({ params }) {
  const c = lireCours(params.langue);
  const l = lireLecture(params.langue);
  if (!c || !l) notFound();
  const k = l.etapes.findIndex((x) => x.id === params.etape);
  if (k < 0) notFound();
  const etape = l.etapes[k];
  const reserve = reserveImages(l);
  const suivante = l.etapes[k + 1] ? `/${c.langue}/lire/${l.etapes[k + 1].id}` : null;
  return (
    <div className={fontLecture.variable}>
      <JoueurLecture
        langue={{ cle: c.meta.cle, nom: c.meta.nom, couleur: c.meta.couleur }}
        etape={etape}
        inv={inventaire(l)}
        connues={[...connuesJusqua(l, k)]}
        reserve={reserve}
        audios={audiosPour(c.langue, [...textesEtape(etape), ...reserve.map((m) => m.mot)])}
        suivante={suivante}
        retour={`/${c.langue}/lire`}
      />
    </div>
  );
}
