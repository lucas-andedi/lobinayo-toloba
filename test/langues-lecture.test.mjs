// node --test test/langues-lecture.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { capitale, connuesJusqua, construireEtape, dechiffrable, graphies, inventaire, ordreJuste, reserveImages, syllabeJuste, syllabesDe, textesEtape } from '../src/lib/langues/lecture.js';
import { verifierLecture } from '../outils/verifier-langues.mjs';
import { idTexte, textesAEnregistrer } from '../src/lib/langues/voix.js';
import { chiffresTableau } from '../src/lib/langues/tableau.js';

let graine = 11;
const alea = () => { graine = (graine * 16807) % 2147483647; return graine / 2147483647; };

// Un petit parcours de lingala, de la forme de lecture.json.
const repere = (mot, fr, image) => ({ mot, fr, ...(image ? { image } : {}) });
const lecture = {
  langue: 'lingala',
  titre: 'Kotanga mpe kokoma',
  source: 'un essai',
  alphabet: ['a', 'b', 'i', 'l', 'm', 'o'],
  etapes: [
    { id: 'e01', niveau: 'lettres', titre: 'a et b', lettres: [{ graphie: 'a', comme: 'a', repere: repere('ananasi', 'ananas', 'ananas') }, { graphie: 'b', comme: 'b', repere: repere('buku', 'livre', 'livre') }], mots: [repere('bana', 'enfants', 'enfant'), repere('bwato', 'pirogue', 'pirogue')], phrases: [] },
    { id: 'e02', niveau: 'lettres', titre: 'i, l, m, o', lettres: [{ graphie: 'i', comme: 'i', repere: repere('liki', 'œuf', 'oeuf') }, { graphie: 'l', comme: 'l', repere: repere('lilala', 'orange', 'orange') }, { graphie: 'm', comme: 'm', repere: repere('mama', 'maman', 'mere') }, { graphie: 'o', comme: 'o', repere: repere('moto', 'tête', 'tete') }], mots: [repere('lipa', 'pain', 'pain'), repere('mesa', 'table', 'table')], phrases: [] },
    { id: 'e03', niveau: 'syllabes', titre: 'i et l', lettres: [{ graphie: 'i', comme: 'i', repere: repere('Lili', 'Lili') }, { graphie: 'l', comme: 'l', repere: repere('lilala', 'orange', 'orange') }], syllabes: ['li'], mots: [repere('Lili', 'Lili'), repere('liki', 'œuf', 'oeuf'), repere('lipa', 'pain', 'pain')], phrases: [{ texte: 'Lili alei liki.', fr: 'Lili mange un œuf.', image: 'oeuf', intrus: ['pain', 'poisson'] }] },
    { id: 'e04', niveau: 'syllabes', titre: 'o et m', lettres: [{ graphie: 'o', comme: 'o', repere: repere('Lolo', 'Lolo') }, { graphie: 'm', comme: 'm', repere: repere('mama', 'maman', 'mere') }], syllabes: ['lo', 'mo', 'mi'], mots: [repere('moto', 'tête', 'tete'), repere('monoko', 'bouche', 'bouche'), repere('lokolo', 'pied', 'pied')], phrases: [{ texte: 'Mama alei lipa.', fr: 'Maman mange du pain.', image: 'pain', intrus: ['oeuf', 'riz'] }] },
    { id: 'e05', niveau: 'syllabes', titre: 'ng et mb', lettres: [{ graphie: 'ng', comme: 'ng', repere: repere('ngombe', 'vache', 'vache') }, { graphie: 'mb', comme: 'mb', repere: repere('mbisi', 'poisson', 'poisson') }], syllabes: ['nga', 'mbo'], mots: [repere('mbwa', 'chien', 'chien'), repere('ngulu', 'cochon', 'cochon')], phrases: [{ texte: 'Tata asombi ngombe.', fr: 'Papa a acheté une vache.', image: 'vache', intrus: ['chevre', 'cochon'] }] },
    { id: 'e06', niveau: 'mots', titre: 'La maison', mots: [repere('ndako', 'maison', 'maison'), repere('mbeto', 'lit', 'lit'), repere('kiti', 'chaise', 'chaise')], phrases: [{ texte: 'Mama azali na ndako.', fr: 'Maman est à la maison.', image: 'maison', intrus: ['ecole', 'eglise'] }] },
    { id: 'e07', niveau: 'phrases', titre: 'Phrases', mots: [repere('kolia', 'manger'), repere('komela', 'boire')], phrases: [{ texte: 'Mwana alingi kolia lipa.', fr: 'L’enfant veut manger du pain.', image: 'pain', intrus: ['riz', 'banane'] }, { texte: 'Lili azali komela mai.', fr: 'Lili boit de l’eau.', image: 'eau', intrus: ['lait', 'jus'] }, { texte: 'Mbula ezali kobeta.', fr: 'Il pleut.', image: 'pluie', intrus: ['soleil', 'lune'] }] },
    { id: 'e08', niveau: 'textes', titre: 'Dido', mots: [], phrases: [], texte: { titre: 'Dido', fr: 'Dido', phrases: [{ texte: 'Dido azali na mbwa.', fr: 'Dido a un chien.' }, { texte: 'Nkombo ya mbwa ezali Bobo.', fr: 'Le chien s’appelle Bobo.' }, { texte: 'Bobo alingi mbisi.', fr: 'Bobo aime le poisson.' }], questions: [{ question: 'Nkombo ya mbwa ezali nini?', fr: 'Comment s’appelle le chien ?', options: ['Bobo', 'Dido', 'Lili'], reponse: 0 }] } },
  ],
};
// Le verificateur demande au moins 10 etapes : on complete par deux petits textes.
for (let i = 9; i <= 10; i += 1) lecture.etapes.push({ id: `e${String(i).padStart(2, '0')}`, niveau: 'textes', titre: `Texte ${i}`, mots: [], phrases: [], texte: lecture.etapes[7].texte });
const IMAGIER = ['ananas', 'livre', 'enfant', 'pirogue', 'oeuf', 'orange', 'mere', 'tete', 'pain', 'table', 'bouche', 'pied', 'poisson', 'riz', 'vache', 'chien', 'cochon', 'chevre', 'maison', 'lit', 'chaise', 'ecole', 'eglise', 'banane', 'eau', 'lait', 'jus', 'pluie', 'soleil', 'lune'];

