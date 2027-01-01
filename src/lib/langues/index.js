// LOBINAYO Learning. Les langues du Congo : le registre et la lecture des cours.
//
// Chaque langue tient dans src/lib/langues/<cle>/cours.json (le contrat :
// CONTRAT-LANGUES.md, le controle : outils/verifier-langues.mjs). Le fichier
// est lu au moment de construire les pages (toutes statiques), jamais par le
// navigateur : une page de lecon ne recoit que sa lecon et les mots dont elle a
// besoin, pas les 300 Ko du cours.
//
// UNE LANGUE SANS COURS N'EXISTE PAS ENCORE : elle n'a ni carte ni page. On
// peut donc publier les langues une a une.
//
// A n'importer que cote serveur (node:fs).
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { LANGUES } from './langues';
import { normaliser } from './exercices';
import { appliquerCorrections } from './corrections';

export { LANGUES, RACINE_LANGUES } from './langues';
import { coursPublie, conversationsPubliees, lecturePubliee } from './publication';

// LANGUES_DOSSIER : pour essayer un cours d'ailleurs (tests, brouillons).
const DOSSIER = process.env.LANGUES_DOSSIER || join(process.cwd(), 'src', 'lib', 'langues');
const memoire = new Map();

/**
 * Les corrections publiees dans l'administration (corrections.js), tirees par
 * outils/tirer-corrections.mjs avant la construction. Absent : aucune.
 */
let corrections = null;
function lesCorrections() {
  if (corrections) return corrections;
  const f = join(DOSSIER, 'corrections.json');
  corrections = [];
  if (existsSync(f)) {
    try {
      const d = JSON.parse(readFileSync(f, 'utf8'));
      corrections = Array.isArray(d) ? d : [];
    } catch {
      corrections = [];
    }
  }
  return corrections;
}
const corriger = (objet, langue, fichier) => appliquerCorrections(objet, lesCorrections(), { langue, fichier });

/** Le cours complet d'une langue, ou null s'il n'existe pas encore. */
export function lireCours(cle) {
  if (memoire.has(cle)) return memoire.get(cle);
  const meta = LANGUES.find((l) => l.cle === cle);
  const f = join(DOSSIER, cle, 'cours.json');
  let cours = null;
  if (meta && existsSync(f)) {
    try {
      const brut = corriger(JSON.parse(readFileSync(f, 'utf8')), cle, 'cours');
      // NE SE PUBLIE QUE CE DONT ON EST SUR (publication.js). UN PROVERBE DOUTEUX NE SE PUBLIE PAS. Un mot incertain sert encore a
      // l'exercice (le relecteur le corrigera) ; un proverbe, lui, se donne
      // comme une sagesse transmise : s'il n'est pas atteste, ce serait une
      // invention. Ceux qui portent « aVerifier » attendent leur relecture.
      cours = { ...coursPublie(brut), aDictionnaire: existsSync(join(DOSSIER, cle, 'dictionnaire.json')), aConversations: lireConversations(cle).length > 0, aChansons: existsSync(join(DOSSIER, cle, 'chansons.json')), aLecture: existsSync(join(DOSSIER, cle, 'lecture.json')), aHistoire: existsSync(join(DOSSIER, cle, 'histoire.json')), meta };
    } catch {
      cours = null;
    }
  }
  memoire.set(cle, cours);
  return cours;
}

/** Les langues dont le cours existe, avec leur cours. */
export function languesOuvertes() {
  return LANGUES.map((l) => lireCours(l.cle)).filter(Boolean);
}

/**
 * Les voix enregistrees d'une langue : { "<texte>": "<url relative>" }.
 * Absent ou vide tant que la voix n'est pas faite : le site affiche alors
 * l'ecrit seul, sans bouton de lecture.
 */
export function lireAudios(cle) {
  const f = join(DOSSIER, cle, 'audios.json');
  if (!existsSync(f)) return {};
  try {
    return JSON.parse(readFileSync(f, 'utf8'));
  } catch {
    return {};
  }
}

export const BASE_AUDIOS =
  process.env.NEXT_PUBLIC_AUDIOS_URL || 'https://malewaf-fac.sfo3.cdn.digitaloceanspaces.com/lobinayo/';

