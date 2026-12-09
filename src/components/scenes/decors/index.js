// Toloba. Les SEIZE DECORS du contrat (SCENES.md, §2), ranges par famille.
// Chaque decor : { Fond, Devant?, interieur?, lampes: [[x, y]], fenetres: [[x, y, w, h]] }.

import { DECORS_MAISON } from './maison';
import { DECORS_QUARTIER } from './quartier';
import { DECORS_LIEUX } from './lieux';
import { DECORS_NATURE } from './nature';

export const DECORS = { ...DECORS_MAISON, ...DECORS_QUARTIER, ...DECORS_LIEUX, ...DECORS_NATURE };
export const CLES_DECORS = Object.keys(DECORS);
