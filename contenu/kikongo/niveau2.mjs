// Niveau 2 du cours (contrat §8) : les unités u11 à u20, dans l'ordre.
// Chaque fichier n2-uXX.mjs porte une unité entière : ses leçons, leurs
// scènes et situations, ses images, sa fiche de grammaire et ses prénoms.
import { u11 } from './n2-u11.mjs';
import { u12 } from './n2-u12.mjs';
import { u13 } from './n2-u13.mjs';
import { u14 } from './n2-u14.mjs';
import { u15 } from './n2-u15.mjs';
import { u16 } from './n2-u16.mjs';
import { u17 } from './n2-u17.mjs';
import { u18 } from './n2-u18.mjs';
import { u19 } from './n2-u19.mjs';
import { u20 } from './n2-u20.mjs';

const liste = [u11, u12, u13, u14, u15, u16, u17, u18, u19, u20];

export const niveau2 = {
  unites: liste.map((x) => x.unite),
  vivant: Object.assign({}, ...liste.map((x) => x.vivant)),
  images: Object.assign({}, ...liste.map((x) => x.images)),
  fiches: liste.map((x) => x.fiche),
  noms: liste.flatMap((x) => x.noms)
};
