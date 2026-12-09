import { writeFileSync, mkdirSync } from 'node:fs';
import { base } from './base.mjs';
import { fiches } from './fiches.mjs';
import { u01, u02 } from './u01-02.mjs';
import { u03, u04 } from './u03-04.mjs';
import { u05, u06 } from './u05-06.mjs';
import { u07, u08 } from './u07-08.mjs';
import { u09, u10 } from './u09-10.mjs';

const lexique = [];
const unites = [u01, u02, u03, u04, u05, u06, u07, u08, u09, u10].map((u) => ({
  id: u.id, titre: u.titre, objectif: u.objectif, grammaire: u.grammaire, culture: u.culture,
  lecons: u.lecons.map((l) => {
    const { lex = [], ...reste } = l;
    lexique.push(...lex);
    const o = { id: reste.id, titre: reste.titre, type: reste.type, nouveaux: lex.map((m) => m.id) };
    if (reste.phrases) o.phrases = reste.phrases;
    if (reste.fiche) o.fiche = reste.fiche;
    if (reste.dialogue) o.dialogue = reste.dialogue;
    o.exercices = reste.exercices ?? [];
    return o;
  })
}));
const { proverbes, ...tete } = base;
const cours = { ...tete, unites, lexique, grammaire: fiches, proverbes };
const out = process.argv[2];
mkdirSync(out.replace(/\/[^/]+$/, ''), { recursive: true });
writeFileSync(out, JSON.stringify(cours, null, 2) + '\n');
console.log('écrit', out, lexique.length, 'mots');
