// Petits constructeurs pour écrire le cours sans répéter les clés.
export const P = (texte, fr, o = {}) => {
  const p = { texte, fr };
  if (o.v) p.variantes = o.v;
  if (o.vf) p.variantesFr = o.vf;
  if (o.av) p.aVerifier = true;
  return p;
};
// L(id, mot, fr, nature, {pl, cl, af, ex:[texte,fr], note, av})
export const L = (id, mot, fr, nature, o = {}) => {
  const m = { id, mot, fr };
  if (o.af) m.autresFr = o.af;
  m.nature = nature;
  m.pluriel = o.pl ?? null;
  m.classe = o.cl ?? null;
  if (o.ex) m.exemple = { texte: o.ex[0], fr: o.ex[1] };
  m.note = o.note ?? null;
  if (o.av) m.aVerifier = true;
  return m;
};
export const C = (consigne, options, reponse, explication, av) => {
  const x = { type: 'choix', consigne, options, reponse, explication };
  if (av) x.aVerifier = true;
  return x;
};
export const T = (phrase, fr, options, reponse, explication, av) => {
  const x = { type: 'trou', phrase, fr, options, reponse, explication };
  if (av) x.aVerifier = true;
  return x;
};
export const R = (qui, texte, fr, av) => {
  const r = { qui, texte, fr };
  if (av) r.aVerifier = true;
  return r;
};
export const X = (texte, fr, av) => (av ? { texte, fr, aVerifier: true } : { texte, fr });

// ---- Version 2 (contrat §7) : scènes, situations, mots en plus ----
// Un personnage de scène : nom, âge, genre, tenue, peau, coiffure, pose, regard, objet tenu, bulle.
export const Pe = (nom, age, genre, tenue, peau, coiffure, pose, regard, tient = null, bulle = null) =>
  ({ nom, age, genre, tenue, peau, coiffure, pose, regard, tient, bulle });
// Une réplique de l'échange d'une scène.
export const E = (qui, texte, fr, av) => (av ? { qui, texte, fr, aVerifier: true } : { qui, texte, fr });
// Une situation « Que dis-tu ? » : la bonne réponse est à l'index reponse.
export const S = (situation, options, reponse, explication, av) => {
  const x = { situation, options, reponse, explication };
  if (av) x.aVerifier = true;
  return x;
};
// Un mot « plusLoin ».
export const M = (mot, fr, av) => (av ? { mot, fr, aVerifier: true } : { mot, fr });
