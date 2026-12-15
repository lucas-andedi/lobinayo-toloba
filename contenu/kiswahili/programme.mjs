// Le kiswahili du programme national de la RD Congo, mot par mot.
//
// Les règles et leurs chiffres sont dans src/lib/langues/kiswahili/ORTHOGRAPHE.md.
// Ce module ne fait que les appliquer à un mot écrit en kiswahili standard
// est-africain : il a servi à convertir le cours le 15 décembre 2026, et il
// sert encore à convertir les entrées du dictionnaire (convertir.mjs).
//
// Deux sortes de règles :
//   - les RÈGLES SYSTÉMATIQUES des manuels, appliquées à tout mot :
//     ch → c, th → s, dh → z, gh → g, ng' → ng ;
//   - les MOTS que les manuels écrivent autrement (liste fermée ci-dessous) :
//     formes congolaises, préfixe mu- du « vous », iko, nombres, vocabulaire.

// Le mot du programme pour un mot standard (en minuscules).
export const MOTS = {
  // Mots grammaticaux et formes congolaises
  kisha: 'kiisha',
  ninyi: 'nyinyi',
  yuko: 'iko',
  hayuko: 'haiko',
  nchi: 'inci',
  nchini: 'incini',
  // Les nombres : 4 = ine, 8 = munane, invariables ; les dizaines = makumi + unité
  nne: 'ine', wanne: 'ine', vinne: 'ine', minne: 'ine', manne: 'ine',
  nane: 'munane', wanane: 'munane', vinane: 'munane', minane: 'munane', manane: 'munane',
  ishirini: 'makumi mbili',
  thelathini: 'makumi tatu',
  arobaini: 'makumi ine',
  hamsini: 'makumi tano',
  sitini: 'makumi sita',
  sabini: 'makumi saba',
  themanini: 'makumi munane',
  tisini: 'makumi tisa',
  // Vocabulaire des manuels
  pesa: 'feza',
  wiki: 'juma',
  daftari: 'buku',
  madaftari: 'buku',
  mazoezi: 'mazoezo',
  daktari: 'mganga',
  madaktari: 'waganga',
  mbwa: 'imbwa',
  bukari: 'ugali',
  // Vendre : kuuzisha (kuuza, au Katanga, veut souvent dire « acheter »)
  kuuza: 'kuuzisha', ninauza: 'ninauzisha', unauza: 'unauzisha', anauza: 'anauzisha',
  tunauza: 'tunauzisha', wanauza: 'wanauzisha', tutauza: 'tutauzisha', tukauza: 'tukauzisha',
  nitauza: 'nitauzisha', aliuza: 'aliuzisha', uza: 'uzisha',
  // Aller : les formes conjuguées perdent le kw- (ninaenda, alienda)
  ninakwenda: 'ninaenda', unakwenda: 'unaenda', anakwenda: 'anaenda', inakwenda: 'inaenda',
  tunakwenda: 'tunaenda', wanakwenda: 'wanaenda', nilikwenda: 'nilienda', alikwenda: 'alienda',
  tulikwenda: 'tulienda', walikwenda: 'walienda', nitakwenda: 'nitaenda', utakwenda: 'utaenda',
  atakwenda: 'ataenda', tutakwenda: 'tutaenda', watakwenda: 'wataenda', tumekwenda: 'tumeenda',
  amekwenda: 'ameenda', nimekwenda: 'nimeenda',
  // « Vous » : préfixe mu- et non m-
  mko: 'muko', mna: 'muna', mnasema: 'munasema', mnasoma: 'munasoma', mnataka: 'munataka',
  mnatoka: 'munatoka', mlifika: 'mulifika', mlipata: 'mulipata', mmepata: 'mumepata',
  mkalala: 'mukalala', mpike: 'mupike', msiandike: 'musiandike', msifungue: 'musifungue',
  msikae: 'musikae', msiongee: 'musiongee', msisome: 'musisome',
};

/** Les règles systématiques seules (ch, th, dh, gh, ng'). */
export function graphie(mot) {
  return mot
    .replace(/ch/g, 'c')
    .replace(/th/g, 's')
    .replace(/dh/g, 'z')
    .replace(/gh/g, 'g')
    .replace(/ng['’]/g, 'ng');
}

/** Un mot standard (en minuscules) → le mot du programme. */
export function motVersProgramme(mot) {
  return graphie(Object.hasOwn(MOTS, mot) ? MOTS[mot] : mot);
}

/** Garde la majuscule initiale (ou les capitales) du mot d'origine. */
export function memeCasse(modele, mot) {
  if (modele === modele.toUpperCase() && modele.length > 1 && /[A-Z]/.test(modele)) return mot.toUpperCase();
  if (/^[A-Z]/.test(modele)) return mot.charAt(0).toUpperCase() + mot.slice(1);
  return mot;
}

// Un « mot » : des lettres, avec l'apostrophe de ng' à l'intérieur.
const MOT = /[A-Za-zÀ-ÖØ-öø-ÿ]+(?:['’][A-Za-zÀ-ÖØ-öø-ÿ]+)*/g;
const ELISION = /^(l|d|qu|n|s|j|c|m|t|jusqu|lorsqu|puisqu)['’]/i;

/**
 * Convertit un texte, mot à mot. `estSwahili(motEnMinuscules)` dit si le mot
 * est du kiswahili (sinon il est laissé tel quel : français, nom propre).
 * Un mot français élidé (« l'ugali ») est converti après l'apostrophe.
 */
export function texteVersProgramme(texte, estSwahili) {
  return texte.replace(MOT, (brut) => {
    let prefixe = '';
    let w = brut;
    const el = w.match(ELISION);
    if (el && !/^ng['’]/i.test(w)) { prefixe = el[0]; w = w.slice(el[0].length); }
    const bas = w.toLowerCase();
    if (!estSwahili(bas)) return brut;
    const n = motVersProgramme(bas.replace(/’/g, "'"));
    return n === bas ? brut : prefixe + memeCasse(w, n);
  });
}
