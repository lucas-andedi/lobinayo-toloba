// LOBINAYO Learning. Une ecriture courte pour saisir les melodies a la main.
//
// Une melodie s'ecrit comme une suite de jetons separes par des espaces :
//   'C4:1'   une note (do 4) qui dure 1 temps
//   'R:2'    un silence de 2 temps
//   'G4'     une note qui garde la duree du jeton precedent
//   'D5:3~'  une note liee a la suivante (meme hauteur) : elles n'en font qu'une
//   '|'      une barre de mesure (sert seulement au controle)
// Les durees acceptent '1.5', '0.25' ou '1/2'.
//
// Le temps est l'unite donnee par le denominateur de la mesure : une noire en
// 4/4 ou 3/4, une croche en 6/8 ou 3/8. Le tempo compte ces temps par minute.
//
// Les paroles s'ecrivent syllabe par syllabe, separees par des espaces, et se
// posent dans l'ordre sur les notes (jamais sur les silences). Un '_' laisse
// une note sans syllabe (une syllabe tenue sur plusieurs notes).

import { versMidi, depuisMidi } from './notes.js';

function lireDuree(s) {
  if (s.includes('/')) {
    const [a, b] = s.split('/').map(Number);
    return a / b;
  }
  return Number(s);
}

/**
 * Transforme le texte en notes du contrat : [{ n, d, t, syl? }].
 * Renvoie aussi les positions des barres, pour le controle.
 */
export function lireMelodie(texte, paroles = '', depart = 0) {
  const notes = [];
  const barres = [];
  let t = depart;
  let duree = 1;
  let lier = false;
  for (const jeton of texte.trim().split(/\s+/)) {
    if (!jeton) continue;
    if (jeton === '|') {
      barres.push(t);
      continue;
    }
    const lie = jeton.endsWith('~');
    const [n, d] = (lie ? jeton.slice(0, -1) : jeton).split(':');
    if (d) duree = lireDuree(d);
    const precedente = notes[notes.length - 1];
    if (lier && precedente && precedente.n === n) {
      precedente.d = arrondir(precedente.d + duree);
    } else {
      notes.push({ n, d: duree, t: arrondir(t) });
    }
    t += duree;
    lier = lie;
  }
  const syllabes = paroles.trim() ? paroles.trim().split(/\s+/) : [];
  if (syllabes.length) {
    let i = 0;
    for (const note of notes) {
      if (note.n === 'R') continue;
      const s = syllabes[i++];
      if (s && s !== '_') note.syl = s.replace(/_/g, ' ');
    }
    if (i !== syllabes.length) {
      // Le controle le signalera : trop ou pas assez de syllabes.
      Object.defineProperty(notes, 'ecartSyllabes', { value: syllabes.length - i });
    }
  }
  return { notes, barres, fin: arrondir(t) };
}

/** 'C:4 G:4 Am:2 F:2' -> [{ a, t, d }]. 'N' est un temps sans accord. */
export function lireAccords(texte, depart = 0) {
  const accords = [];
  let t = depart;
  let duree = 4;
  for (const jeton of texte.trim().split(/\s+/)) {
    if (!jeton || jeton === '|') continue;
    const [a, d] = jeton.split(':');
    if (d) duree = lireDuree(d);
    if (a !== 'N') accords.push({ a, t: arrondir(t), d: duree });
    t += duree;
  }
  return accords;
}

function arrondir(x) {
  return Math.round(x * 1000) / 1000;
}

/**
 * Construit une chanson complete a partir de sa fiche :
 *   { musique, syllabes, anacrouse, accordsTexte, ... } -> fiche du contrat.
 * 'anacrouse' est la duree de la levee (notes avant la premiere barre).
 */
export function chanson(fiche) {
  const { musique, syllabes = '', accordsTexte, ...reste } = fiche;
  const { notes, barres, fin } = lireMelodie(musique, syllabes);
  const sortie = { ...reste, notes };
  if (accordsTexte) sortie.accords = lireAccords(accordsTexte, fiche.anacrouse ?? 0);
  Object.defineProperty(sortie, 'controle', {
    value: { barres, fin, ecartSyllabes: notes.ecartSyllabes ?? 0 },
    enumerable: false,
  });
  return sortie;
}

/** Decale toutes les hauteurs d'un nombre de demi-tons (les frappes restent). */
export function transposer(notes, demiTons) {
  if (!demiTons) return notes;
  return notes.map((x) => {
    const m = versMidi(x.n);
    return m == null ? x : { ...x, n: depuisMidi(m + demiTons) };
  });
}