/** Les textes dont la voix est en preparation (corpus/tts/lecons/integrer.py) : annonces « a venir ». */
const cacheAVenir = new Map();
function lireAVenir(cle) {
  if (!cacheAVenir.has(cle)) {
    const f = join(DOSSIER, cle, 'a-venir.json');
    let s = new Set();
    try { if (existsSync(f)) s = new Set(JSON.parse(readFileSync(f, 'utf8'))); } catch { /* fichier abime : rien a annoncer */ }
    cacheAVenir.set(cle, s);
  }
  return cacheAVenir.get(cle);
}

/**
 * Ne garde du manifeste que les textes demandes, avec leur adresse complete.
 * Un texte dont la voix est en preparation vaut null : le site l'annonce sans bouton.
 */
export function audiosPour(cle, textes) {
  const tous = lireAudios(cle);
  const aVenir = lireAVenir(cle);
  const r = {};
  for (const t of textes) {
    if (!t) continue;
    if (tous[t]) r[t] = BASE_AUDIOS + tous[t];
    else if (aVenir.has(t)) r[t] = null;
  }
  return r;
}

/** Toutes les lecons d'un cours, a plat, dans l'ordre du chemin. */
export function leconsAPlat(cours) {
  return cours.unites.flatMap((u, iu) => u.lecons.map((l, il) => ({ ...l, unite: u.id, iu, il })));
}

/** Les mots introduits jusqu'a cette lecon incluse (pour les intrus et les tuiles). */
export function motsConnusJusqua(cours, leconId) {
  const ids = [];
  for (const l of leconsAPlat(cours)) {
    ids.push(...(l.nouveaux ?? []));
    if (l.id === leconId) break;
  }
  const lex = new Map(cours.lexique.map((m) => [m.id, m]));
  return ids.map((id) => lex.get(id)).filter(Boolean);
}

/** Les phrases vues jusqu'a cette lecon (pour les tuiles intruses). */
export function phrasesJusqua(cours, leconId) {
  const r = [];
  for (const l of leconsAPlat(cours)) {
    r.push(...(l.phrases ?? []));
    if (l.id === leconId) break;
  }
  return r;
}

/** Tous les textes d'une lecon qui peuvent avoir une voix. */
export function textesDeLecon(cours, lecon) {
  const lex = new Map(cours.lexique.map((m) => [m.id, m]));
  const t = [];
  for (const id of lecon.nouveaux ?? []) {
    const m = lex.get(id);
    if (m) t.push(m.mot, m.exemple?.texte);
  }
  for (const p of lecon.phrases ?? []) t.push(p.texte);
  for (const r of lecon.dialogue?.repliques ?? []) t.push(r.texte);
  for (const r of lecon.scene?.echange ?? []) t.push(r.texte);
  for (const x of lecon.situations ?? []) t.push(...x.options);
  return [...new Set(t.filter(Boolean))];
}

/**
 * LE DICTIONNAIRE d'une langue : les mots du cours d'abord (relus avec le
 * cours, et relies a leur lecon), puis ceux du dictionnaire libre
 * (Wiktionnaire, etc. : src/lib/langues/<cle>/dictionnaire.json, construit par
 * outils/dictionnaires/). Un meme mot n'apparait qu'une fois ; le cours gagne.
 * Renvoie { entrees, credits } ou null si la langue n'a pas de dictionnaire.
 */
