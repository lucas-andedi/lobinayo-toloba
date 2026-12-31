// Les sons de la vitrine gardent leur nom quand on les refait : ce numero, ajoute a leur adresse,
// oblige les navigateurs (et les anciens caches) a prendre la nouvelle version.
// L'AUGMENTER A CHAQUE FOIS QU'ON REFAIT DES SONS DANS public/tts.
export const VERSION_SONS = '10';

import { abandonner, pret, prechargerUrls } from './precharge';

function versionne(src) {
  if (!src || !src.startsWith('/tts/')) return src;
  const nu = src.replace(/[?&]v=[^&]*/, '').replace(/\?$/, '');
  return `${nu}${nu.includes('?') ? '&' : '?'}v=${VERSION_SONS}`;
}

/** L'adresse a jouer : le son deja en memoire s'il a ete precharge, sinon le fichier. */
export function son(src) {
  const u = versionne(src);
  const p = pret(u);
  if (p) return p;
  if (u && typeof window !== 'undefined') abandonner(u);
  return u;
}

/** Telecharge des sons en arriere-plan (voir precharge.js). */
export function precharger(srcs, opts) {
  prechargerUrls(srcs.map(versionne), opts);
}
