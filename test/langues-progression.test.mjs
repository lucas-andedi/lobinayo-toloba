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
