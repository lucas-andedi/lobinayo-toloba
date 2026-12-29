// Les sons de la vitrine gardent leur nom quand on les refait : ce numero, ajoute a leur adresse,
// oblige les navigateurs (et les anciens caches) a prendre la nouvelle version.
// L'AUGMENTER A CHAQUE FOIS QU'ON REFAIT DES SONS DANS public/tts.
export const VERSION_SONS = '8';

export function son(src) {
  if (!src || !src.startsWith('/tts/')) return src;
  const nu = src.replace(/[?&]v=[^&]*/, '').replace(/\?$/, '');
  return `${nu}${nu.includes('?') ? '&' : '?'}v=${VERSION_SONS}`;
}
