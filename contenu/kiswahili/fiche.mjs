// Aides pour écrire les fiches de grammaire du niveau 2 (une par unité, dans uNN.mjs).
export const tx = (texte) => ({ type: 'texte', texte });
export const ast = (texte) => ({ type: 'astuce', texte });
export const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
export const ex = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, v]) => ({ texte, fr, ...(v ? { aVerifier: true } : {}) })) });
