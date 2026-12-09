#!/usr/bin/env node
// Toloba. Extrait d'un dump complet wiktextract (kaikki.org) ce qui sert aux
// dictionnaires : (1) les entrees des langues cibles, (2) les traductions vers
// ces langues trouvees dans les articles des autres langues.
//
//   node outils/dictionnaires/extraire.mjs <raw-wiktextract-data.jsonl.gz> <dossier-sortie>
//
// Ecrit <dossier-sortie>/entrees-cibles.jsonl et traductions-cibles.tsv
// (colonnes : langue cible, langue de l'article, mot de l'article, nature,
// sens, traduction). Lit le dump en flux : la memoire reste faible.

import { createReadStream, createWriteStream, mkdirSync, writeFileSync } from 'node:fs';
import { createGunzip } from 'node:zlib';
import { createInterface } from 'node:readline';
import { join } from 'node:path';

const CIBLES = new Set(['ln', 'sw', 'swh', 'swc', 'kg', 'kng', 'ktu', 'lua', 'lu', 'ldi', 'kwy', 'mkw']);

const [entree, sortie] = process.argv.slice(2);
if (!entree || !sortie) {
  console.error('usage : extraire.mjs <dump.jsonl[.gz]> <dossier-sortie>');
  process.exit(2);
}
mkdirSync(sortie, { recursive: true });

let flux = createReadStream(entree);
if (entree.endsWith('.gz')) flux = flux.pipe(createGunzip());
const lignes = createInterface({ input: flux, crlfDelay: Infinity });
const fe = createWriteStream(join(sortie, 'entrees-cibles.jsonl'));
const ft = createWriteStream(join(sortie, 'traductions-cibles.tsv'));
const propre = (s) => String(s ?? '').replace(/[\t\r\n]+/g, ' ');

let n = 0;
const nEnt = {};
const nTr = {};
for await (const ligne of lignes) {
  n++;
  let d;
  try {
    d = JSON.parse(ligne);
  } catch {
    continue;
  }
  if (CIBLES.has(d.lang_code)) {
    nEnt[d.lang_code] = (nEnt[d.lang_code] || 0) + 1;
    fe.write(ligne + '\n');
  }
  const trs = [...(d.translations || [])];
  for (const s of d.senses || []) trs.push(...(s.translations || []));
  for (const t of trs) {
    const c = t.lang_code || t.code;
    if (CIBLES.has(c) && t.word) {
      nTr[c] = (nTr[c] || 0) + 1;
      ft.write([c, d.lang_code, d.word, d.pos, t.sense, t.word].map(propre).join('\t') + '\n');
    }
  }
}
fe.end();
ft.end();
writeFileSync(
  join(sortie, 'comptes.txt'),
  `lignes lues: ${n}\nentrees par langue: ${JSON.stringify(nEnt)}\ntraductions par langue: ${JSON.stringify(nTr)}\n`,
);
console.log(`${n} lignes lues`, nEnt, nTr);
