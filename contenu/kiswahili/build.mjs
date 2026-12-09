import { writeFileSync, mkdirSync } from 'node:fs';
import { entete, prononciation, proverbes } from './base.mjs';
import fiches from './fiches.mjs';
const unites = [];
for (let i = 1; i <= 10; i++) unites.push((await import(`./u${String(i).padStart(2, '0')}.mjs`)).default);

const lexique = [];
const vus = new Set();
// petits mots grammaticaux admis sans introduction
const OUTILS = 'na ya wa za la cha vya au si kuna hakuna je hii huu hawa ijayo'.split(' ');
OUTILS.forEach((w) => vus.add(w));
const radicaux = [];
const norm = (w) => w.toLowerCase().replace(/[.,!?;:«»"()]/g, '');
const ajouter = (e) => {
  for (const w of e.mot.split(/\s+/)) vus.add(norm(w.replace(/^-/, '')));
  if (e.pluriel) vus.add(norm(e.pluriel));
  for (const f of e._formes) vus.add(norm(f));
  vus.add(norm(e.mot) + 'ni');
  if (e.nature === 'verbe') { const st = e.mot.replace(/^kw?/, '').replace(/^u/, '').replace(/a$/, ''); if (st.length >= 3) radicaux.push(st); }
  if (e.nature === 'adjectif' && e.mot.startsWith('-')) radicaux.push(e.mot.slice(1));
};
const connu = (w) => vus.has(w) || radicaux.some((r) => w.includes(r)) || vus.has(w.replace(/ni$/, ''));
const inconnus = {};
const out = { ...entete, prononciation, unites: [], lexique, grammaire: fiches, proverbes };
for (const u of unites) {
  const U = { id: u.id, titre: u.titre, objectif: u.objectif, grammaire: u.grammaire, culture: u.culture, lecons: [] };
  u.lecons.forEach((l, n) => {
    const id = `${u.id}-l${n + 1}`;
    l.mots.forEach((e) => { lexique.push(e); ajouter(e); });
    const L = { id, titre: l.titre, type: l.type, nouveaux: l.mots.map((e) => e.id), phrases: l.phrases };
    if (l.fiche) L.fiche = l.fiche;
    if (l.dialogue) L.dialogue = l.dialogue;
    L.exercices = l.exercices ?? [];
    for (const p of l.phrases) for (const w of p.texte.split(/\s+/).map(norm).filter(Boolean)) {
      if (/^[A-Z]/.test(p.texte.split(/\s+/).find((x) => norm(x) === w) ?? '') && !connu(w)) { (inconnus[id] ??= new Set()).add('[Nom propre?] ' + w); continue; }
      if (!connu(w)) (inconnus[id] ??= new Set()).add(w);
    }
    U.lecons.push(L);
  });
  out.unites.push(U);
}
mkdirSync('/Users/mac/projet/lobinayo-learning/src/lib/langues/kiswahili', { recursive: true });
writeFileSync('/Users/mac/projet/lobinayo-learning/src/lib/langues/kiswahili/cours.json', JSON.stringify(out, null, 2) + '\n');
console.log('mots', lexique.length);
for (const [k, v] of Object.entries(inconnus)) console.log(k, [...v].join(', '));
