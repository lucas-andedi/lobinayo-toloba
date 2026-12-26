// Assemble le cours de tshiluba : contenu/tshiluba/*.mjs → src/lib/langues/tshiluba/cours.json
//   node contenu/tshiluba/assembler.mjs            (écrit le cours du site)
//   node contenu/tshiluba/assembler.mjs <sortie>   (écrit ailleurs, pour comparer)
//
// Chaque paire d'unités tient dans uNN-MM.mjs (version 1 : mots, phrases,
// fiche, dialogue, exercices). La version 2 (contrat §7) est dans
// uNN-vivant.mjs : par leçon la scène, les situations « Que dis-tu ? », les
// phrases en plus, les mots « plusLoin » ; pour l'unité, les images de
// l'imagier sur les mots concrets.
//
// Le script contrôle aussi que les phrases n'emploient que des mots déjà vus
// (contrat §2) : un mot est « vu » s'il est dans le lexique déjà introduit, ou
// s'il a déjà été montré à l'élève dans une phrase, un dialogue, un exercice ou
// la fiche d'une leçon précédente (ou de la leçon elle-même).
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { base } from './base.mjs';
import { fiches } from './fiches.mjs';
import { u01, u02 } from './u01-02.mjs';
import { u03, u04 } from './u03-04.mjs';
import { u05, u06 } from './u05-06.mjs';
import { u07, u08 } from './u07-08.mjs';
import { u09, u10 } from './u09-10.mjs';

const ICI = dirname(fileURLToPath(import.meta.url));
const SORTIE = process.argv[2] ?? join(ICI, '../../src/lib/langues/tshiluba/cours.json');

const sources = [u01, u02, u03, u04, u05, u06, u07, u08, u09, u10];
const vivants = [];
for (let i = 1; i <= 10; i++) {
  const n = String(i).padStart(2, '0');
  vivants.push(await import(`./u${n}-vivant.mjs`).catch((err) => {
    if (err.code !== 'ERR_MODULE_NOT_FOUND') throw err;
    return null;
  }));
}

// ---- Niveaux 2, 3 et 4 (contrat §8, §10 et §13) : u11 à u35, un fichier par unité (uNN.mjs) ----
// Chaque fichier exporte `unite` (les leçons portent tout : mots, phrases,
// fiche, dialogue, exercices, scène, situations, plusLoin), `images` et
// `fiches` (la fiche de grammaire nouvelle de l'unité). Les unités doivent se
// suivre depuis u11 : on s'arrête au premier fichier absent. Le niveau 3
// (u21 à u27, les thèmes du programme national) et le niveau 4 (u28 à u35, la
// vie de tous les jours, mots relevés dans le corpus de textes traduits)
// suivent le même modèle.
// Toutes les phrases des niveaux 2 à 4 passent par le contrôle « mots déjà vus ».
const fichesN2 = [];
const NIVEAU2 = new Set();
for (let i = 11; i <= 35; i++) {
  const m = await import(`./u${i}.mjs`).catch((err) => {
    if (err.code !== 'ERR_MODULE_NOT_FOUND') throw err;
    return null;
  });
  if (!m) break;
  const { unite, images = {}, fiches: fu = [] } = m;
  NIVEAU2.add(unite.id);
  fichesN2.push(...fu);
  sources.push({ ...unite, lecons: unite.lecons.map(({ phrases, scene, situations, plusLoin, ...coeur }) => coeur) });
  vivants.push({ images, default: unite.lecons.map(({ phrases, scene, situations, plusLoin }) => ({ phrases, scene, situations, plusLoin })) });
}
const toutesFiches = [...fiches, ...fichesN2];

// ---- Le contrôle « seulement des mots déjà vus » ----
const OUTILS = 'ne mu ku pa wa ba dia cia bia ya a kadi kudi anyi to be ki ka'.split(' ');
const NOMS = new Set(`kabeya mbuyi ngalula kalala tshibola kanku kalonji kapinga ntumba ilunga kabongo biaya mutombo
  mbujimayi mbuji-mayi kananga tshikapa mwene-ditu kinshasa kasai kabinda ciluba mfualanse mukendi mujinga ngoyi
  kabedi mbelu kasonga mulumba kabasele kazadi mbombo tshilanda tshimanga ngandu kayembe tshibangu bitota lukusa kalombo tshianda
  mutanda kalanga mbaya beya kapuku tshiela muamba kanyinda mpoyi tshiamala musau nkongolo bakwanga dibindi lubilanji luiza bipemba
  kabinda dimbelenge katanda lusambo kalamba tshibuabua kamuina luebo lupatapata mampasu
  kalubi lusamba katoka mikalayi ndesha ilebo milolo mulanga diulu katanga nganza kanshi mpasu lulua`.split(/\s+/).filter(Boolean));
