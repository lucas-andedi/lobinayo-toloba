// Petites fonctions pour écrire le cours sans répéter les clés.
// m(id, mot, fr, nature, { autres, pl, cl, ex:[texte, fr], note, av, f:[formes reconnues en plus] })
export const m = (id, mot, fr, nature, x = {}) => {
  const o = { id, mot, fr };
  if (x.autres) o.autresFr = x.autres;
  o.nature = nature;
  o.pluriel = x.pl ?? null;
  o.classe = x.cl ?? null;
  if (x.ex) o.exemple = { texte: x.ex[0], fr: x.ex[1] };
  o.note = x.note ?? null;
  if (x.av) o.aVerifier = true;
  if (x.f) o._formes = x.f;
  return o;
};
// p(texte, fr, { v:[variantes], vf:[variantesFr], av })
export const p = (texte, fr, x = {}) => {
  const o = { texte, fr };
  if (x.v) o.variantes = x.v;
  if (x.vf) o.variantesFr = x.vf;
  if (x.av) o.aVerifier = true;
  return o;
};
export const ch = (consigne, options, reponse, explication, x = {}) => {
  const o = { type: 'choix', consigne, options, reponse, explication };
  if (x.av) o.aVerifier = true;
  return o;
};
export const tr = (phrase, fr, options, reponse, explication, x = {}) => {
  const o = { type: 'trou', phrase, fr, options, reponse, explication };
  if (x.av) o.aVerifier = true;
  return o;
};
export const r = (qui, texte, fr, x = {}) => {
  const o = { qui, texte, fr };
  if (x.av) o.aVerifier = true;
  return o;
};
// Leçon : les mots du lexique sont déclarés dans la leçon qui les introduit.
export const lecon = (id, titre, type, mots, corps) => ({ id, titre, type, _mots: mots, ...corps });

// ── Version 2 (contrat §7, SCENES.md) : scènes, situations, mots en plus ──
// pe(nom, age, genre, tenue, peau, coiffure, pose, regard, tient, bulle)
export const pe = (nom, age, genre, tenue, peau, coiffure, pose, regard, tient = null, bulle = null) =>
  ({ nom, age, genre, tenue, peau, coiffure, pose, regard, tient, bulle });
// sc(decor, moment, paysage, [personnages], [objets], recit, [echange : r(qui, texte, fr)])
export const sc = (decor, moment, paysage, personnages, objets, recit, echange = null) => {
  const o = { decor, moment, paysage, personnages, objets, recit };
  if (echange) o.echange = echange;
  return o;
};
// si(situation, options, reponse, explication, { av })
export const si = (situation, options, reponse, explication, x = {}) => {
  const o = { situation, options, reponse, explication };
  if (x.av) o.aVerifier = true;
  return o;
};
// pl(mot, fr, { av }) : un mot « pour aller plus loin »
export const pl = (mot, fr, x = {}) => {
  const o = { mot, fr };
  if (x.av) o.aVerifier = true;
  return o;
};
