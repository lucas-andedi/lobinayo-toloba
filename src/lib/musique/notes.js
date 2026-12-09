// LOBINAYO Learning. Les notes de musique, sans dependance.
//
// Une note s'ecrit a l'anglaise, comme dans le contrat : 'C4' (le do du milieu
// du piano), 'F#4', 'Bb3'. 'R' est un silence. Les percussions utilisent des
// noms de frappe ('basse', 'ton', 'claque'...), qui ne sont pas des hauteurs.
//
// Ces fonctions servent au serveur (pages statiques) comme au navigateur.

const PAS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const NOMS_FR = { C: 'do', D: 'ré', E: 'mi', F: 'fa', G: 'sol', A: 'la', B: 'si' };
const DIESES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const RE_NOTE = /^([A-G])(#|b)?(-?\d)$/;

/** Vrai si la chaine est une hauteur ('C4', 'F#3'), faux pour un silence ou une frappe. */
export function estHauteur(n) {
  return typeof n === 'string' && RE_NOTE.test(n);
}

/** 'C4' -> 60 (numero MIDI). null si ce n'est pas une hauteur. */
export function versMidi(n) {
  if (typeof n === 'number') return n;
  const m = RE_NOTE.exec(n ?? '');
  if (!m) return null;
  const alt = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
  return (Number(m[3]) + 1) * 12 + PAS[m[1]] + alt;
}

/** 60 -> 'C4' (avec des dieses). */
export function depuisMidi(midi) {
  const o = Math.floor(midi / 12) - 1;
  return `${DIESES[((midi % 12) + 12) % 12]}${o}`;
}

/** Frequence en hertz (la 440). */
export function frequence(n) {
  const m = versMidi(n);
  return m == null ? 0 : 440 * 2 ** ((m - 69) / 12);
}

/** 'C4' -> 'do', 'F#4' -> 'fa dièse', 'Bb3' -> 'si bémol'. */
export function nomFrancais(n, { octave = false } = {}) {
  const m = RE_NOTE.exec(n ?? '');
  if (!m) return NOMS_FALLBACK[n] ?? n ?? '';
  const alt = m[2] === '#' ? ' dièse' : m[2] === 'b' ? ' bémol' : '';
  return `${NOMS_FR[m[1]]}${alt}${octave ? ` ${m[3]}` : ''}`;
}

/** Nom court pour une touche ou une pastille : 'do', 'fa♯' est evite, on ecrit 'fa#'. */
export function nomCourt(n) {
  const m = RE_NOTE.exec(n ?? '');
  if (!m) return NOMS_FALLBACK[n] ?? n ?? '';
  return `${NOMS_FR[m[1]]}${m[2] ?? ''}`;
}

const NOMS_FALLBACK = {
  R: 'silence',
  basse: 'basse',
  ton: 'ton',
  claque: 'claque',
  cloche: 'cloche',
  shekere: 'shékéré',
};

/** Deux notes identiques a l'oreille ('F#4' et 'Gb4'), ou deux frappes de meme nom. */
export function memeNote(a, b) {
  const ma = versMidi(a);
  const mb = versMidi(b);
  if (ma != null && mb != null) return ma === mb;
  return a === b;
}

/** Les notes de do a si sur une plage MIDI, pour dessiner un clavier. */
export function plage(debut, fin) {
  const a = versMidi(debut);
  const b = versMidi(fin);
  const out = [];
  for (let m = a; m <= b; m += 1) out.push(depuisMidi(m));
  return out;
}

export const estNoire = (n) => {
  const m = versMidi(n);
  return m != null && [1, 3, 6, 8, 10].includes(m % 12);
};

/**
 * Transpose une melodie par octaves pour qu'elle tienne dans la plage d'un
 * instrument (bas, haut en MIDI). Garde la melodie intacte si c'est possible.
 */
export function ajusterOctaves(notes, bas, haut) {
  const hauteurs = notes.map((x) => versMidi(x.n)).filter((m) => m != null);
  if (!hauteurs.length) return notes;
  const min = Math.min(...hauteurs);
  const max = Math.max(...hauteurs);
  let decal = 0;
  for (let i = 0; i < 4 && min + decal < bas; i += 1) decal += 12;
  for (let i = 0; i < 4 && max + decal > haut && min + decal - 12 >= bas; i += 1) decal -= 12;
  if (!decal) return notes;
  return notes.map((x) => {
    const m = versMidi(x.n);
    return m == null ? x : { ...x, n: depuisMidi(m + decal) };
  });
}
