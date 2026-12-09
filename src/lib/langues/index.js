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

export { LANGUES, RACINE_LANGUES } from './langues';

// LANGUES_DOSSIER : pour essayer un cours d'ailleurs (tests, brouillons).
const DOSSIER = process.env.LANGUES_DOSSIER || join(process.cwd(), 'src', 'lib', 'langues');
const memoire = new Map();

/** Le cours complet d'une langue, ou null s'il n'existe pas encore. */
export function lireCours(cle) {
  if (memoire.has(cle)) return memoire.get(cle);
  const meta = LANGUES.find((l) => l.cle === cle);
  const f = join(DOSSIER, cle, 'cours.json');
  let cours = null;
  if (meta && existsSync(f)) {
    try {
      cours = { ...JSON.parse(readFileSync(f, 'utf8')), meta };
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

/** Ne garde du manifeste que les textes demandes, avec leur adresse complete. */
export function audiosPour(cle, textes) {
  const tous = lireAudios(cle);
  const r = {};
  for (const t of textes) if (t && tous[t]) r[t] = BASE_AUDIOS + tous[t];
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
  return [...new Set(t.filter(Boolean))];
}
