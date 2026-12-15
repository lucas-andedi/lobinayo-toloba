import test from 'node:test';
import assert from 'node:assert/strict';
import { serie, terminer, motsDuJour } from '../src/lib/langues/progression.js';

const e = (jours) => ({ v: 1, objectif: 30, jours: Object.fromEntries(jours.map((j) => [j, 10])), lecons: {}, mots: {} });

test('serie simple et pardon d’un jour', () => {
  assert.equal(serie(e(['2026-12-07', '2026-12-08', '2026-12-09']), '2026-12-09').jours, 3);
  // hier pas encore fait aujourd'hui : la serie tient
  assert.equal(serie(e(['2026-12-07', '2026-12-08']), '2026-12-09').jours, 2);
  // un trou le 5 : pardonne
  const s = serie(e(['2026-12-03', '2026-12-04', '2026-12-06', '2026-12-07']), '2026-12-07');
  assert.equal(s.jours, 4);
  assert.equal(s.pardonnes, 1);
  // deux trous de suite : coupe
  assert.equal(serie(e(['2026-12-01', '2026-12-04', '2026-12-05']), '2026-12-05').jours, 2);
});

test('revision espacee', () => {
  let x = e([]);
  x = terminer(x, { langue: 'lingala', lecon: 'u01-l1', gagnes: 10, precision: 1, resultats: { mbote: true, tata: false } }, '2026-12-09');
  assert.equal(x.mots['lingala/mbote'].p, '2026-12-10');
  assert.equal(x.mots['lingala/tata'].b, 1);
  assert.deepEqual(motsDuJour(x, 'lingala', '2026-12-09'), []);
  assert.equal(motsDuJour(x, 'lingala', '2026-12-10').length, 2);
  x = terminer(x, { langue: 'lingala', gagnes: 5, precision: 1, resultats: { mbote: true } }, '2026-12-10');
  assert.equal(x.mots['lingala/mbote'].p, '2026-12-13');
});

test('fusion de deux appareils', async () => {
  const { fusionner, estVide } = await import('../src/lib/langues/progression.js');
  const a = { v: 1, objectif: 30, jours: { '2026-12-14': 20, '2026-12-15': 10 }, lecons: { 'lingala/u01-l1': { fois: 1, meilleure: 0.8, date: '2026-12-14' } }, mots: { 'lingala/mbote': { b: 2, vu: 2, rate: 0, p: '2026-12-17' } } };
  const b = { v: 1, objectif: 50, jours: { '2026-12-15': 30, '2026-12-13': 10 }, lecons: { 'lingala/u01-l1': { fois: 2, meilleure: 0.7, date: '2026-12-15' } }, mots: { 'lingala/mbote': { b: 1, vu: 1, rate: 1, p: '2026-12-16' }, 'lingala/tata': { b: 1, vu: 1, rate: 0, p: '2026-12-16' } } };
  const f = fusionner(a, b);
  assert.deepEqual(f.jours, { '2026-12-13': 10, '2026-12-14': 20, '2026-12-15': 30 });
  assert.deepEqual(f.lecons['lingala/u01-l1'], { fois: 2, meilleure: 0.8, date: '2026-12-15' });
  assert.equal(f.mots['lingala/mbote'].vu, 2);
  assert.ok(f.mots['lingala/tata']);
  assert.equal(f.objectif, 50);
  // La fusion est stable : refusionner ne change rien.
  assert.deepEqual(fusionner(f, b), f);
  assert.equal(estVide({ jours: {}, lecons: {}, mots: {} }), true);
  assert.equal(estVide(a), false);
});
