import { readFileSync } from 'node:fs';
const c = JSON.parse(readFileSync(process.argv[2] ?? new URL('../../src/lib/langues/tshiluba/cours.json', import.meta.url), 'utf8'));
const lex = new Map(c.lexique.map((m) => [m.id, m]));
const norm = (w) => w.toLowerCase().replace(/[.,!?;:«»"“”…()]/g, '');
const connus = new Set();
const outils = new Set('ne mu ku pa wa ba dia cia bia ya a kadi kudi anyi to be ki ka'.split(' '));
for (const u of c.unites) for (const l of u.lecons) {
  for (const id of l.nouveaux) { const m = lex.get(id); for (const f of [m.mot, m.pluriel ?? ''].join(' ').split(/\s+/)) connus.add(norm(f)); }
  const textes = [...(l.phrases ?? []).map((p) => p.texte), ...((l.dialogue?.repliques) ?? []).map((r) => r.texte)];
  const tout = textes.join(' ').toLowerCase();
  const absents = l.nouveaux.filter((id) => { const mot = norm(lex.get(id).mot).split(' ')[0]; return !tout.includes(mot.slice(0, Math.max(3, mot.length - 2))); });
  const inconnus = new Set();
  for (const t of textes) for (const w of t.split(/\s+/)) { const n = norm(w); if (n && !connus.has(n) && !outils.has(n) && !/^[A-Z]/.test(w.replace(/[«"(]/g, ''))) inconnus.add(n); }
  console.log(`${l.id}  absents:[${absents.join(', ')}]  formes non listées:[${[...inconnus].join(' ')}]`);
}
