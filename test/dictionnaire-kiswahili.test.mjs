// node --test test/dictionnaire-kiswahili.test.mjs
// Le dictionnaire kiswahili et ses mots du programme national (CONTRAT-LANGUES.md §6 et §11,
// kiswahili/ORTHOGRAPHE.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normaliser } from '../src/lib/langues/exercices.js';

const dico = JSON.parse(readFileSync(new URL('../src/lib/langues/kiswahili/dictionnaire.json', import.meta.url), 'utf8'));
const pn = dico.entrees.filter((e) => e.source === 'programme-national');
const NATURES = new Set(['nom', 'verbe', 'adjectif', 'adverbe', 'pronom', 'nombre', 'interjection', 'expression', 'mot-outil']);

test('chaque entrée a mot, sens, nature et source', () => {
  assert.equal(dico.langue, 'kiswahili');
  for (const e of dico.entrees) {
    assert.ok(typeof e.mot === 'string' && e.mot.trim(), JSON.stringify(e));
    assert.ok(Array.isArray(e.sens) && e.sens.length && e.sens.every((s) => typeof s === 'string' && s.trim()), e.mot);
    assert.ok(typeof e.source === 'string' && e.source, e.mot);
  }
});

test('les mots du programme national suivent le §11', () => {
  assert.ok(pn.length > 150, `seulement ${pn.length} mots du programme national`);
  assert.ok(
    dico.credits.some((c) => /Ministère de l'Éducation nationale/.test(c.texte) && /kiswahili/.test(c.texte) && c.licence === null && c.lien === null),
    'crédit du ministère',
  );
  const vus = new Set();
  for (const e of pn) {
    assert.ok(NATURES.has(e.nature), `${e.mot} : nature ${e.nature}`);
    assert.equal(e.lien, null, e.mot);
    assert.ok(e.sens.length >= 1 && e.sens.length <= 3, `${e.mot} : 1 à 3 sens`);
    if (e.nature === 'verbe') assert.match(e.mot, /^ku/, `${e.mot} : un verbe s'écrit à l'infinitif`);
    if (e.pluriel) assert.equal(e.nature, 'nom', `${e.mot} : pluriel hors nom`);
    if (e.exemple) assert.ok(typeof e.exemple === 'string' && typeof e.exempleFr === 'string' && e.exempleFr.trim(), `${e.mot} : exemple sans traduction`);
    assert.equal(Boolean(e.exemple), Boolean(e.exempleFr), e.mot);
    if ('standard' in e) assert.ok(e.standard && normaliser(e.standard) !== normaliser(e.mot), `${e.mot} : standard vide ou identique`);
    if ('aVerifier' in e) assert.equal(e.aVerifier, true, e.mot);
    assert.ok(!vus.has(normaliser(e.mot)), `${e.mot} en double`);
    vus.add(normaliser(e.mot));
  }
});

// ORTHOGRAPHE.md §1 : c et non ch, s, z, g pour th, dh, gh, ng sans apostrophe.
test('programme national : aucun ch, th, dh, gh ni ng\' dans les mots', () => {
  const fautes = pn
    .filter((e) => /ch|th|dh|gh|ng['’]/i.test(`${e.mot} ${e.pluriel ?? ''} ${e.exemple ?? ''}`))
    .map((e) => e.mot);
  assert.deepEqual(fautes, []);
});

// L'administration corrige les entrées par leur indice : les mots ajoutés viennent après les autres
// (ceux du programme national, puis ceux du corpus, §14).
test('les mots du programme national et du corpus sont à la fin du tableau', () => {
  const premier = dico.entrees.findIndex((e) => e.source === 'programme-national');
  assert.ok(premier > 0);
  assert.ok(dico.entrees.slice(premier).every((e) => e.source === 'programme-national' || e.source === 'corpus'));
});

// Le lexique du cours n'est pas contrôlé ici : il grandit avec les unités, et un
// mot du cours gagne de toute façon sur celui du dictionnaire (lireDictionnaire).
test('pas de mot du programme national déjà donné par le dictionnaire (forme du programme ou standard)', () => {
  const deja = new Set();
  for (const e of dico.entrees.filter((x) => x.source !== 'programme-national')) {
    for (const f of [e.mot, e.standard]) {
      if (!f) continue;
      deja.add(normaliser(f));
      // les verbes du Wiktionary s'écrivent par leur radical (-soma) : kusoma est le même mot
      if (f.startsWith('-') && e.nature === 'verbe') deja.add(normaliser(`ku${f.slice(1)}`));
    }
  }
  const doublons = pn.filter((e) => deja.has(normaliser(e.mot))).map((e) => e.mot);
  assert.deepEqual(doublons, []);
});