test('graphies : la plus longue d’abord, casse gardée', () => {
  const inv = inventaire(lecture);
  assert.deepEqual(graphies('mbote', inv), ['mb', 'o', 't', 'e']);
  assert.deepEqual(graphies('Ngombe', inv), ['Ng', 'o', 'mb', 'e']);
  assert.deepEqual(graphies('lilala', inv), ['l', 'i', 'l', 'a', 'l', 'a']);
  assert.equal(capitale('ny'), 'Ny');
});

test('syllabes : ouvertes, nasales accrochées, m syllabique du kiswahili', () => {
  const inv = ['mb', 'nd', 'ng', 'nt', 'ny', 'sh', 'mw'];
  assert.deepEqual(syllabesDe('ndako', { inv }), ['nda', 'ko']);
  assert.deepEqual(syllabesDe('muntu', { inv }), ['mu', 'ntu']);
  assert.deepEqual(syllabesDe('mai', { inv }), ['ma', 'i']);
  assert.deepEqual(syllabesDe('mtoto', { inv, langue: 'kiswahili' }), ['m', 'to', 'to']);
  assert.deepEqual(syllabesDe('mvua', { inv, langue: 'kiswahili' }), ['m', 'vu', 'a']);
  assert.deepEqual(syllabesDe('mbwa', { inv, langue: 'kiswahili' }), ['mbwa']);
  assert.deepEqual(syllabesDe('mwalimu', { inv, langue: 'kiswahili' }), ['mwa', 'li', 'mu']);
  assert.deepEqual(syllabesDe('mtoto', { inv, langue: 'lingala' }), ['mto', 'to']);
  assert.deepEqual(syllabesDe('kiisha', { inv }), ['ki', 'i', 'sha']);
  assert.deepEqual(syllabesDe('nzo-nkanda', { inv }), ['nzo', 'nka', 'nda']);
  assert.deepEqual(syllabesDe('tout', { decoupe: 'to-ut' }), ['to', 'ut']);
});

