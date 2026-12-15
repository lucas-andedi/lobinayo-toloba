// node --test test/dictionnaire-lingala.test.mjs
// Le dictionnaire lingala : forme des entrées, et celles du programme national (CONTRAT-LANGUES §11).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { normaliser } from '../src/lib/langues/exercices.js';

const d = JSON.parse(readFileSync(new URL('../src/lib/langues/lingala/dictionnaire.json', import.meta.url), 'utf8'));
const pn = d.entrees.filter((e) => e.source === 'programme-national');

test('chaque entrée a mot, sens, nature et source', () => {
  for (const e of d.entrees) {
    assert.ok(e.mot && typeof e.mot === 'string', JSON.stringify(e));
    assert.ok(Array.isArray(e.sens) && e.sens.length && e.sens.every((s) => typeof s === 'string' && s), e.mot);
    assert.ok(e.nature, e.mot);
    assert.ok(e.source, e.mot);
  }
});

test('programme national : crédit, lien nul, 1 à 3 sens, exemple traduit', () => {
  assert.ok(pn.length > 0);
  assert.ok(d.credits.some((c) => c.source === 'Programme national (RD Congo)'));
  for (const e of pn) {
    assert.equal(e.lien, null, e.mot);
    assert.ok(e.sens.length >= 1 && e.sens.length <= 3, e.mot);
    assert.equal(Boolean(e.exemple), Boolean(e.exempleFr), e.mot);
    if (e.nature === 'verbe') assert.match(e.mot, /^ko/, `${e.mot} : un verbe s'écrit à l'infinitif`);
    if ('aVerifier' in e) assert.equal(e.aVerifier, true, e.mot);
  }
});

test('programme national : aucun mot déjà présent (sans tons, ɛ = e, ɔ = o)', () => {
  const autres = new Set(d.entrees.filter((e) => e.source !== 'programme-national').map((e) => normaliser(e.mot).replace(/^-+/, '')));
  const vus = new Set();
  for (const e of pn) {
    const k = normaliser(e.mot);
    assert.ok(!autres.has(k), `${e.mot} est déjà au dictionnaire`);
    assert.ok(!vus.has(k), `${e.mot} en double`);
    vus.add(k);
  }
});

test('ordre de tri de outils/dictionnaires/construire.mjs', () => {
  const sansTons = (s) => String(s).normalize('NFC').replace(/\s+/g, ' ').trim().normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC').toLowerCase();
  const k = (m) => sansTons(m).replace(/^-/, '');
  for (let i = 1; i < d.entrees.length; i++) {
    const a = d.entrees[i - 1].mot;
    const b = d.entrees[i].mot;
    assert.ok(k(a).localeCompare(k(b), 'fr') < 0 || (k(a).localeCompare(k(b), 'fr') === 0 && a.localeCompare(b) <= 0), `${a} avant ${b}`);
  }
});
