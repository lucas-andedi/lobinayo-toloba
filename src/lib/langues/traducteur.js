// LOBINAYO Toloba. LE TRADUCTEUR : CE QUE TOLOBA SAIT DEJA.
//
// Avant d'appeler le modele (POST /api/langues/traduire), le navigateur cherche
// lui-meme dans ce qui a ete relu :
//
//   1. les phrases du cours (/phrases/<langue>) : si le texte en est une, dans
//      un sens ou dans l'autre, c'est la reponse, sans appel ;
//   2. le dictionnaire (/dictionnaires/<langue>) : le mot a mot, affiche sous
//      la traduction, et le glossaire envoye au modele ;
//   3. les phrases du cours qui partagent des mots avec le texte : les
//      exemples envoyes au modele, et ce qu'on montre quand il est absent.
//
// Fonctions pures (ni navigateur, ni stockage) : la page les appelle, les
// tests aussi (test/langues-traducteur.test.mjs).

import { normaliser } from './exercices.js';

export const LANGUES_TRADUCTEUR = ['francais', 'lingala', 'kiswahili', 'kikongo', 'tshiluba'];
export const NATIONALES = ['lingala', 'kiswahili', 'kikongo', 'tshiluba'];
export const MAX_TEXTE = 600;
export const MAX_GLOSSAIRE = 60;
export const MAX_EXEMPLES = 16;

/** Les langues nationales en jeu dans une demande (une ou deux). */
export const nationalesDe = (de, vers) => [de, vers].filter((l, i, t) => NATIONALES.includes(l) && t.indexOf(l) === i);

/**
 * La cle de comparaison d'un texte. Pour le kiswahili, la forme est-africaine
 * (chakula, ng'ombe) rejoint celle du programme congolais (cakula, ngombe) :
 * le programme n'ecrit jamais « ch », la conversion ne confond donc rien.
 */
