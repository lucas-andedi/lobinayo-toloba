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
