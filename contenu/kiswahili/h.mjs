// Aides pour écrire le cours de kiswahili sans répéter la forme JSON.
export const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Mot du lexique. o : { id, autres, pl, cl, ex:[texte, fr], note, v (aVerifier), f (formes acceptées dans les phrases) }
export function m(mot, fr, nature, o = {}) {
  const r = { id: o.id ?? slug(mot), mot, fr };
  if (o.autres) r.autresFr = o.autres;
  r.nature = nature;
  r.pluriel = o.pl ?? null;
  r.classe = o.cl ?? null;
  if (o.ex) r.exemple = { texte: o.ex[0], fr: o.ex[1] };
  r.note = o.note ?? null;
  if (o.v) r.aVerifier = true;
  Object.defineProperty(r, '_formes', { value: o.f ?? [], enumerable: false });
  return r;
}
export const nom = (mot, fr, pl, cl, o = {}) => m(mot, fr, 'nom', { ...o, pl, cl });
export const verbe = (mot, fr, o = {}) => m(mot, fr, 'verbe', o);

// Phrase. o : { var (variantes), vfr (variantesFr), v }
export const p = (texte, fr, o = {}) => {
  const r = { texte, fr };
  if (o.var) r.variantes = o.var;
  if (o.vfr) r.variantesFr = o.vfr;
  if (o.v) r.aVerifier = true;
  return r;
};

// Exercices : la bonne réponse est donnée en premier, puis placée à une
// position qui tourne, pour que la bonne ne soit pas toujours la première.
let tour = 0;
const placer = (options) => {
  const k = tour++ % options.length;
  const o = [...options];
  const bonne = o.shift();
  o.splice(k, 0, bonne);
  return { options: o, reponse: k };
};
export const c = (consigne, options, explication, o = {}) => ({ type: 'choix', consigne, ...placer(options), explication, ...(o.v ? { aVerifier: true } : {}) });
export const t = (phrase, fr, options, explication, o = {}) => ({ type: 'trou', phrase, fr, ...placer(options), explication, ...(o.v ? { aVerifier: true } : {}) });

// Réplique de dialogue
export const r = (qui, texte, fr, o = {}) => ({ qui, texte, fr, ...(o.v ? { aVerifier: true } : {}) });