const programme = (n) => n.replace(/ch/g, 'c').replace(/ng'/g, 'ng');
export function cleTexte(langue, t) {
  const n = normaliser(t);
  return langue === 'kiswahili' ? programme(n) : n;
}

/**
 * Les mots d'un texte, normalises. En francais, « j'aime » donne « j' » et
 * « aime ». tel : sans ramener le kiswahili au programme (le mot a mot montre
 * ce qui a ete tape).
 */
export function motsDuTexte(texte, langue, { tel = false } = {}) {
  let n = tel ? normaliser(texte) : cleTexte(langue, texte);
  if (langue === 'francais') n = n.replace(/'/g, "' ");
  return n.split(' ').filter(Boolean);
}

/** La premiere lettre d'un mot, comme les pages du dictionnaire (a-z, sinon « autres »). */
export function lettreDuMot(mot) {
  const c = normaliser(mot).replace(/^[\s'-]+/, '').charAt(0);
  return /[a-z]/.test(c) ? c : 'autres';
}

/** L'ancre d'un mot dans sa page de lettre (/lingala/dictionnaire/m#m-mbote). */
export function ancreMot(mot) {
  return `m-${normaliser(mot).replace(/'/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '')}`;
}

/** Le lien d'un mot vers la page du dictionnaire. */
export const lienMot = (langue, mot) => `/${langue}/dictionnaire/${lettreDuMot(mot)}#${ancreMot(mot)}`;

// Les petits mots du francais qui ne se cherchent pas seuls au dictionnaire.
const VIDES_FR = new Set(["le", "la", "les", "l'", "un", "une", "des", "du", "de", "d'", "au", "aux", "et", "a", "en", "y", "qu'", "que", "ne", "n'", "s'", "se", "c'", "ce", "est"]);

// ------------------------------------------------------------ dictionnaire
const cleMot = (m) => normaliser(m).replace(/^[\s'-]+/, '').trim();
const RANG_SOURCE = { c: 0, p: 1, '': 2, t: 3 };
const ARTICLES = /^(le |la |les |l'|un |une |des |du |de la |se |s')/;

/** Les sens d'une entree, decoupes et normalises, pour la recherche depuis le francais. */
export function sensDe(sens) {
  const r = new Set();
  for (const brut of String(sens).split(/\s*[;,/]\s*/)) {
    for (const forme of [brut, brut.replace(/\([^)]*\)/g, ' ')]) {
      const n = normaliser(forme);
      if (!n || n.length > 40) continue;
      r.add(n);
      const sans = n.replace(ARTICLES, '').trim();
      if (sans) r.add(sans);
    }
  }
  return [...r];
}

const pousser = (m, k, v) => {
  const t = m.get(k);
  if (t) {
    if (!t.includes(v)) t.push(v);
  } else m.set(k, [v]);
};

/**
 * Indexe le dictionnaire compact d'une langue ([mot, sens, nature, source,
 * lecon, variete, standard]) : par mot (et par forme standard, en kiswahili)
 * et par sens francais. Les mots du cours passent devant.
 */
export function indexerDictionnaire(e, langue) {
  const parMot = new Map();
  const parSens = new Map();
  let maxMots = 1;
  for (const [mot, sens, nature, source, lecon, variete, standard] of e ?? []) {
    if (!mot || !sens) continue;
    const x = { mot, sens, nature, source: source || '', lecon, variete, standard, langue };
    for (const forme of [mot, standard]) {
      const k = forme && cleMot(forme);
      if (!k) continue;
      pousser(parMot, k, x);
      if (langue === 'kiswahili' && programme(k) !== k) pousser(parMot, programme(k), x);
      maxMots = Math.max(maxMots, Math.min(4, k.split(' ').length));
    }
    for (const s of sensDe(sens)) pousser(parSens, s, x);
  }
  const rang = (a, b) => (RANG_SOURCE[a.source] ?? 2) - (RANG_SOURCE[b.source] ?? 2);
  for (const t of parMot.values()) t.sort(rang);
  for (const t of parSens.values()) t.sort(rang);
  return { langue, parMot, parSens, maxMots };
}

/** Les entrees d'un mot (ou d'un groupe) tape dans la langue. */
export function chercherMot(cle, dico) {
  const cles = dico.langue === 'kiswahili' && programme(cle) !== cle ? [cle, programme(cle)] : [cle];
  for (const k of cles) {
    const direct = dico.parMot.get(k);
    if (direct) return direct;
  }
  // Un verbe a l'infinitif (kolinga, kusoma) retrouve son radical (-linga, -soma).
  for (const k of cles) {
    if (/^(ko|ku|kw)[a-z]{2,}$/.test(k)) {
      const r = dico.parMot.get(k.replace(/^(ko|ku|kw)/, ''));
      if (r) return r;
    }
  }
  return [];
}

/** Les entrees d'un mot francais : celles dont un sens est exactement ce mot. */
export function chercherSens(cle, dico) {
  const direct = dico.parSens.get(cle);
  if (direct) return direct;
  // Un pluriel simple (mangues) retrouve le singulier (mangue).
  if (cle.length > 3 && /s$/.test(cle)) return dico.parSens.get(cle.slice(0, -1)) ?? [];
  return [];
}

/**
 * Parcourt les mots du texte, en essayant d'abord les groupes les plus longs
 * (« merci beaucoup » avant « merci »). trouver(cle) renvoie des entrees.
 */
function parcourir(mots, maxMots, trouver, ignorer = () => false) {
  const r = [];
  let i = 0;
  while (i < mots.length) {
    let pris = 0;
    for (let n = Math.min(maxMots, mots.length - i); n >= 1; n -= 1) {
      const cle = mots.slice(i, i + n).join(' ');
      if (n === 1 && ignorer(cle)) break;
      const e = trouver(cle);
      if (e.length) {
        r.push({ forme: cle, entrees: e.slice(0, 3) });
        pris = n;
        break;
      }
    }
    i += pris || 1;
  }
  // Un meme mot repete n'apparait qu'une fois.
  const vus = new Set();
  return r.filter((x) => !vus.has(x.forme) && vus.add(x.forme));
}

/**
 * LE MOT A MOT. Chaque element : { forme, entrees, inverse, cible? }.
 *   - depuis une langue nationale : forme = le mot tape, entrees = ses sens ;
 *   - depuis le francais (inverse) : forme = le mot francais, entrees = les mots
 *     de la langue d'arrivee qui le traduisent ;
 *   - entre deux langues nationales : en plus, cible = les mots de la langue
 *     d'arrivee qui ont le meme sens francais.
 */
export function motAMot({ de, vers, texte }, dicos) {
  if (de === 'francais') {
    const d = dicos[vers];
    if (!d) return [];
    return parcourir(motsDuTexte(texte, 'francais'), 4, (k) => chercherSens(k, d), (k) => VIDES_FR.has(k)).map((x) => ({ ...x, inverse: true }));
  }
  const d = dicos[de];
  if (!d) return [];
  const items = parcourir(motsDuTexte(texte, de, { tel: true }), d.maxMots, (k) => chercherMot(k, d));
  const autre = vers !== 'francais' ? dicos[vers] : null;
  if (!autre) return items;
  return items.map((x) => {
    const cible = [];
    for (const e of x.entrees) {
      for (const s of sensDe(e.sens).slice(0, 2)) for (const c of chercherSens(s, autre)) if (!cible.includes(c)) cible.push(c);
      if (cible.length >= 3) break;
    }
    return { ...x, cible: cible.slice(0, 3) };
  });
}

// ------------------------------------------------------------ phrases du cours
/**
 * Indexe les paires du cours d'une langue ([texte, fr] ou [texte, fr, 1] si la
 * phrase attend encore la relecture d'un locuteur).
 */
export function indexerPhrases(p, langue) {
  const liste = [];
  const parTexte = new Map();
  const parFr = new Map();
  const dfT = new Map();
  const dfF = new Map();
  for (const [texte, fr, aVerifier] of p ?? []) {
    if (!texte || !fr) continue;
    const x = { texte, fr, aVerifier: Boolean(aVerifier), langue, cT: cleTexte(langue, texte), cF: cleTexte('francais', fr) };
    x.mT = new Set(motsDuTexte(texte, langue));
    x.mF = new Set(motsDuTexte(fr, 'francais'));
    liste.push(x);
    pousser(parTexte, x.cT, x);
    pousser(parFr, x.cF, x);
    for (const m of x.mT) dfT.set(m, (dfT.get(m) ?? 0) + 1);
    for (const m of x.mF) dfF.set(m, (dfF.get(m) ?? 0) + 1);
  }
  const relue = (a, b) => Number(a.aVerifier) - Number(b.aVerifier);
  for (const t of parTexte.values()) t.sort(relue);
  for (const t of parFr.values()) t.sort(relue);
  const n = liste.length || 1;
  const idf = (df) => (m) => Math.log(1 + n / (df.get(m) ?? n));
  return { langue, liste, parTexte, parFr, idfT: idf(dfT), idfF: idf(dfF) };
}

const distinctes = (t) => [...new Set(t)];

/**
 * Le texte est-il une phrase du cours ? Dans un sens ou dans l'autre ; entre
 * deux langues nationales, par le francais commun aux deux cours.
 * Renvoie { traduction, variantes, aVerifier } ou null.
 */
export function phraseDuCours({ de, vers, texte }, phrases) {
  let trouvees = [];
  if (de !== 'francais' && vers === 'francais') {
    trouvees = (phrases[de]?.parTexte.get(cleTexte(de, texte)) ?? []).map((x) => ({ t: x.fr, v: x.aVerifier }));
  } else if (de === 'francais') {
    trouvees = (phrases[vers]?.parFr.get(cleTexte('francais', texte)) ?? []).map((x) => ({ t: x.texte, v: x.aVerifier }));
  } else {
    for (const x of phrases[de]?.parTexte.get(cleTexte(de, texte)) ?? []) {
      for (const y of phrases[vers]?.parFr.get(x.cF) ?? []) trouvees.push({ t: y.texte, v: x.aVerifier || y.aVerifier });
    }
  }
  if (!trouvees.length) return null;
  trouvees.sort((a, b) => Number(a.v) - Number(b.v));
  const textes = distinctes(trouvees.map((x) => x.t));
  return { traduction: textes[0], variantes: textes.slice(1, 4), aVerifier: trouvees[0].v };
}

/**
 * Les phrases du cours qui partagent le plus de mots avec un ensemble de mots.
 * cote : 'T' (les mots sont dans la langue) ou 'F' (en francais). Les mots
 * rares comptent plus que les mots courants (« na », « de »). Les paires d'un
 * seul mot (le lexique) sont laissees au glossaire.
 */
export function phrasesProches(mots, index, cote, max = 8) {
  if (!index || !mots.length) return [];
  const voulus = new Set(mots);
  const idf = cote === 'T' ? index.idfT : index.idfF;
  const r = [];
  for (const x of index.liste) {
    const siens = cote === 'T' ? x.mT : x.mF;
    if (x.mT.size < 2 && x.mF.size < 2) continue;
    let s = 0;
    for (const m of siens) if (voulus.has(m)) s += idf(m);
    if (s > 0) r.push([s, x]);
  }
  r.sort((a, b) => b[0] - a[0] || Number(a[1].aVerifier) - Number(b[1].aVerifier) || a[1].texte.length - b[1].texte.length);
  const vus = new Set();
  return r.map(([, x]) => x).filter((x) => !vus.has(x.cT) && vus.add(x.cT)).slice(0, max);
}

// ------------------------------------------------------------ la demande
const borne = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

/**
 * Tout ce que Toloba sait du texte :
 *   cours      la phrase du cours qui repond (ou null) ;
 *   mots       le mot a mot ;
 *   glossaire  <= 60 entrees pour le modele ;
 *   exemples   <= 16 phrases du cours pour le modele ;
 *   proches    les phrases du cours a montrer (sans le modele).
 */
export function analyser(demande, { dicos = {}, phrases = {} } = {}) {
  const { de, vers, texte } = demande;
  const cours = phraseDuCours(demande, phrases);
  const mots = motAMot(demande, dicos);

  // Le glossaire : les entrees des mots du texte (et, entre deux langues
  // nationales, leurs equivalents dans la langue d'arrivee).
  const glossaire = [];
  const vusG = new Set();
  const ajouterG = (e) => {
    const k = `${e.langue}|${e.mot}`;
    if (glossaire.length >= MAX_GLOSSAIRE || vusG.has(k)) return;
    vusG.add(k);
    glossaire.push({ mot: borne(e.mot, 80), sens: borne(e.sens, 200), langue: e.langue });
  };
  for (const x of mots) for (const e of x.entrees.slice(0, 2)) ajouterG(e);
  for (const x of mots) for (const e of (x.cible ?? []).slice(0, 2)) ajouterG(e);

  // Les exemples : les phrases du cours qui ressemblent au texte.
  let exemples = [];
  if (de === 'francais') {
    exemples = phrasesProches(motsDuTexte(texte, 'francais'), phrases[vers], 'F', MAX_EXEMPLES);
  } else if (vers === 'francais') {
    exemples = phrasesProches(motsDuTexte(texte, de), phrases[de], 'T', MAX_EXEMPLES);
  } else {
    const depart = phrasesProches(motsDuTexte(texte, de), phrases[de], 'T', MAX_EXEMPLES / 2);
    // Cote arrivee : les phrases dont le francais rejoint celui du texte.
    const fr = [...depart.flatMap((x) => [...x.mF]), ...mots.flatMap((x) => x.entrees.slice(0, 1).flatMap((e) => motsDuTexte(sensDe(e.sens)[0] ?? '', 'francais')))].filter((m) => !VIDES_FR.has(m));
    const arrivee = phrasesProches(distinctes(fr), phrases[vers], 'F', MAX_EXEMPLES / 2);
    exemples = [...depart, ...arrivee];
  }
  const proches = exemples.slice(0, de !== 'francais' && vers !== 'francais' ? 6 : 5);
  return {
    cours,
    mots,
    glossaire,
    exemples: exemples.slice(0, MAX_EXEMPLES).map((x) => ({ texte: borne(x.texte, 300), fr: borne(x.fr, 300), langue: x.langue })),
    proches,
  };
}