test('déchiffrable : seulement les graphies apprises aux étapes de déchiffrage', () => {
  const inv = inventaire(lecture);
  const c3 = connuesJusqua(lecture, 2);
  assert.deepEqual([...c3].sort(), ['i', 'l']);
  assert.ok(dechiffrable('Lili', c3, inv));
  assert.ok(!dechiffrable('Lolo', c3, inv));
  const c4 = connuesJusqua(lecture, 3);
  assert.ok(dechiffrable('Lolo, mimi.', c4, inv));
  assert.ok(!dechiffrable('mbisi', c4, inv), 'mb pas encore étudié');
});

test('les exercices d’une étape de lettres', () => {
  const items = construireEtape({ lecture, index: 0 }, alea);
  const types = items.map((x) => x.type);
  assert.equal(types.filter((t) => t === 'lettre').length, 2);
  assert.equal(types.filter((t) => t === 'trouverLettre').length, 4);
  assert.ok(types.includes('sonInitial'));
  const son = items.find((x) => x.type === 'sonInitial');
  assert.equal(son.options.length, 3);
  assert.equal(new Set(son.options.map((o) => o.image)).size, 3, 'trois dessins différents');
  const bonne = son.options[son.reponse];
  assert.ok(bonne.mot.toLowerCase().startsWith(son.graphie));
  for (const o of son.options.filter((_, i) => i !== son.reponse)) assert.ok(!o.mot.toLowerCase().startsWith(son.graphie));
  const lettre = items.find((x) => x.type === 'lettre' && x.lettre.graphie === 'b');
  assert.deepEqual(lettre.morceaux.filter((m) => m.cible).map((m) => m.g), ['b']);
});

test('les exercices d’une étape de syllabes', () => {
  for (let k = 0; k < 20; k += 1) {
    const items = construireEtape({ lecture, index: 3 }, alea);
    const types = items.map((x) => x.type);
    for (const t of ['lettre', 'syllabes', 'trouverLettre', 'assembler', 'lireMot', 'ordreSyllabes', 'lirePhrase']) assert.ok(types.includes(t), t);
    assert.equal(new Set(items.map((x) => x.cle)).size, items.length, 'clés uniques');
    for (const x of items.filter((i) => i.options)) {
      const cles = x.options.map((o) => (typeof o === 'string' ? o : o.image));
      assert.equal(new Set(cles).size, cles.length, `${x.type} : options distinctes`);
      assert.ok(x.reponse >= 0 && x.reponse < x.options.length);
    }
    for (const x of items.filter((i) => i.type === 'assembler')) {
      assert.ok(x.consonnes.includes(x.cible.slice(0, -1)) && x.voyelles.includes(x.cible.slice(-1)));
      assert.ok(syllabeJuste(x, x.cible.slice(0, -1), x.cible.slice(-1)));
      assert.ok(!syllabeJuste(x, x.cible.slice(0, -1), x.cible.slice(-1) === 'a' ? 'o' : 'a'));
    }
    for (const x of items.filter((i) => i.type === 'ordreSyllabes')) {
      assert.notEqual(x.tuiles.join(''), x.syllabes.join(''), 'les tuiles arrivent en désordre');
      assert.ok(ordreJuste(x, x.syllabes));
      assert.ok(!ordreJuste(x, x.tuiles));
    }
    // Le mot à lire a toujours son dessin (on le reconnaît en le touchant).
    for (const x of items.filter((i) => i.type === 'lireMot')) assert.ok(x.mot.image);
  }
});

test('les lettres combinées, les mots, les phrases, le texte', () => {
  const comb = construireEtape({ lecture, index: 4 }, alea);
  const t = comb.find((x) => x.type === 'trouverLettre');
  assert.ok(t.options.includes(t.cible) && t.options.length >= 3);
  const mots = construireEtape({ lecture, index: 5 }, alea);
  assert.ok(mots.filter((x) => x.type === 'lireMot').length >= 3);
  assert.ok(!mots.some((x) => x.type === 'lettre'));
  const phrases = construireEtape({ lecture, index: 6 }, alea);
  assert.equal(phrases.filter((x) => x.type === 'lirePhrase').length, 3);
  const texte = construireEtape({ lecture, index: 7 }, alea);
  assert.deepEqual(texte.map((x) => x.type), ['texte', 'question']);
  const q = texte[1];
  assert.equal(q.options[q.reponse], 'Bobo');
});

