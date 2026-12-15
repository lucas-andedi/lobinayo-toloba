// Met le dictionnaire de kiswahili dans l'orthographe du programme national.
//   node contenu/kiswahili/convertir-dictionnaire.mjs
//
// Pour chaque entrée venue du Wiktionnaire, du Wiktionary ou du WOLD, le mot,
// le pluriel et l'exemple passent dans la forme du programme (programme.mjs) ;
// la forme d'origine reste dans « standard » quand elle diffère.
//
// On n'applique que les règles d'ORTHOGRAPHE et les FORMES (kiisha, nyinyi,
// inci, ine, imbwa…), pas les choix de vocabulaire (pesa → feza, daktari →
// mganga…) : « pesa » et « daktari » sont de vrais mots, ils gardent leur entrée.
//
// On ne touche pas aux entrées « programme-national » (déjà dans la bonne forme),
// ni aux noms propres et à leurs dérivés (une majuscule : Kichina, Mwethiopia),
// ni à une entrée qui a déjà son champ « standard » : le script peut tourner
// plusieurs fois sans rien abîmer. Une ligne par entrée, comme le fichier.
//
// Un mot dont la forme du programme tomberait sur un AUTRE mot du dictionnaire
// (kadhi « juge » → kazi « travail », thamani → samani) garde sa forme standard
// et reçoit « aVerifier » : le site ne montre qu'une entrée par forme, et on ne
// sait pas comment les livres de l'école écriraient ces mots rares. Exception :
// ghali → gali (le cours l'emploie ; l'autre « gali », le gallium, est rarissime).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MOTS, graphie, memeCasse } from './programme.mjs';

const FICHIER = join(dirname(fileURLToPath(import.meta.url)), '../../src/lib/langues/kiswahili/dictionnaire.json');

// Les choix de vocabulaire, qui ne s'appliquent pas au dictionnaire.
const VOCABULAIRE = new Set(['pesa', 'wiki', 'daftari', 'madaftari', 'daktari', 'madaktari', 'bukari',
  'ishirini', 'thelathini', 'arobaini', 'hamsini', 'sitini', 'sabini', 'themanini', 'tisini',
  'kuuza', 'ninauza', 'unauza', 'anauza', 'tunauza', 'wanauza', 'tutauza', 'tukauza', 'nitauza', 'aliuza', 'uza']);

const forme = (w) => graphie(Object.hasOwn(MOTS, w) && !VOCABULAIRE.has(w) ? MOTS[w] : w);
const convertir = (texte) => texte.replace(/[A-Za-z]+(?:['’][A-Za-z]+)*/g, (brut) => {
  const bas = brut.toLowerCase().replace(/’/g, "'");
  const n = forme(bas);
  return n === bas ? brut : memeCasse(brut, n);
});

const cle = (w) => w.toLowerCase().replace(/’/g, "'");
const brut = readFileSync(FICHIER, 'utf8');
// Les sens de chaque forme déjà présente, pour repérer les homographes.
const sensDe = new Map();
for (const m of brut.matchAll(/^\s*(\{"mot".*\}),?$/gm)) {
  const e = JSON.parse(m[1]);
  const k = cle(e.mot);
  sensDe.set(k, [...(sensDe.get(k) ?? []), ...(e.sens ?? [])]);
}
const mots = (l) => new Set(l.join(' ').toLowerCase().split(/[^a-zà-ÿœ]+/).filter((w) => w.length > 2));
const FORCER = new Set(['ghali']);
const homographe = (e, mot) => {
  if (FORCER.has(e.mot)) return false;
  const autres = sensDe.get(cle(mot));
  if (!autres || cle(mot) === cle(e.mot)) return false;
  const a = mots(autres);
  return ![...mots(e.sens ?? [])].some((w) => a.has(w));
};

const chiffres = { entrees: 0, mots: 0, pluriels: 0, exemples: 0, homographes: [] };
const lignes = brut.split('\n').map((ligne) => {
  const m = ligne.match(/^(\s*)(\{"mot".*\})(,?)$/);
  if (!m) return ligne;
  const e = JSON.parse(m[2]);
  chiffres.entrees += 1;
  if (e.source === 'programme-national' || e.standard || e.aVerifier || /^[A-Z]/.test(e.mot)) return ligne;
  const mot = convertir(e.mot);
  if (mot !== e.mot && homographe(e, mot)) {
    chiffres.homographes.push(`${e.mot} (→ ${mot})`);
    return m[1] + JSON.stringify({ ...e, aVerifier: true }) + m[3];
  }
  const pluriel = e.pluriel ? convertir(e.pluriel) : e.pluriel;
  const exemple = e.exemple ? { ...e.exemple, texte: convertir(e.exemple.texte) } : e.exemple;
  if (mot === e.mot && pluriel === e.pluriel && exemple?.texte === e.exemple?.texte) return ligne;
  const r = {};
  for (const [k, v] of Object.entries(e)) {
    if (k === 'mot') {
      r.mot = mot;
      if (mot !== e.mot) { r.standard = e.mot; chiffres.mots += 1; }
    } else if (k === 'pluriel') {
      r.pluriel = pluriel;
      if (pluriel !== v) chiffres.pluriels += 1;
    } else if (k === 'exemple') {
      r.exemple = exemple;
      if (exemple.texte !== v.texte) chiffres.exemples += 1;
    } else r[k] = v;
  }
  return m[1] + JSON.stringify(r) + m[3];
});
writeFileSync(FICHIER, lignes.join('\n'));
console.log(`${chiffres.entrees} entrées · mots changés ${chiffres.mots} · pluriels ${chiffres.pluriels} · exemples ${chiffres.exemples}`);
if (chiffres.homographes.length) console.log(`laissés tels quels (homographes, aVerifier) : ${chiffres.homographes.join(', ')}`);
