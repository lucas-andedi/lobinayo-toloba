// node --test test/langues-traducteur.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';

import { analyser, ancreMot, indexerDictionnaire, indexerPhrases, lettreDuMot, motAMot, phraseDuCours, MAX_EXEMPLES, MAX_GLOSSAIRE } from '../src/lib/langues/traducteur.js';

// [mot, sens, nature, source, lecon, variete, standard]
const dicoLn = indexerDictionnaire([
  ['mbote', 'bonjour ; salut', 'interjection', 'c', 'u01-l1', '', ''],
  ['matondo', 'merci', 'interjection', 'c', 'u01-l1', '', ''],
  ['matondo mingi', 'merci beaucoup', 'expression', 'c', 'u01-l2', '', ''],
  ['-linga', 'aimer ; vouloir', 'verbe', 'c', 'u02-l1', '', ''],
  ['mampa', 'le pain', 'nom', 'c', 'u03-l1', '', ''],
  ['mwana', 'enfant', 'nom', 'c', '', '', ''],
  ['tata', 'papa ; père', 'nom', 'c', '', '', ''],
  ['libanga', 'pierre', 'nom', 'p', '', '', ''],
], 'lingala');
const dicoSw = indexerDictionnaire([
  ['cakula', 'nourriture ; repas', 'nom', 'c', 'u02-l1', '', 'chakula'],
  ['mtoto', 'enfant', 'nom', 'c', '', '', ''],
  ['jambo', 'bonjour', 'interjection', 'c', '', '', ''],
], 'kiswahili');
const phrasesLn = indexerPhrases([
  ['Mbote, tata.', 'Bonjour, papa.'],
  ['Mbote, tata.', 'Bonjour, monsieur.'],
  ['Nalingi mampa.', 'Je veux du pain.'],
  ['Mwana azali kolia mampa.', 'L’enfant mange du pain.', 1],
  ['Matondo mingi, mama.', 'Merci beaucoup, maman.'],
  ['mbote', 'bonjour'],
], 'lingala');
const phrasesSw = indexerPhrases([
  ['Jambo, baba.', 'Bonjour, papa.'],
  ['Mtoto anakula cakula.', 'L’enfant mange la nourriture.'],
], 'kiswahili');

test('une phrase du cours repond, dans un sens ou dans l’autre', () => {
  assert.equal(phraseDuCours({ de: 'lingala', vers: 'francais', texte: 'mbote tata' }, { lingala: phrasesLn }).traduction, 'Bonjour, papa.');
  assert.deepEqual(phraseDuCours({ de: 'lingala', vers: 'francais', texte: 'Mbote, tata !' }, { lingala: phrasesLn }).variantes, ['Bonjour, monsieur.']);
  assert.equal(phraseDuCours({ de: 'francais', vers: 'lingala', texte: 'je veux du pain' }, { lingala: phrasesLn }).traduction, 'Nalingi mampa.');
  // Entre deux langues nationales : par le francais commun aux deux cours.
  assert.equal(phraseDuCours({ de: 'lingala', vers: 'kiswahili', texte: 'Mbote, tata.' }, { lingala: phrasesLn, kiswahili: phrasesSw }).traduction, 'Jambo, baba.');
  // Une phrase a relire le dit.
  assert.equal(phraseDuCours({ de: 'francais', vers: 'lingala', texte: "L'enfant mange du pain" }, { lingala: phrasesLn }).aVerifier, true);
  assert.equal(phraseDuCours({ de: 'francais', vers: 'lingala', texte: 'Il pleut.' }, { lingala: phrasesLn }), null);
});

test('le kiswahili tape dans la forme est-africaine rejoint le programme', () => {
  assert.equal(phraseDuCours({ de: 'kiswahili', vers: 'francais', texte: 'Mtoto anakula chakula' }, { kiswahili: phrasesSw }).traduction, 'L’enfant mange la nourriture.');
  const m = motAMot({ de: 'kiswahili', vers: 'francais', texte: 'chakula' }, { kiswahili: dicoSw });
  assert.equal(m[0].entrees[0].mot, 'cakula');
  assert.equal(m[0].forme, 'chakula');
});

test('le mot a mot : groupes, radicaux, sens inverse, entre deux langues', () => {
  const m = motAMot({ de: 'lingala', vers: 'francais', texte: 'Matondo mingi, mwana. Nalingi kolinga mwana.' }, { lingala: dicoLn });
  assert.deepEqual(m.map((x) => x.forme), ['matondo mingi', 'mwana', 'kolinga']);
  assert.equal(m[2].entrees[0].mot, '-linga');

  const inv = motAMot({ de: 'francais', vers: 'lingala', texte: "Le pain de l'enfant" }, { lingala: dicoLn });
  assert.deepEqual(inv.map((x) => [x.forme, x.entrees[0].mot]), [['le pain', 'mampa'], ['enfant', 'mwana']]);
  assert.ok(inv.every((x) => x.inverse));

  const entre = motAMot({ de: 'lingala', vers: 'kiswahili', texte: 'mwana' }, { lingala: dicoLn, kiswahili: dicoSw });
  assert.equal(entre[0].cible[0].mot, 'mtoto');
});

test('analyser : glossaire et exemples bornes, contexte des deux langues', () => {
  const a = analyser({ de: 'francais', vers: 'lingala', texte: "L'enfant veut du pain" }, { dicos: { lingala: dicoLn }, phrases: { lingala: phrasesLn } });
  assert.equal(a.cours, null);
  assert.ok(a.glossaire.some((g) => g.mot === 'mampa' && g.langue === 'lingala'));
  assert.ok(a.exemples.length > 0 && a.exemples.length <= MAX_EXEMPLES);
  assert.ok(a.exemples.some((x) => x.texte === 'Nalingi mampa.'));
  // Les paires d'un seul mot restent au glossaire.
  assert.ok(!a.exemples.some((x) => x.texte === 'mbote'));

  const b = analyser({ de: 'lingala', vers: 'kiswahili', texte: 'Mwana azali kolia' }, { dicos: { lingala: dicoLn, kiswahili: dicoSw }, phrases: { lingala: phrasesLn, kiswahili: phrasesSw } });
  assert.ok(b.glossaire.some((g) => g.langue === 'lingala') && b.glossaire.some((g) => g.langue === 'kiswahili'));
  assert.ok(b.exemples.some((x) => x.langue === 'lingala') && b.exemples.some((x) => x.langue === 'kiswahili'));

  const long = indexerDictionnaire(Array.from({ length: 200 }, (_, i) => [`m${i}`, `sens${i}`, '', 'c', '', '', '']), 'lingala');
  const c = analyser({ de: 'lingala', vers: 'francais', texte: Array.from({ length: 100 }, (_, i) => `m${i}`).join(' ') }, { dicos: { lingala: long } });
  assert.equal(c.glossaire.length, MAX_GLOSSAIRE);
});

test('les liens vers le dictionnaire', () => {
  assert.equal(lettreDuMot('-linga'), 'l');
  assert.equal(lettreDuMot('ɛlɔkɔ'), 'e');
  assert.equal(ancreMot('Matondo mingi'), 'm-matondo-mingi');
  assert.equal(ancreMot('-linga'), 'm-linga');
});