test('le vérificateur : le parcours d’essai passe, les fautes sont vues', () => {
  const r = verifierLecture(lecture, 'lingala', IMAGIER);
  assert.deepEqual(r.erreurs, []);
  const faux = structuredClone(lecture);
  faux.etapes[0].lettres[0].repere.image = 'licorne';
  faux.etapes[1].couleur = 'rouge';
  faux.etapes[5].niveau = 'syllabes';
  faux.etapes[6].niveau = 'lettres';
  faux.etapes[3].id = 'e09';
  faux.etapes[6].phrases[0].intrus = ['pain', 'riz'];
  faux.alphabet.push('z');
  const e = verifierLecture(faux, 'lingala', IMAGIER).erreurs.join('\n');
  assert.match(e, /licorne/);
  assert.match(e, /cle « couleur » inconnue/);
  assert.match(e, /apres « syllabes »/);
  assert.match(e, /e04/);
  assert.match(e, /intrus/);
  assert.match(e, /« z »/);
});

test('les quatre lecture.json passent le vérificateur', () => {
  for (const l of ['lingala', 'kiswahili', 'kikongo', 'tshiluba']) {
    const j = JSON.parse(readFileSync(new URL(`../src/lib/langues/${l}/lecture.json`, import.meta.url), 'utf8'));
    const r = verifierLecture(j, l);
    assert.deepEqual(r.erreurs, [], l);
    // Chaque étape fabrique des exercices valides, quel que soit le hasard.
    const inv = inventaire(j);
    const reserve = reserveImages(j);
    j.etapes.forEach((e, i) => {
      const items = construireEtape({ lecture: j, index: i, inv, reserve }, alea);
      assert.ok(items.length >= 2, `${l} ${e.id} : au moins deux écrans`);
      for (const x of items.filter((y) => y.options)) assert.ok(x.reponse >= 0 && x.reponse < x.options.length, `${l} ${e.id}`);
    });
  }
});

test('la voix : lettres-sons et syllabes d’abord, identifiants inchangés', () => {
  const cours = { unites: [{ id: 'u01', lecons: [{ id: 'u01-l1', nouveaux: ['mama'], phrases: [{ texte: 'Mbote, mama.', fr: 'Bonjour, maman.' }] }] }], lexique: [{ id: 'mama', mot: 'mama', fr: 'maman' }], grammaire: [] };
  const sans = textesAEnregistrer('lingala', cours, null);
  const avec = textesAEnregistrer('lingala', cours, null, lecture);
  const ids = new Map(avec.map((x) => [x.texte, x]));
  for (const x of sans) assert.equal(ids.get(x.texte).id, x.id);
  assert.equal(ids.get('mama').priorite, 1, 'un mot déjà au cours garde sa priorité');
  assert.equal(avec[0].priorite, 0);
  assert.equal(ids.get('b').genre, 'son');
  assert.equal(ids.get('li').genre, 'syllabe');
  assert.equal(ids.get('b').id, idTexte('lingala', 'b'));
  assert.ok(textesEtape(lecture.etapes[2]).includes('Lili alei liki.'));
});

test('Mon parcours compte les étapes de lecture', () => {
  const langues = [{ cle: 'lingala', nom: 'Lingala', couleur: '#AE4527', lecons: [{ id: 'u01-l1', titre: 'Mbote', unite: 'u01', uniteTitre: 'Saluer' }], lire: [{ id: 'e01', titre: 'a et b' }, { id: 'e02', titre: 'd et e' }] }];
  const etat = { v: 1, objectif: 30, jours: { '2026-12-15': 15 }, lecons: { 'lingala/lire-e01': { fois: 1, meilleure: 0.9, date: '2026-12-15' } }, mots: {} };
  const c = chiffresTableau(etat, langues, '2026-12-15');
  assert.deepEqual({ faites: c.parLangue[0].lire.faites, total: c.parLangue[0].lire.total, prochaine: c.parLangue[0].lire.prochaine.id }, { faites: 1, total: 2, prochaine: 'e02' });
  assert.equal(c.leconsFaites, 0, 'les étapes de lecture ne sont pas des leçons du cours');
  assert.equal(c.dernieres[0].lien, '/lingala/lire/e01');
  // La cle tient dans les 80 signes que le serveur accepte.
  assert.ok('tshiluba/lire-e99'.length <= 80);
});
