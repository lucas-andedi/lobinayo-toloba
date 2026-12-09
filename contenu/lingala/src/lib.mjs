// Petits constructeurs pour écrire le cours sans répéter les clés.
export const L = (id, mot, fr, nature, o = {}) => ({
  id, mot, fr,
  ...(o.autresFr ? { autresFr: o.autresFr } : {}),
  nature,
  pluriel: o.pluriel ?? null,
  classe: o.classe ?? null,
  ...(o.ex ? { exemple: { texte: o.ex[0], fr: o.ex[1] } } : {}),
  note: o.note ?? null,
  ...(o.aVerifier ? { aVerifier: true } : {}),
  ...(o.formes ? { formes: o.formes } : {}),
});
export const P = (texte, fr, o = {}) => ({
  texte, fr,
  ...(o.v ? { variantes: o.v } : {}),
  ...(o.vfr ? { variantesFr: o.vfr } : {}),
  ...(o.aVerifier ? { aVerifier: true } : {}),
});
export const C = (consigne, options, reponse, explication, o = {}) => ({ type: 'choix', consigne, options, reponse, explication, ...(o.aVerifier ? { aVerifier: true } : {}) });
export const T = (phrase, fr, options, reponse, explication, o = {}) => ({ type: 'trou', phrase, fr, options, reponse, explication, ...(o.aVerifier ? { aVerifier: true } : {}) });
export const R = (qui, texte, fr, o = {}) => ({ qui, texte, fr, ...(o.aVerifier ? { aVerifier: true } : {}) });

// Version 2 (leçons vivantes, contrat §7 et SCENES.md).
// Pe : un personnage de la scène, de gauche à droite.
export const Pe = (nom, age, genre, tenue, peau, coiffure, pose, regard, tient = null, bulle = null) => ({ nom, age, genre, tenue, peau, coiffure, pose, regard, tient, bulle });
// Sc : la scène d'une leçon. echange : des R(qui, texte, fr).
export const Sc = (decor, moment, paysage, personnages, objets, recit, echange) => ({ decor, moment, paysage, personnages, objets, recit, ...(echange ? { echange } : {}) });
// Q : une situation « Que dis-tu ? ». La bonne réponse est écrite en premier (le moteur mélange).
export const Q = (situation, options, explication, o = {}) => ({ situation, options, reponse: 0, explication, ...(o.aVerifier ? { aVerifier: true } : {}) });
// M : un mot « pour aller plus loin ».
export const M = (mot, fr, o = {}) => ({ mot, fr, ...(o.aVerifier ? { aVerifier: true } : {}) });
