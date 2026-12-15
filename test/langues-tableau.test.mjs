import test from 'node:test';
import assert from 'node:assert/strict';
import { chiffresTableau } from '../src/lib/langues/tableau.js';

const langues = [
  { cle: 'lingala', nom: 'Lingala', couleur: '#AE4527', lecons: [
    { id: 'u01-l1', titre: 'Mbote !', unite: 'u01', uniteTitre: 'Saluer' },
    { id: 'u01-l2', titre: 'Sango nini ?', unite: 'u01', uniteTitre: 'Saluer' },
    { id: 'u02-l1', titre: 'Ma famille', unite: 'u02', uniteTitre: 'La famille' },
  ] },
  { cle: 'tshiluba', nom: 'Tshiluba', couleur: '#2F5A6E', lecons: [
    { id: 'u01-l1', titre: 'Moyo !', unite: 'u01', uniteTitre: 'Saluer' },
  ] },
];

test('tableau vide : rien de fait', () => {
  const c = chiffresTableau({ v: 1, objectif: 30, jours: {}, lecons: {}, mots: {} }, langues, '2026-12-15');
  assert.equal(c.vide, true);
  assert.equal(c.leconsTotal, 4);
  assert.equal(c.parLangue[0].prochaine.id, 'u01-l1');
  assert.equal(c.parLangue[0].commencee, false);
  assert.equal(c.activite.length, 30);
  assert.equal(c.activite[29].jour, '2026-12-15');
  assert.equal(c.precision, null);
});

test('tableau d’un apprenant en cours', () => {
  const etat = {
    v: 1,
    objectif: 30,
    jours: { '2026-12-14': 20, '2026-12-15': 15 },
    lecons: {
      'lingala/u01-l1': { fois: 2, meilleure: 0.8, date: '2026-12-14' },
      'lingala/u01-l2': { fois: 1, meilleure: 1, date: '2026-12-15' },
    },
    mots: {
      'lingala/mbote': { b: 4, vu: 4, rate: 0, p: '2026-12-30' },
      'lingala/tata': { b: 1, vu: 1, rate: 1, p: '2026-12-15' },
    },
  };
  const c = chiffresTableau(etat, langues, '2026-12-15');
  assert.equal(c.vide, false);
  assert.equal(c.points, 35);
  assert.equal(c.pointsJour, 15);
  assert.equal(c.objectifPct, 50);
  assert.equal(c.serie.jours, 2);
  assert.equal(c.leconsFaites, 2);
  assert.equal(c.motsAppris, 2);
  assert.equal(c.motsAncres, 1);
  assert.equal(c.revisionsDues, 1);
  assert.equal(c.precision, 90);
  assert.equal(c.joursActifs, 2);
  const l = c.parLangue[0];
  assert.equal(l.faites, 2);
  assert.equal(l.pct, 67);
  assert.equal(l.prochaine.id, 'u02-l1');
  assert.equal(l.uniteEnCours, 'La famille');
  assert.equal(l.dues, 1);
  assert.equal(c.parLangue[1].commencee, false);
  // Les dernieres lecons, de la plus recente a la plus ancienne.
  assert.deepEqual(c.dernieres.map((d) => d.id), ['u01-l2', 'u01-l1']);
  assert.equal(c.dernieres[0].titre, 'Sango nini ?');
  assert.equal(c.dernieres[0].meilleure, 100);
});
