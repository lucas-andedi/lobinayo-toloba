// Assemble le cours de lingala et contrôle que les phrases n'emploient que des mots vus.
//   node build.mjs              écrit src/lib/langues/lingala/cours.json (le vrai fichier du site)
//   node build.mjs autre.json   écrit ailleurs (pour comparer)
//
// Sources : src/uNN.mjs (le cours : mots, phrases, fiches, dialogues, exercices)
//           src/vivant/uNN.mjs (version 2, contrat §7 : scène, situations, phrases en plus, plusLoin)
//           src/vivant/images.mjs (le dessin de l'imagier de chaque mot concret, et les noms propres en plus)
//           niveaux 2, 3 et 4 : src/u11.mjs à src/u35.mjs (exports fiches, images, propres en plus) et src/vivant/u11.mjs…
import { existsSync, writeFileSync } from 'node:fs';
import meta from './src/meta.mjs';
import { IMAGES as IMAGES_N1, PROPRES_EN_PLUS } from './src/vivant/images.mjs';
// Niveaux 2, 3 et 4 (contrat §8, §10 et §13) : src/u11.mjs à src/u35.mjs, avec leur src/vivant/uNN.mjs. Chaque source de ces niveaux
// apporte en plus ses fiches de grammaire (export fiches), les dessins de ses mots (export images) et ses
// noms propres (export propres). On s'arrête à la première unité absente : les unités présentes se suivent.
const unites = [];
const vivant = {};
const fichesN2 = [];
const IMAGES = { ...IMAGES_N1 };
const propresN2 = [];
for (let i = 1; i <= 35; i++) {
  const n = String(i).padStart(2, '0');
  if (i > 10 && !existsSync(new URL(`./src/u${n}.mjs`, import.meta.url))) break;
  const mod = await import(`./src/u${n}.mjs`);
  unites.push(mod.default);
  if (mod.fiches) fichesN2.push(...mod.fiches);
  if (mod.images) Object.assign(IMAGES, mod.images);
  if (mod.propres) propresN2.push(...mod.propres);
  if (existsSync(new URL(`./src/vivant/u${n}.mjs`, import.meta.url))) Object.assign(vivant, (await import(`./src/vivant/u${n}.mjs`)).default);
}

const PREF = ['na', 'o', 'a', 'to', 'bo', 'ba', 'e'];
const BASE = new Set(`te`.split(' '));
const PROPRES = new Set([...meta.propres, ...PROPRES_EN_PLUS, ...propresN2]);
const norm = (w) => w.toLowerCase().replace(/[’']/g, "'");
const toks = (t) => String(t).replace(/[.,!?;:«»"“”…()]/g, ' ').split(/\s+/).filter(Boolean);

function formes(m) {
  const f = new Set();
  for (const t of toks(m.mot)) f.add(norm(t));
  if (m.pluriel) for (const t of toks(m.pluriel)) f.add(norm(t));
  for (const x of m.formes ?? []) f.add(norm(x));
  if (m.nature === 'nom') { f.add('ba' + norm(m.mot)); }
  if (m.nature === 'verbe' && /^ko/.test(m.mot)) {
    const st = m.mot.slice(2).split(' ')[0]; const r = st.replace(/a$/, '');
    f.add(st); f.add('bo' + st); f.add('ko' + st);
    for (const p of PREF) {
      for (const s of [r + 'i', st, 'ko' + st, r + 'aki', r + 'aka', 'zo' + st, 'ko' + r + 'aka', 'za' + 'li' + 'ko' + st]) f.add(p + s);
    }
  }
  return f;
}

let melange = 0;
const lexique = []; const connus = new Set(BASE); const manque = []; const manqueV2 = []; const bullesOrphelines = [];
const out = { ...meta.tete, unites: [], lexique, grammaire: [...meta.grammaire, ...fichesN2], proverbes: meta.proverbes };
const inconnusDe = (txt) => toks(txt).filter((w) => !connus.has(norm(w)) && !PROPRES.has(w) && !/^[0-9]/.test(w));
const controler = (txt, ou, liste = manque) => {
  const inconnus = inconnusDe(txt);
  if (inconnus.length) liste.push(`${ou}: ${inconnus.join(', ')}  « ${txt} »`);
};
const sansPonct = (t) => toks(t).map(norm).join(' ');
const vus = new Set();
for (const u of unites) {
  const uo = { ...u, lecons: [] };
  for (const l of u.lecons) {
    for (const m of l.nouveaux ?? []) {
      for (const x of formes(m)) connus.add(x);
      const { formes: _, ...propre } = m;
      if (IMAGES[m.id]) propre.image = IMAGES[m.id];
      lexique.push(propre);
    }
    const v = vivant[l.id] ?? {};
    vus.add(l.id);
    const phrases = [...(l.phrases ?? []), ...(v.phrases ?? [])];
    const lo = { ...l, nouveaux: (l.nouveaux ?? []).map((m) => m.id), phrases };
    // La bonne réponse est écrite en premier dans les sources ; on la déplace pour qu'elle ne soit pas toujours en tête.
    lo.exercices = (l.exercices ?? []).map((x) => {
      const n = x.options.length; const k = (melange++ * 7 + 3) % n; const bonne = x.options[x.reponse];
      const options = x.options.slice(n - k).concat(x.options.slice(0, n - k));
      return { ...x, options, reponse: options.indexOf(bonne) };
    });
    if (v.scene) lo.scene = v.scene;
    if (v.situations) lo.situations = v.situations;
    if (v.plusLoin) lo.plusLoin = v.plusLoin;
    for (const p of phrases) controler(p.texte, l.id);
    for (const r of l.dialogue?.repliques ?? []) controler(r.texte, l.id + ' (dialogue)');
    for (const x of l.exercices ?? []) if (x.type === 'trou') controler(x.phrase.replace('___', x.options[x.reponse]), l.id + ' (trou)');
    // Version 2 : l'échange de la scène, les bulles et les phrases des situations, avec les mêmes mots que la leçon.
    const repliques = [...(v.scene?.echange ?? []), ...(l.dialogue?.repliques ?? [])].map((r) => sansPonct(r.texte));
    for (const r of v.scene?.echange ?? []) controler(r.texte, l.id + ' (scène)', manqueV2);
    for (const p of v.scene?.personnages ?? []) {
      if (!p.bulle) continue;
      controler(p.bulle, l.id + ' (bulle)', manqueV2);
      if (!repliques.some((t) => t.includes(sansPonct(p.bulle)))) bullesOrphelines.push(`${l.id} : « ${p.bulle} » (${p.nom})`);
    }
    for (const x of v.situations ?? []) for (const o of x.options) controler(o, l.id + ' (situation)', manqueV2);
    uo.lecons.push(lo);
  }
  out.unites.push(uo);
}
for (const id of Object.keys(vivant)) if (!vus.has(id)) manqueV2.push(`${id} : leçon inconnue dans src/vivant`);
for (const id of Object.keys(IMAGES)) if (!lexique.some((m) => m.id === id)) manqueV2.push(`images : « ${id} » absent du lexique`);
writeFileSync(process.argv[2] ?? new URL('../../src/lib/langues/lingala/cours.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log(`${lexique.length} mots (${lexique.filter((m) => m.image).length} avec image) ; ${manque.length} phrases avec mots non vus ; ${manqueV2.length} répliques ou situations avec mots non vus ; ${bullesOrphelines.length} bulles sans réplique`);
for (const m of [...manque, ...manqueV2, ...bullesOrphelines]) console.log('  ' + m);
