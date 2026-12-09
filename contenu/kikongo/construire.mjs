import { writeFileSync, mkdirSync } from 'node:fs';
import { entete } from './entete.mjs';
import { grammaire } from './grammaire.mjs';
import { unites1 } from './unites1.mjs';
import { unites2 } from './unites2.mjs';

const unitesBrutes = [...unites1, ...unites2];
const lexique = [];
const connus = new Set(['na', 'ya', 'ke', 'me', 'ta', 'ata', 'nde', 'mu']);
const NOMS = new Set('nsimba lusamba makiese mpia luzolo diakiese mavungu mbumba kiese masamba nzuzi ngoma lukau mayala malanda ndombasi bazola mbemba mabiala zola mukoko matadi kikwit boma bandundu mbanza-ngungu bulungu kimpese kinshasa'.split(' '));
const rapport = [];
const normal = (w) => w.toLowerCase().replace(/[.,!?;:«»"“”…()]/g, '');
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
const unites = unitesBrutes.map((u) => ({
  ...u,
  lecons: u.lecons.map((l) => {
    const { _mots, ...reste } = l;
    for (const e of _mots) { ajouterFormes(e); const { _formes, ...propre } = e; lexique.push(propre); }
    const out = { id: reste.id, titre: reste.titre, type: reste.type, nouveaux: _mots.map((e) => e.id), phrases: reste.phrases ?? [] };
    if (reste.fiche) out.fiche = reste.fiche;
    if (reste.dialogue) out.dialogue = reste.dialogue;
    out.exercices = reste.exercices ?? [];
    for (const ph of out.phrases) {
      const inconnus = ph.texte.split(/\s+/).map(normal).filter((w) => w && !connus.has(w) && !NOMS.has(w));
      if (inconnus.length) rapport.push(`${out.id} « ${ph.texte} » : ${inconnus.join(', ')}`);
    }
    if (out.dialogue) for (const rp of out.dialogue.repliques) {
      const inconnus = rp.texte.split(/\s+/).map(normal).filter((w) => w && !connus.has(w) && !NOMS.has(w));
      if (inconnus.length) rapport.push(`  (dialogue) ${out.id} « ${rp.texte} » : ${inconnus.join(', ')}`);
    }
    return out;
  })
}));
const cours = { ...entete, unites, lexique, grammaire, proverbes: entete.proverbes };
// ordre des clés comme le contrat
const final = { langue: cours.langue, nom: cours.nom, autonyme: cours.autonyme, accroche: cours.accroche, presentation: cours.presentation, prononciation: cours.prononciation, unites, lexique, grammaire, proverbes: cours.proverbes };
const dest = process.argv[2];
mkdirSync(dest.replace(/\/[^/]+$/, ''), { recursive: true });
writeFileSync(dest, JSON.stringify(final, null, 2) + '\n');
console.log(`mots: ${lexique.length}`);
console.log(rapport.length ? 'Mots non encore vus :\n' + rapport.join('\n') : 'Toutes les phrases n’emploient que des mots vus.');
