// Niveau 4 du cours (contrat §13) : la vie de tous les jours, u28 à u35.
// Même modèle que les niveaux 2 et 3 : chaque fichier n4-uXX.mjs porte une
// unité entière (leçons, scènes, situations, images, fiche de grammaire, prénoms).
import { u28 } from './n4-u28.mjs';
import { u29 } from './n4-u29.mjs';
import { u30 } from './n4-u30.mjs';
import { u31 } from './n4-u31.mjs';
import { u32 } from './n4-u32.mjs';
import { u33 } from './n4-u33.mjs';
import { u34 } from './n4-u34.mjs';
import { u35 } from './n4-u35.mjs';

const liste = [u28, u29, u30, u31, u32, u33, u34, u35];

export const niveau4 = {
  unites: liste.map((x) => x.unite),
  vivant: Object.assign({}, ...liste.map((x) => x.vivant)),
  images: Object.assign({}, ...liste.map((x) => x.images)),
  fiches: liste.map((x) => x.fiche),
  noms: liste.flatMap((x) => x.noms)
};
