// Niveau 2 (contrat §8, unités u11 à u20) : petites fonctions communes.
// Une leçon du niveau 2 s'écrit en une fois : le corps (mots, phrases,
// exercices, dialogue) et sa partie « vivante » (scène, situations, plusLoin).
import { lecon, pe } from './aides.mjs';

export { m, p, ch, tr, r, sc, si, pl } from './aides.mjs';

// lv(id, titre, type, mots, { phrases, fiche, dialogue, exercices, scene, situations, plusLoin })
export const lv = (id, titre, type, mots, { scene, situations, plusLoin, ...corps }) => {
  const vivant = {};
  if (scene) vivant.scene = scene;
  if (situations) vivant.situations = situations;
  if (plusLoin) vivant.plusLoin = plusLoin;
  return { lecon: lecon(id, titre, type, mots, { exercices: [], ...corps }), vivant };
};

// unite({ id, titre, objectif, grammaire, culture }, [lv…], { images, fiche, noms })
export const unite = (tete, lecons, { images = {}, fiche, noms = [] }) => ({
  unite: { ...tete, lecons: lecons.map((x) => x.lecon) },
  vivant: Object.fromEntries(lecons.map((x) => [x.lecon.id, x.vivant])),
  images,
  fiche,
  noms
});

// Un personnage garde la même allure d'une leçon à l'autre.
export const P = (nom, age, genre, tenue, peau, coiffure) => (pose, regard, tient = null, bulle = null) =>
  pe(nom, age, genre, tenue, peau, coiffure, pose, regard, tient, bulle);

// Blocs des fiches de grammaire (mêmes formes que grammaire.mjs).
export const T = (texte) => ({ type: 'texte', texte });
export const A = (texte) => ({ type: 'astuce', texte });
export const TAB = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
export const EX = (...exemples) => ({ type: 'exemples', exemples: exemples.map(([texte, fr, av]) => (av ? { texte, fr, aVerifier: true } : { texte, fr })) });
