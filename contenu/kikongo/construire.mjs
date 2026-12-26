// Construit src/lib/langues/kikongo/cours.json à partir des sources de ce dossier.
//   cd contenu/kikongo && node construire.mjs ../../src/lib/langues/kikongo/cours.json
// (sans argument : écrit directement à cet endroit)
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { entete } from './entete.mjs';
import { grammaire } from './grammaire.mjs';
import { unites1 } from './unites1.mjs';
import { unites2 } from './unites2.mjs';
import { vivant1, images1 } from './vivant1.mjs';
import { vivant2, images2 } from './vivant2.mjs';
import { niveau2 } from './niveau2.mjs';
import { niveau3 } from './niveau3.mjs';
import { niveau4 } from './niveau4.mjs';

const ICI = dirname(fileURLToPath(import.meta.url));
// Niveau 2 (contrat §8) : u11 à u20, après les dix unités de découverte.
// Niveau 3 (contrat §10) : u21 à u27, les thèmes du programme national.
// Niveau 4 (contrat §13) : u28 à u35, la vie de tous les jours.
const unitesBrutes = [...unites1, ...unites2, ...niveau2.unites, ...niveau3.unites, ...niveau4.unites];
// Version 2 (contrat §7) : scène, situations, phrases en plus, plusLoin, par id de leçon.
const vivant = { ...vivant1, ...vivant2, ...niveau2.vivant, ...niveau3.vivant, ...niveau4.vivant };
const images = { ...images1, ...images2, ...niveau2.images, ...niveau3.images, ...niveau4.images };
const lexique = [];
const connus = new Set(['na', 'ya', 'ke', 'me', 'ta', 'ata', 'nde', 'mu']);
const NOMS = new Set(('nsimba lusamba makiese mpia luzolo diakiese mavungu mbumba kiese masamba nzuzi ngoma lukau mayala malanda ndombasi bazola mbemba mabiala zola mukoko matadi kikwit boma bandundu mbanza-ngungu bulungu kimpese kinshasa ' +
  // prénoms des scènes
  'nlandu vuvu kiala ndona nzinga lutete nkembo mpemba mbuku lukeba ntoni').split(' '));
for (const n of [...niveau2.noms, ...niveau3.noms, ...niveau4.noms]) NOMS.add(n);
const rapport = [];
const rapportScenes = [];
const normal = (w) => w.toLowerCase().replace(/[.,!?;:«»"“”…()]/g, '');
const inconnusDe = (texte) => texte.split(/\s+/).map(normal).filter((w) => w && !connus.has(w) && !NOMS.has(w));
const ajouterFormes = (e) => {
  const toks = [e.mot, e.pluriel, ...(e._formes ?? [])].filter(Boolean).join(' ').split(/\s+/).map(normal);
  for (const t of toks) {
    connus.add(t);
    if (e.nature === 'verbe' && t.startsWith('ku') && t.length > 3) {
      const s = t.slice(2);
      connus.add(s); connus.add(s + 'ka'); connus.add(s.replace(/a$/, 'aka'));
    }
  }
};
const idsLecons = new Set();
const unites = unitesBrutes.map((u) => ({
  ...u,
  lecons: u.lecons.map((l) => {
    const { _mots, ...reste } = l;
    idsLecons.add(reste.id);
    const v = vivant[reste.id] ?? {};
    for (const e of _mots) {
      ajouterFormes(e);
      const { _formes, ...propre } = e;
      if (images[e.id]) propre.image = images[e.id];
      lexique.push(propre);
    }
    const out = { id: reste.id, titre: reste.titre, type: reste.type, nouveaux: _mots.map((e) => e.id) };
    if (v.scene) out.scene = v.scene;
    out.phrases = [...(reste.phrases ?? []), ...(v.phrases ?? [])];
    if (reste.fiche) out.fiche = reste.fiche;
    if (reste.dialogue) out.dialogue = reste.dialogue;
    if (v.situations) out.situations = v.situations;
    out.exercices = reste.exercices ?? [];
    if (v.plusLoin) out.plusLoin = v.plusLoin;
    for (const ph of out.phrases) {
      const inconnus = inconnusDe(ph.texte);
      if (inconnus.length) rapport.push(`${out.id} « ${ph.texte} » : ${inconnus.join(', ')}`);
    }
    if (out.dialogue) for (const rp of out.dialogue.repliques) {
      const inconnus = inconnusDe(rp.texte);
      if (inconnus.length) rapport.push(`  (dialogue) ${out.id} « ${rp.texte} » : ${inconnus.join(', ')}`);
    }
    // Les textes de la scène et des situations : mêmes exigences que les phrases.
    const textesScene = [
      ...(out.scene?.echange ?? []).map((x) => ['échange', x.texte]),
      ...(out.scene?.personnages ?? []).filter((x) => x.bulle).map((x) => ['bulle', x.bulle]),
      ...(out.situations ?? []).flatMap((x) => x.options.map((o) => ['situation', o]))
    ];
    for (const [ou, t] of textesScene) {
      const inconnus = inconnusDe(t);
      if (inconnus.length) rapportScenes.push(`${out.id} (${ou}) « ${t} » : ${inconnus.join(', ')}`);
    }
    // Une bulle reprend une réplique de l'échange ou du dialogue.
    const repliques = [...(out.scene?.echange ?? []), ...(out.dialogue?.repliques ?? [])].map((x) => normal(x.texte));
    for (const p of out.scene?.personnages ?? []) {
      if (p.bulle && !repliques.some((t) => t.includes(normal(p.bulle)))) rapportScenes.push(`${out.id} : la bulle de ${p.nom} « ${p.bulle} » ne reprend aucune réplique`);
    }
    return out;
  })
}));
for (const id of Object.keys(vivant)) if (!idsLecons.has(id)) throw new Error(`vivant : leçon inconnue ${id}`);
const idsLex = new Set(lexique.map((e) => e.id));
for (const id of Object.keys(images)) if (!idsLex.has(id)) throw new Error(`images : mot inconnu ${id}`);

// ordre des clés comme le contrat
const final = { langue: entete.langue, nom: entete.nom, autonyme: entete.autonyme, accroche: entete.accroche, presentation: entete.presentation, prononciation: entete.prononciation, unites, lexique, grammaire: [...grammaire, ...niveau2.fiches, ...niveau3.fiches, ...niveau4.fiches], proverbes: entete.proverbes };
const dest = process.argv[2] ?? join(ICI, '../../src/lib/langues/kikongo/cours.json');
mkdirSync(dirname(dest), { recursive: true });
writeFileSync(dest, JSON.stringify(final, null, 2) + '\n');
const toutes = unites.flatMap((u) => u.lecons);
const somme = (f) => toutes.reduce((s, l) => s + f(l), 0);
console.log(`mots: ${lexique.length}, images: ${lexique.filter((e) => e.image).length}, scènes: ${somme((l) => (l.scene ? 1 : 0))}, situations: ${somme((l) => (l.situations ?? []).length)}, phrases: ${somme((l) => l.phrases.length)}, plusLoin: ${somme((l) => (l.plusLoin ?? []).length)}`);
console.log(rapport.length ? 'Mots non encore vus :\n' + rapport.join('\n') : 'Toutes les phrases n’emploient que des mots vus.');
console.log(rapportScenes.length ? 'Scènes et situations, mots non encore vus :\n' + rapportScenes.join('\n') : 'Scènes et situations : seulement des mots vus.');
