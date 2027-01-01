import { languesOuvertes, lettreDe, lireDictionnaire } from '@/lib/langues';
import { SITE_URL } from '@/lib/seo';

// Les pages a faire connaitre : l'accueil, et pour chaque langue son chemin,
// ses guides d'unite, sa grammaire, ses mots, ses sons, ses proverbes et son parcours de lecture.
// Les lecons et la revision n'y sont pas : elles se jouent, elles ne se lisent pas.
export default function sitemap() {
  const page = (chemin, priorite = 0.6) => ({ url: `${SITE_URL}${chemin}`, changeFrequency: 'weekly', priority: priorite });
  return [
    page('/', 1),
    page('/traduire', 0.8),
    page('/voix', 0.7),
    page('/apprendre', 0.9),
    page('/voix-de-synthese/studio', 0.6),
    page('/voix-de-synthese/api', 0.6),
    page('/a-propos', 0.8),
    page('/contact', 0.6),
    ...languesOuvertes().flatMap((c) => [
      page(`/${c.langue}`, 0.9),
      ...c.unites.map((u) => page(`/${c.langue}/unite/${u.id}`, 0.7)),
      page(`/${c.langue}/grammaire`, 0.8),
      ...c.grammaire.map((f) => page(`/${c.langue}/grammaire/${f.id}`, 0.7)),
      page(`/${c.langue}/lexique`, 0.8),
      page(`/${c.langue}/sons`),
      ...(c.aLecture ? [page(`/${c.langue}/lire`, 0.8)] : []),
      ...(c.proverbes.length ? [page(`/${c.langue}/proverbes`)] : []),
      ...(c.aHistoire ? [page(`/${c.langue}/histoire`, 0.7)] : []),
      ...(c.aDictionnaire
        ? [page(`/${c.langue}/dictionnaire`, 0.8), ...[...new Set(lireDictionnaire(c.langue).entrees.map((e) => lettreDe(e.mot)))].map((l) => page(`/${c.langue}/dictionnaire/${l}`, 0.5))]
        : []),
    ]),
  ];
}
