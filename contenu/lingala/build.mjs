// Assemble le cours de lingala et contrôle que les phrases n'emploient que des mots vus.
import { writeFileSync } from 'node:fs';
import meta from './src/meta.mjs';
const unites = [];
for (let i = 1; i <= 10; i++) unites.push((await import(`./src/u${String(i).padStart(2, '0')}.mjs`)).default);

const PREF = ['na', 'o', 'a', 'to', 'bo', 'ba', 'e'];
const BASE = new Set(`te`.split(' '));
const PROPRES = new Set(meta.propres);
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
const lexique = []; const connus = new Set(BASE); const manque = [];
const out = { ...meta.tete, unites: [], lexique, grammaire: meta.grammaire, proverbes: meta.proverbes };
const controler = (txt, ou) => {
  const inconnus = toks(txt).filter((w, i) => !connus.has(norm(w)) && !PROPRES.has(w) && !/^[0-9]/.test(w));
  if (inconnus.length) manque.push(`${ou}: ${inconnus.join(', ')}  « ${txt} »`);
};
for (const u of unites) {
  const uo = { ...u, lecons: [] };
  for (const l of u.lecons) {
    for (const m of l.nouveaux ?? []) { for (const x of formes(m)) connus.add(x); const { formes: _, ...propre } = m; lexique.push(propre); }
    const lo = { ...l, nouveaux: (l.nouveaux ?? []).map((m) => m.id) };
    // La bonne réponse est écrite en premier dans les sources ; on la déplace pour qu'elle ne soit pas toujours en tête.
    lo.exercices = (l.exercices ?? []).map((x) => {
      const n = x.options.length; const k = (melange++ * 7 + 3) % n; const bonne = x.options[x.reponse];
      const options = x.options.slice(n - k).concat(x.options.slice(0, n - k));
      return { ...x, options, reponse: options.indexOf(bonne) };
    });
    for (const p of l.phrases ?? []) controler(p.texte, l.id);
    for (const r of l.dialogue?.repliques ?? []) controler(r.texte, l.id + ' (dialogue)');
    for (const x of l.exercices ?? []) if (x.type === 'trou') controler(x.phrase.replace('___', x.options[x.reponse]), l.id + ' (trou)');
    uo.lecons.push(lo);
  }
  out.unites.push(uo);
}
writeFileSync(process.argv[2] ?? 'cours.json', JSON.stringify(out, null, 2) + '\n');
console.log(`${lexique.length} mots ; ${manque.length} phrases avec mots non vus`);
for (const m of manque) console.log('  ' + m);
