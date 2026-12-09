// Toloba. Les petits outils communs a la boite a dessins : couleurs, hasard
// reproductible (le meme prenom donne toujours la meme tenue), encre.

export const ENCRE = '#0C2A3A';

/** Melange deux couleurs #rrggbb (t de 0 a 1). */
export function melanger(a, b, t) {
  const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [x, y] = [h(a), h(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
}

export const assombrir = (c, t = 0.25) => melanger(c, '#1a0c06', t);
export const eclaircir = (c, t = 0.25) => melanger(c, '#ffffff', t);

/** Un entier stable tire d'une chaine (prenom, cle...). */
export function hacher(s) {
  let h = 2166136261;
  for (const ch of String(s ?? '')) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

/** Un element d'une liste, choisi par une graine. */
export const choisir = (liste, graine, decalage = 0) => liste[(graine >>> decalage) % liste.length];

/** Arrondit pour garder un SVG leger. */
export const r1 = (v) => Math.round(v * 10) / 10;

/** Une liste de points [[x,y],...] en chemin ferme. */
export const poly = (pts) => `M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}Z`;
