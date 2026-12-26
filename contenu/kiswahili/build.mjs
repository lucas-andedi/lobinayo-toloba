// Assemble le cours de kiswahili : contenu/kiswahili/*.mjs → src/lib/langues/kiswahili/cours.json
//   node contenu/kiswahili/build.mjs
//
// Niveau 1 : u01 à u10 ; niveau 2 : u11 à u20 (contrat §8) ; niveau 3 : u21 à
// u27, les thèmes du programme national (contrat §10) ; niveau 4 : u28 à u35,
// la vie de tous les jours (contrat §13). Assemblés à la suite, tant que les
// fichiers existent.
//
// Chaque unité tient dans deux fichiers :
//   uNN.mjs          les mots, les phrases, la fiche, le dialogue, les exercices (version 1) ;
//   uNN-vivant.mjs   la version 2 (contrat §7) : par leçon, la scène, les situations
//                    « Que dis-tu ? », les phrases en plus, les mots « plusLoin » ;
//                    et, pour l'unité, les images de l'imagier sur les mots concrets.
//
// Le script contrôle aussi que les phrases n'emploient que des mots déjà vus
// (contrat §2) ; il signale les mots inconnus des échanges et des situations,
// sans bloquer (un prénom, une forme du Congo y sont permis).
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { entete, prononciation, proverbes } from './base.mjs';
import fiches from './fiches.mjs';

const ICI = dirname(fileURLToPath(import.meta.url));
const SORTIE = join(ICI, '../../src/lib/langues/kiswahili/cours.json');

const unites = [];
for (let i = 1; i <= 35; i++) {
  const n = String(i).padStart(2, '0');
  if (!existsSync(join(ICI, `u${n}.mjs`))) break;
  const u = (await import(`./u${n}.mjs`)).default;
  const v = await import(`./u${n}-vivant.mjs`).catch(() => null);
  unites.push({ u, v });
}

// ---- Le contrôle « seulement des mots déjà vus » ----
// Petits mots grammaticaux admis sans introduction.
const OUTILS = 'na ya wa za la ca vya au si kuna hakuna je hii huu hawa ijayo'.split(' ');
// Formes enseignées par une fiche de grammaire, admises à partir de sa leçon.
const FORMES_DE_FICHE = {
  'u05-l3': 'sina huna hana hatuna hamna hawana haina hakina halina hauna hayana hazina havina'.split(' '),
  'u09-l3': 'nimekula umekula amekula tumekula wamekula hatakuja hatukuja nimekuja umekuja amekuja'.split(' '),
  'u08-l3': 'niko uko iko tuko muko wako ziko kiko viko liko yako ko'.split(' '),
};
// Noms propres admis partout (villes, quartiers, personnages, équipes).
const NOMS_PROPRES = new Set(`goma bukavu kalemie kisangani kindu uvira kivu kongo lubumbashi kinshasa
  birere himbi katindo butembo mazembe amani furaha neema bahati baraka zawadi kasongo daniel esther
  mapendo sifa ilunga kabedi mwajuma pascaline pascal grace grâce paluku kambale masika mugisho riziki tambwe
  asha ramazani kavira kasereka kahambu kyungu kapinga odile tumaini amina shukuru nabintu muhindo kahindo
  asumani salama`.split(/\s+/).filter(Boolean));

// Niveaux 2 et 3 : chaque unité apporte elle-même sa fiche (u.fiche), les formes
// que cette fiche enseigne (u.formes, par leçon) et ses noms propres (u.nomsPropres).
const fichesNiveau2 = [];
for (const { u } of unites) {
  if (u.fiche) fichesNiveau2.push(u.fiche);
  for (const [k, l] of Object.entries(u.formes ?? {})) FORMES_DE_FICHE[k] = [...(FORMES_DE_FICHE[k] ?? []), ...l];
  for (const w of (u.nomsPropres ?? '').split(/\s+/).filter(Boolean)) NOMS_PROPRES.add(w.toLowerCase());
}