const norm = (w) => w.toLowerCase().replace(/[.,!?;:«»"“”…()]/g, '');
const vus = new Set(OUTILS);
const voir = (t) => { for (const w of String(t ?? '').split(/\s+/)) { const n = norm(w); if (n) vus.add(n); } };
const inconnusDe = (t) => String(t).split(/\s+/).map(norm).filter((w) => w && !vus.has(w) && !NOMS.has(w));
const fichesParId = new Map(toutesFiches.map((f) => [f.id, f]));
const voirFiche = (f) => {
  for (const b of f?.blocs ?? []) {
    if (b.type === 'tableau') for (const l of b.lignes) for (const c of l) voir(c);
    if (b.type === 'exemples') for (const x of b.exemples) voir(x.texte);
  }
};

// ---- L'assemblage ----
const lexique = [];
const inconnus = {};
const signales = {};
const dialogues = {};
const noter = (sac, id, mots) => { for (const w of mots) (sac[id] ??= new Set()).add(w); };
const chiffres = { scenes: 0, situations: 0, phrasesAjoutees: 0, plusLoin: 0, images: 0 };

const unites = sources.map((u, iu) => {
  const v = vivants[iu];
  const images = v?.images ?? {};
  for (const k of Object.keys(images)) {
    if (!u.lecons.some((l) => (l.lex ?? []).some((m) => m.id === k))) console.log(`! ${u.id} : image pour « ${k} », mot absent de l'unité`);
  }
  return {
    id: u.id, titre: u.titre, objectif: u.objectif, grammaire: u.grammaire, culture: u.culture,
    lecons: u.lecons.map((l, n) => {
      const { lex = [], ...reste } = l;
      const x = v?.default?.[n] ?? {};
      for (const m of lex) {
        if (images[m.id]) { m.image = images[m.id]; chiffres.images += 1; }
        lexique.push(m);
        voir(m.mot); voir(m.pluriel); voir(m.exemple?.texte);
      }
      // Niveaux 2 à 4 : les répliques du dialogue qui emploient une forme encore jamais montrée.
      if (NIVEAU2.has(u.id)) for (const r of reste.dialogue?.repliques ?? []) { noter(dialogues, reste.id, inconnusDe(r.texte)); voir(r.texte); }
      // Ce que la version 1 montre déjà à l'élève dans cette leçon.
      for (const p of reste.phrases ?? []) voir(p.texte);
      for (const r of reste.dialogue?.repliques ?? []) voir(r.texte);
      for (const e of reste.exercices ?? []) {
        for (const o of e.options) voir(o);
        if (e.phrase) voir(e.phrase.replace('___', e.options[e.reponse]));
      }
      if (reste.fiche) voirFiche(fichesParId.get(reste.fiche));
      const ajout = x.phrases ?? [];
      chiffres.phrasesAjoutees += ajout.length;
      for (const p of ajout) noter(inconnus, reste.id, inconnusDe(p.texte));
      for (const p of ajout) voir(p.texte);
      for (const r of x.scene?.echange ?? []) noter(signales, reste.id, inconnusDe(r.texte));
      for (const s of x.situations ?? []) for (const o of s.options) noter(signales, reste.id, inconnusDe(o));

      const o = { id: reste.id, titre: reste.titre, type: reste.type, nouveaux: lex.map((m) => m.id) };
      if (reste.phrases || ajout.length) o.phrases = [...(reste.phrases ?? []), ...ajout];
      if (reste.fiche) o.fiche = reste.fiche;
      if (reste.dialogue) o.dialogue = reste.dialogue;
      o.exercices = reste.exercices ?? [];
      if (x.scene) { o.scene = x.scene; chiffres.scenes += 1; }
      if (x.situations) { o.situations = x.situations; chiffres.situations += x.situations.length; }
      if (x.plusLoin) { o.plusLoin = x.plusLoin; chiffres.plusLoin += x.plusLoin.length; }
      return o;
    })
  };
});

const { proverbes, ...tete } = base;
const cours = { ...tete, unites, lexique, grammaire: toutesFiches, proverbes };
mkdirSync(dirname(SORTIE), { recursive: true });
writeFileSync(SORTIE, JSON.stringify(cours, null, 2) + '\n');
console.log('écrit', SORTIE, lexique.length, 'mots ·', Object.entries(chiffres).map(([k, n]) => `${k} ${n}`).join(' · '));
console.log(Object.keys(inconnus).length ? 'PHRASES AJOUTÉES : mots pas encore vus' : 'PHRASES AJOUTÉES : rien que des mots déjà vus');
for (const [k, s] of Object.entries(inconnus)) console.log('  ', k, [...s].join(', '));
if (Object.keys(signales).length) console.log('Échanges et situations, mots pas encore vus (pour information) :');
for (const [k, s] of Object.entries(signales)) console.log('  ', k, [...s].join(', '));
if (Object.keys(dialogues).length) console.log('Dialogues des niveaux 2 à 4, formes nouvelles (pour information) :');
for (const [k, s] of Object.entries(dialogues)) console.log('  ', k, [...s].join(', '));
