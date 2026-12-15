// Le kiswahili de Toloba est celui du programme national congolais
// (src/lib/langues/kiswahili/ORTHOGRAPHE.md) : ces tests gardent la conversion.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { corrigerTexte, construireRevision } from '../src/lib/langues/exercices.js';
import { MOTS, motVersProgramme } from '../contenu/kiswahili/programme.mjs';

const lire = (f) => JSON.parse(readFileSync(new URL(`../src/lib/langues/kiswahili/${f}`, import.meta.url), 'utf8'));
const cours = lire('cours.json');
const conversations = lire('conversations.json');
const chansons = lire('chansons.json');

// Les textes en kiswahili d'un fichier (pas le français, pas les noms techniques).
function textesSwahili(o, cle = '', chemin = '', out = []) {
  if (Array.isArray(o)) o.forEach((x) => textesSwahili(x, cle, chemin, out));
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) textesSwahili(v, k, `${chemin}.${k}`, out);
  else if (typeof o === 'string') {
    const sw = ['variantes', 'bulle', 'mot', 'pluriel', 'phrase', 'paroles'].includes(cle)
      || (cle === 'texte' && !/blocs\.texte$|culture\.texte$/.test(chemin))
      || /situations\.options$/.test(chemin);
    if (sw) out.push(o.replace(/·/g, ''));
  }
  return out;
}
const NOMS = new Set(['esther']);
const mots = (t) => t.toLowerCase().match(/[a-z]+(?:'[a-z]+)*/g) ?? [];

test('programme : les règles systématiques', () => {
  assert.equal(motVersProgramme('chakula'), 'cakula');
  assert.equal(motVersProgramme('hadithi'), 'hadisi');
  assert.equal(motVersProgramme('tafadhali'), 'tafazali');
  assert.equal(motVersProgramme('lugha'), 'luga');
  assert.equal(motVersProgramme("ng'ombe"), 'ngombe');
  assert.equal(motVersProgramme('shule'), 'shule');
  assert.equal(motVersProgramme('kisha'), 'kiisha');
  assert.equal(motVersProgramme('ninakwenda'), 'ninaenda');
});

test('le kiswahili du cours ne garde ni ch, ni th, dh, gh, ni ng\'', () => {
  const fautes = [];
  for (const t of [...textesSwahili(cours), ...textesSwahili(conversations), ...textesSwahili(chansons)]) {
    for (const w of mots(t)) {
      if (NOMS.has(w)) continue;
      if (/ch|th|dh|gh|ng'/.test(w) || Object.hasOwn(MOTS, w)) fautes.push(`${w} (${t})`);
    }
  }
  assert.deepEqual(fautes, []);
});

test('le lexique garde la forme standard quand elle diffère', () => {
  const cakula = cours.lexique.find((e) => e.mot === 'cakula');
  assert.equal(cakula?.standard, 'chakula');
  for (const e of cours.lexique) if (e.standard) assert.notEqual(e.standard, e.mot);
});

test('écrire : la forme standard est acceptée, mais signalée', () => {
  const acceptees = ['cakula', { texte: 'chakula', signaler: true }];
  assert.deepEqual(corrigerTexte('cakula', acceptees), { juste: true, presque: false });
  assert.deepEqual(corrigerTexte('chakula', acceptees), { juste: true, presque: true });
  // pas de faute de frappe pardonnée sur la forme signalée
  assert.equal(corrigerTexte('chakla', acceptees).juste, false);
  assert.equal(corrigerTexte('kula', acceptees).juste, false);
});

test('écrire : les exercices du cours portent les autres formes du mot', () => {
  // un mot sur trois de la révision est à écrire : tout le lexique y passe
  const items = construireRevision(cours.lexique, cours.lexique, {}, () => 0.5);
  const ecrits = items.filter((x) => x.type === 'ecrire');
  assert.ok(ecrits.some((x) => x.mot.standard) && ecrits.some((x) => x.mot.variantes));
  for (const x of ecrits) {
    const r = corrigerTexte(x.mot.mot, x.acceptees);
    assert.ok(r.juste && !r.presque);
    if (x.mot.standard) assert.deepEqual(corrigerTexte(x.mot.standard, x.acceptees), { juste: true, presque: true });
    for (const v of x.mot.variantes ?? []) assert.deepEqual(corrigerTexte(v, x.acceptees), { juste: true, presque: false });
  }
});
