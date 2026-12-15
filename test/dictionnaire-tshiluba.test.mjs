// node --test test/dictionnaire-tshiluba.test.mjs
// Le dictionnaire ciluba et ses mots du programme national (CONTRAT-LANGUES.md §6 et §11).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normaliser } from '../src/lib/langues/exercices.js';

const lire = (f) => JSON.parse(readFileSync(new URL(`../src/lib/langues/tshiluba/${f}`, import.meta.url), 'utf8'));
const dico = lire('dictionnaire.json');
const pn = dico.entrees.filter((e) => e.source === 'programme-national');
const NATURES = new Set(['nom', 'verbe', 'adjectif', 'adverbe', 'pronom', 'nombre', 'interjection', 'expression', 'mot-outil']);
const cle = (m) => normaliser(m).replace(/tsh/g, 'c').replace(/^-+/, '');

test('chaque entrée a mot, sens, nature et source', () => {
  assert.equal(dico.langue, 'tshiluba');
  for (const e of dico.entrees) {
    assert.ok(typeof e.mot === 'string' && e.mot.trim(), JSON.stringify(e));
    assert.ok(Array.isArray(e.sens) && e.sens.length && e.sens.every((s) => typeof s === 'string' && s.trim()), e.mot);
    assert.ok(typeof e.nature === 'string' && e.nature, e.mot);
    assert.ok(typeof e.source === 'string' && e.source, e.mot);
  }
});

test('les mots du programme national suivent le §11', () => {
  assert.ok(pn.length > 500, `seulement ${pn.length} mots du programme national`);
  assert.ok(dico.credits.some((c) => /Ministère de l'Éducation nationale/.test(c.texte) && /ciluba/.test(c.texte)), 'crédit du ministère');
  const vus = new Set();
  for (const e of pn) {
    assert.ok(NATURES.has(e.nature), `${e.mot} : nature ${e.nature}`);
    assert.equal(e.lien, null, e.mot);
    assert.ok(e.sens.length <= 3, `${e.mot} : plus de 3 sens`);
    assert.ok(!/tsh/i.test(`${e.mot} ${e.pluriel ?? ''} ${e.exemple ?? ''}`), `${e.mot} : « tsh » au lieu de « c »`);
    if (e.pluriel) assert.equal(e.nature, 'nom', `${e.mot} : pluriel hors nom`);
    if (e.exemple) assert.ok(typeof e.exemple === 'string' && typeof e.exempleFr === 'string' && e.exempleFr.trim(), `${e.mot} : exemple sans traduction`);
    if ('aVerifier' in e) assert.equal(e.aVerifier, true, e.mot);
    assert.ok(!vus.has(cle(e.mot)), `${e.mot} en double`);
    vus.add(cle(e.mot));
  }
});

// Le lexique du cours n'est pas contrôlé ici : il grandit avec les unités, et un
// mot du cours gagne de toute façon sur celui du dictionnaire (lireDictionnaire).
test('pas de mot du programme national déjà donné par le dictionnaire', () => {
  const deja = new Set(dico.entrees.filter((e) => e.source !== 'programme-national').map((e) => cle(e.mot)));
  const doublons = pn.filter((e) => deja.has(cle(e.mot))).map((e) => e.mot);
  assert.deepEqual(doublons, []);
});
