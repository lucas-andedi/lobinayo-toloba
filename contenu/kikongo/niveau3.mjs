// Niveau 3 du cours (contrat §10) : les thèmes du programme national, u21 à u27.
// Même modèle que le niveau 2 : chaque fichier n3-uXX.mjs porte une unité
// entière (leçons, scènes, situations, images, fiche de grammaire, prénoms).
import { u21 } from './n3-u21.mjs';
import { u22 } from './n3-u22.mjs';
import { u23 } from './n3-u23.mjs';
import { u24 } from './n3-u24.mjs';
import { u25 } from './n3-u25.mjs';
import { u26 } from './n3-u26.mjs';
import { u27 } from './n3-u27.mjs';

const liste = [u21, u22, u23, u24, u25, u26, u27];

export const niveau3 = {
  unites: liste.map((x) => x.unite),
  vivant: Object.assign({}, ...liste.map((x) => x.vivant)),
  images: Object.assign({}, ...liste.map((x) => x.images)),
  fiches: liste.map((x) => x.fiche),
  noms: liste.flatMap((x) => x.noms)
};
