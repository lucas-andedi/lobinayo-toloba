// node --test test/langues-exercices.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { construireLecon, construireRevision, corrigerTexte, corrigerTuiles, exerciceTuiles, normaliser, tuilesDe } from '../src/lib/langues/exercices.js';

let graine = 7;
const alea = () => { graine = (graine * 16807) % 2147483647; return graine / 2147483647; };
const mot = (id, m, fr, nature = 'nom') => ({ id, mot: m, fr, nature });
const connus = [mot('mbote', 'mbote', 'bonjour', 'interjection'), mot('tata', 'tata', 'papa'), mot('mama', 'mama', 'maman'),
  mot('malamu', 'malamu', 'bien', 'adverbe'), mot('matondo', 'matondo', 'merci', 'interjection'), mot('ndeko', 'ndeko', 'frère'), mot('mwana', 'mwana', 'enfant')];
const phrases = [{ texte: 'Mbote, tata.', fr: 'Bonjour, papa.' }, { texte: 'Mbote, mama.', fr: 'Bonjour, maman.', variantesFr: ['Bonjour, madame.'] }, { texte: 'Matondo mingi.', fr: 'Merci beaucoup.' }];

test('normaliser et tuiles', () => {
  assert.equal(normaliser('  Bonjour, Papa ! '), 'bonjour papa');
  assert.deepEqual(tuilesDe('Mbote, tata.'), ['Mbote', 'tata']);
});

test('lecon de vocabulaire', () => {
  const items = construireLecon({ lecon: { id: 'u01-l1', type: 'vocabulaire', phrases, exercices: [] }, nouveaux: connus.slice(0, 5), connus, autresPhrases: [] }, alea);
  const types = items.map((x) => x.type);
  assert.equal(types.filter((t) => t === 'decouverte').length, 5);
  assert.ok(types.includes('paires'));
  assert.equal(types.filter((t) => t === 'tuiles').length, 3);
  for (const x of items.filter((i) => i.options)) {
    assert.equal(new Set(x.options).size, x.options.length, 'options distinctes');
    assert.ok(x.reponse >= 0 && x.reponse < x.options.length);
  }
  for (const x of items.filter((i) => i.type === 'tuiles')) {
    const bonnes = tuilesDe(x.attendues[0]);
    const dispo = x.tuiles.map((t) => t.m);
    for (const b of bonnes) assert.ok(dispo.includes(b), `tuile ${b} presente`);
    assert.ok(corrigerTuiles(bonnes, x.attendues));
  }
});

test('variantes acceptees en tuiles', () => {
  const x = exerciceTuiles(phrases[1], 'versFr', phrases, alea);
  assert.ok(corrigerTuiles(['Bonjour', 'madame'], x.attendues));
  assert.ok(!corrigerTuiles(['madame', 'Bonjour'], x.attendues));
});

test('ecrire pardonne une faute de frappe', () => {
  assert.deepEqual(corrigerTexte('matondo', ['matondo']), { juste: true, presque: false });
  assert.deepEqual(corrigerTexte('matndo', ['matondo']), { juste: true, presque: true });
  assert.equal(corrigerTexte('mama', ['tata']).juste, false);
});

test('grammaire et dialogue', () => {
  const ex = [{ type: 'choix', consigne: '?', options: ['a', 'b'], reponse: 0, explication: 'x' }];
  const g = construireLecon({ lecon: { id: 'u01-l3', type: 'grammaire', fiche: { id: 'g-x' }, phrases, exercices: ex }, nouveaux: [], connus, autresPhrases: [] }, alea);
  assert.equal(g[0].type, 'fiche');
  const d = construireLecon({ lecon: { id: 'u01-l4', type: 'dialogue', dialogue: { repliques: [{ qui: 'A', texte: 'Mbote, tata.', fr: 'Bonjour.' }] }, exercices: ex }, nouveaux: [], connus, autresPhrases: phrases }, alea);
  assert.equal(d[0].type, 'dialogue');
  assert.equal(d[1].type, 'choix');
});

test('revision', () => {
  const r = construireRevision(connus.slice(0, 6), connus, {}, alea);
  assert.ok(r.some((x) => x.type === 'paires'));
  assert.ok(r.every((x) => x.cle));
});

test('version 2 : scene, situations, images', async () => {
  const { exerciceImage } = await import('../src/lib/langues/exercices.js');
  const mots = [
    { id: 'tomate', mot: 'tomati', fr: 'tomate', nature: 'nom', image: 'tomate' },
    { id: 'oignon', mot: 'litungulu', fr: 'oignon', nature: 'nom', image: 'oignon' },
    { id: 'pain', mot: 'mampa', fr: 'pain', nature: 'nom', image: 'pain' },
    { id: 'eau', mot: 'mai', fr: 'eau', nature: 'nom', image: 'eau' },
    { id: 'merci', mot: 'matondi', fr: 'merci', nature: 'interjection' },
  ];
  const img = exerciceImage(mots[0], mots, alea);
  assert.equal(img.type, 'image');
  assert.equal(img.options[img.reponse].image, 'tomate');
  assert.equal(new Set(img.options.map((o) => o.image)).size, img.options.length);
  assert.equal(exerciceImage(mots[4], mots, alea), null);
  const lecon = {
    id: 'u05-l1', type: 'vocabulaire', phrases,
    scene: { decor: 'marche', recit: 'Au marché.' },
    situations: [{ situation: 'Tu dis merci.', options: ['matondi', 'mbote'], reponse: 0, explication: 'x' }],
    exercices: [],
  };
  const items = construireLecon({ lecon, nouveaux: mots.slice(0, 4), connus: mots, autresPhrases: [] }, alea);
  assert.equal(items[0].type, 'scene');
  const sit = items.find((x) => x.type === 'situation');
  assert.equal(sit.options[sit.reponse], 'matondi');
  assert.ok(items.some((x) => x.type === 'image'));
});
