// node --test test/langues-corrections.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { appliquerCorrections } from '../src/lib/langues/corrections.js';

const cours = () => ({
  unites: [
    { id: 'u01', lecons: [{ id: 'u01-l1', phrases: [{ texte: 'Mbote, tata.', fr: 'Bonjour, papa.' }, { texte: 'Mbote, mama.', fr: 'Bonjour, maman.' }] }, { id: 'u01-l2' }, { id: 'u01-l3' }] },
  ],
  proverbes: ['a', 'b', 'c', 'd'],
  presentation: 'texte',
});

test('remplace une valeur', () => {
  const c = appliquerCorrections(cours(), [{ langue: 'lingala', fichier: 'cours', chemin: 'unites/0/lecons/0/phrases/0/fr', valeur: 'Bonjour, papa !' }], { langue: 'lingala', fichier: 'cours' });
  assert.equal(c.unites[0].lecons[0].phrases[0].fr, 'Bonjour, papa !');
});

test('ignore les autres langues et fichiers', () => {
  const c = appliquerCorrections(cours(), [
    { langue: 'kiswahili', fichier: 'cours', chemin: 'presentation', valeur: 'X' },
    { langue: 'lingala', fichier: 'chansons', chemin: 'presentation', valeur: 'Y' },
  ], { langue: 'lingala', fichier: 'cours' });
  assert.equal(c.presentation, 'texte');
});

test('masques : indices d origine, du plus grand au plus petit', () => {
  const c = appliquerCorrections(cours(), [
    { langue: 'lingala', fichier: 'cours', chemin: 'proverbes/1', masque: true },
    { langue: 'lingala', fichier: 'cours', chemin: 'proverbes/3', masque: true },
    { langue: 'lingala', fichier: 'cours', chemin: 'unites/0/lecons/1', masque: true },
  ], { langue: 'lingala', fichier: 'cours' });
  assert.deepEqual(c.proverbes, ['a', 'c']);
  assert.deepEqual(c.unites[0].lecons.map((l) => l.id), ['u01-l1', 'u01-l3']);
});

test('les valeurs passent avant les masques (memes indices d origine)', () => {
  const c = appliquerCorrections(cours(), [
    { langue: 'lingala', fichier: 'cours', chemin: 'proverbes/0', masque: true },
    { langue: 'lingala', fichier: 'cours', chemin: 'proverbes/2', valeur: 'C' },
  ], { langue: 'lingala', fichier: 'cours' });
  assert.deepEqual(c.proverbes, ['b', 'C', 'd']);
});

test('masque une cle d objet ; chemin introuvable ignore', () => {
  const c = appliquerCorrections(cours(), [
    { langue: 'lingala', fichier: 'cours', chemin: 'presentation', masque: true },
    { langue: 'lingala', fichier: 'cours', chemin: 'unites/9/titre', valeur: 'X' },
    { langue: 'lingala', fichier: 'cours', chemin: 'proverbes/40', masque: true },
    { langue: 'lingala', fichier: 'cours', chemin: 'presentation/x/y', valeur: 'X' },
  ], { langue: 'lingala', fichier: 'cours' });
  assert.equal('presentation' in c, false);
  assert.equal(c.unites.length, 1);
  assert.equal(c.proverbes.length, 4);
});

test('liste vide ou absente : objet intact', () => {
  const o = cours();
  assert.equal(appliquerCorrections(o, []), o);
  assert.equal(appliquerCorrections(o, null), o);
});