const memoireDico = new Map();
export function lireDictionnaire(cle) {
  if (memoireDico.has(cle)) return memoireDico.get(cle);
  const cours = lireCours(cle);
  const f = join(DOSSIER, cle, 'dictionnaire.json');
  let dico = null;
  if (cours && existsSync(f)) {
    try {
      dico = corriger(JSON.parse(readFileSync(f, 'utf8')), cle, 'dictionnaire');
    } catch {
      dico = null;
    }
  }
  if (!dico) {
    memoireDico.set(cle, null);
    return null;
  }
  const ou = new Map();
  for (const l of leconsAPlat(cours)) for (const id of l.nouveaux ?? []) ou.set(id, l.id);
  const vus = new Set();
  const entrees = [];
  for (const m of cours.lexique) {
    const k = normaliser(m.mot);
    if (vus.has(k)) continue;
    vus.add(k);
    entrees.push({ mot: m.mot, sens: [m.fr, ...(m.autresFr ?? [])], nature: m.nature, pluriel: m.pluriel ?? null, exemple: m.exemple ?? null, source: 'cours', lecon: ou.get(m.id) ?? null, standard: m.standard ?? null });
  }
  // Les mots du cours encore incertains : sortis des lecons, gardes ici avec
  // « sens a confirmer » (ni lecon, ni exemple : l'exemple n'est pas relu non plus).
  for (const m of cours.motsEnAttente ?? []) {
    const k = normaliser(m.mot);
    if (vus.has(k)) continue;
    vus.add(k);
    entrees.push({ mot: m.mot, sens: [m.fr, ...(m.autresFr ?? [])], nature: m.nature, pluriel: m.pluriel ?? null, exemple: null, source: 'cours', lecon: null, aVerifier: true, standard: m.standard ?? null });
  }
  for (const e of dico.entrees ?? []) {
    const k = normaliser(e.mot) + (e.variete && e.variete !== 'les deux' ? `|${e.variete}` : '');
    if (!k || vus.has(k) || !e.sens?.length) continue;
    vus.add(k);
    // Deux formes d'exemple : { texte, fr } (Wiktionary) ou une chaine et sa
    // traduction a part, « exempleFr » (mots du programme national, contrat §11).
    const exemple = typeof e.exemple === 'string' ? { texte: e.exemple, fr: e.exempleFr ?? null } : e.exemple ?? null;
    entrees.push({ mot: e.mot, sens: e.sens, nature: e.nature ?? null, pluriel: e.pluriel ?? null, exemple, source: e.source, lien: e.lien ?? null, traduitDe: e.traduitDe ?? null, variete: e.variete ?? null, aVerifier: e.aVerifier ?? false, standard: e.standard ?? null });
  }
  entrees.sort((a, b) => cleTri(a.mot).localeCompare(cleTri(b.mot), 'fr'));
  const r = { entrees, credits: dico.credits ?? [] };
  memoireDico.set(cle, r);
  return r;
}

// Les radicaux verbaux s'ecrivent avec un tiret (-linga, -soma) : on les range a leur lettre.
const cleTri = (mot) => normaliser(mot).replace(/^[\s'-]+/, '');

/** La premiere lettre d'un mot, pour ranger le dictionnaire (a-z, sinon « autres »). */
export function lettreDe(mot) {
  const c = cleTri(mot).charAt(0);
  return /[a-z]/.test(c) ? c : 'autres';
}

function lireJson(cle, nom) {
  const f = join(DOSSIER, cle, nom);
  if (!existsSync(f)) return null;
  try {
    return corriger(JSON.parse(readFileSync(f, 'utf8')), cle, nom.replace(/\.json$/, ''));
  } catch {
    return null;
  }
}

/** Les conversations a jouer d'une langue (conversations.json), ou []. */
export function lireConversations(cle) {
  return conversationsPubliees(lireJson(cle, 'conversations.json')?.conversations ?? []);
}

/**
 * Les chansons d'une langue (chansons.json), ou [].
 * Comme les proverbes : un chant traditionnel dont les paroles sont douteuses
 * (« aVerifier ») attend la relecture d'un locuteur avant d'etre publie. Des
 * paroles ecorchees, sur un chant que tout le monde connait, se remarqueraient.
 */
export function lireChansons(cle) {
  return (lireJson(cle, 'chansons.json')?.chansons ?? []).filter((c) => !(c.genre === 'traditionnelle' && c.aVerifier));
}

/**
 * LIRE ET ECRIRE : le parcours de lecture d'une langue (lecture.json, contrat
 * LECTURE.md), corrections publiees comprises, ou null.
 */
export function lireLecture(cle) {
  const l = lecturePubliee(lireJson(cle, 'lecture.json'));
  return l && Array.isArray(l.etapes) && l.etapes.length ? l : null;
}

/**
 * L’HISTOIRE d’une langue et de son peuple (histoire.json) : { chapeau, parties: [{ cle, titre, sections }], sections (toutes, a plat) : [{ titre,
 * paragraphes }], reperes: [{ date, texte }], sources: [texte] }, ou null.
 * N'y entre que ce que les sources etablissent (verifie le 28 decembre 2026).
 */
export function lireHistoire(cle) {
  const h = lireJson(cle, 'histoire.json');
  return h && Array.isArray(h.sections) && h.sections.length ? h : null;
}

/** Les ouvrages qui ont servi a verifier les conversations (conversations.json, « sources »). */
export function lireSourcesConversations(cle) {
  const s = lireJson(cle, 'conversations.json')?.sources;
  return Array.isArray(s) ? s : [];
}