const vus = new Set(OUTILS);
const racinesVerbes = [];
const racinesAdj = [];
const norm = (w) => w.toLowerCase().replace(/[.,!?;:«»"“”…()]/g, '');
const ajouter = (e) => {
  for (const w of e.mot.split(/\s+/)) vus.add(norm(w.replace(/^-/, '')));
  if (e.pluriel) vus.add(norm(e.pluriel));
  for (const f of e._formes) vus.add(norm(f));
  vus.add(norm(e.mot) + 'ni');
  if (e.pluriel) vus.add(norm(e.pluriel) + 'ni');
  if (e.nature === 'verbe' && !e.mot.includes(' ')) {
    const theme = e.mot.replace(/^kw(?=[aeiou])/, '').replace(/^ku/, '');
    if (theme.length >= 3) racinesVerbes.push(theme.endsWith('a') ? theme.slice(0, -1) : theme);
  }
  if (e.nature === 'adjectif' && e.mot.startsWith('-')) racinesAdj.push(e.mot.slice(1));
  // Les nombres qui s'accordent : mtu mmoja, kicwa kimoja, vitu viwili…
  if (['moja', 'tatu', 'tano', 'ngapi'].includes(e.mot)) racinesAdj.push(e.mot);
  if (e.mot === 'mbili') racinesAdj.push('wili');
};
// Un verbe conjugué : des préfixes (sujet, négation, temps, objet), la racine, une finale.
const PREF = '(?:ni|u|a|tu|m|mu|mw|wa|ki|vi|i|li|ya|zi|ku|pa|ha|hu|si|na|ta|me|ja|li|ka|nge|ji)';
const FIN = '(?:a|i|e|eni|ni|wa|iwa|ewa)?';
const formeVerbale = (w) => racinesVerbes.some((r) => new RegExp(`^${PREF}{0,4}${r}${FIN}$`).test(w));
const formeAdj = (w) => racinesAdj.some((r) => new RegExp(`^(?:m|mw|wa|mi|ma|ki|c|vi|vy|n|ji|li|u|pa|ku|ny|nd|)${r}$`).test(w));
const connu = (w) => vus.has(w) || vus.has(w.replace(/ni$/, '')) || formeVerbale(w) || formeAdj(w);
const inconnusDe = (texte) => {
  const r = [];
  for (const brut of texte.split(/\s+/)) {
    const w = norm(brut);
    if (!w || connu(w)) continue;
    if (/^[A-ZÉ]/.test(brut.replace(/^[«"(]/, '')) && NOMS_PROPRES.has(w)) continue;
    r.push(w);
  }
  return r;
};

// ---- L'assemblage ----
const lexique = [];
const inconnus = {};
const signales = {};
const noter = (sac, id, mots) => { if (mots.length) for (const w of mots) (sac[id] ??= new Set()).add(w); };
const chiffres = { scenes: 0, situations: 0, phrasesAjoutees: 0, plusLoin: 0, images: 0 };
const out = { ...entete, prononciation, unites: [], lexique, grammaire: [...fiches, ...fichesNiveau2], proverbes };

for (const { u, v } of unites) {
  const images = v?.images ?? {};
  const U = { id: u.id, titre: u.titre, objectif: u.objectif, grammaire: u.grammaire, culture: u.culture, lecons: [] };
  u.lecons.forEach((l, n) => {
    const id = `${u.id}-l${n + 1}`;
    const x = v?.default?.[n] ?? {};
    for (const e of l.mots) {
      if (images[e.id]) { e.image = images[e.id]; chiffres.images += 1; }
      lexique.push(e);
      ajouter(e);
    }
    for (const f of FORMES_DE_FICHE[id] ?? []) vus.add(f);
    const phrases = [...l.phrases, ...(x.phrases ?? [])];
    chiffres.phrasesAjoutees += (x.phrases ?? []).length;
    const L = { id, titre: l.titre, type: l.type, nouveaux: l.mots.map((e) => e.id), phrases };
    if (l.fiche) L.fiche = l.fiche;
    if (l.dialogue) L.dialogue = l.dialogue;
    L.exercices = l.exercices ?? [];
    if (x.scene) { L.scene = x.scene; chiffres.scenes += 1; }
    if (x.situations) { L.situations = x.situations; chiffres.situations += x.situations.length; }
    if (x.plusLoin) { L.plusLoin = x.plusLoin; chiffres.plusLoin += x.plusLoin.length; }
    for (const p of phrases) noter(inconnus, id, inconnusDe(p.texte));
    for (const r of x.scene?.echange ?? []) noter(signales, id, inconnusDe(r.texte));
    for (const s of x.situations ?? []) for (const o of s.options) noter(signales, id, inconnusDe(o));
    U.lecons.push(L);
  });
  for (const k of Object.keys(images)) if (!lexique.some((e) => e.id === k)) console.log(`! ${u.id} : image pour « ${k} », mot absent du lexique`);
  out.unites.push(U);
}

mkdirSync(dirname(SORTIE), { recursive: true });
writeFileSync(SORTIE, JSON.stringify(out, null, 2) + '\n');
console.log('mots', lexique.length, '·', Object.entries(chiffres).map(([k, n]) => `${k} ${n}`).join(' · '));
console.log(Object.keys(inconnus).length ? 'PHRASES : mots pas encore vus' : 'PHRASES : rien que des mots déjà vus');
for (const [k, s] of Object.entries(inconnus)) console.log('  ', k, [...s].join(', '));
if (Object.keys(signales).length) console.log('Échanges et situations (pour information) :');
for (const [k, s] of Object.entries(signales)) console.log('  ', k, [...s].join(', '));
