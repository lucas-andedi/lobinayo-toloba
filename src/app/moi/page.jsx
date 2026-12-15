import { languesOuvertes, leconsAPlat, lireLecture } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { MonParcours } from '@/components/langues/MonParcours';

export const metadata = metadonnees({
  titre: 'Mon parcours',
  description: 'Ta progression dans les langues du Congo : leçons, mots appris, série de jours, révisions.',
  chemin: '/moi',
  robots: { index: false, follow: true },
});

/**
 * « MON PARCOURS ». La page est statique : elle ne connait que les cours. Le
 * composant client y ajoute la progression de l'appareil (et du compte, une
 * fois synchronisee). On ne transmet de chaque cours que la liste ordonnee de
 * ses lecons, pas le cours entier.
 */
export default function PageMoi() {
  const langues = languesOuvertes().map((c) => ({
    cle: c.meta.cle,
    nom: c.meta.nom,
    couleur: c.meta.couleur,
    autonyme: c.autonyme,
    lecons: leconsAPlat(c).map((l) => ({ id: l.id, titre: l.titre, unite: l.unite, uniteTitre: c.unites[l.iu]?.titre ?? '' })),
    lire: (lireLecture(c.langue)?.etapes ?? []).map((e) => ({ id: e.id, titre: e.titre })),
  }));
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6">
      <MonParcours langues={langues} />
    </main>
  );
}
