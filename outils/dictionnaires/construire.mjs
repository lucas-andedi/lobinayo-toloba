#!/usr/bin/env node
// Toloba. Construit les dictionnaires src/lib/langues/<cle>/dictionnaire.json
// a partir du Wiktionnaire (fr), du Wiktionary (en) et, pour le kiswahili, du
// WOLD. Voir LISEZ-MOI.md pour telecharger les sources.
//
//   node outils/dictionnaires/construire.mjs --sources <dossier>
//        [--langue kiswahili] [--sans-gemini] [--modele gemini-flash-latest]
//        [--max-lots N] [--paralleles 6]
//
// Les sens anglais sont traduits en francais par Gemini (cle GEMINI_API_KEY,
// ou fichier .env designe par GEMINI_ENV_FILE). Chaque traduction est gardee
// dans cache-traductions.json : on ne paie jamais deux fois la meme. Avec
// --sans-gemini, seul le cache sert ; ce qui n'y est pas est laisse de cote.

import { readFileSync, writeFileSync, existsSync, mkdirSync, renameSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { demanderJSON, cleGemini } from './gemini.mjs';

const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = join(ICI, '..', '..');
const CACHE = join(ICI, 'cache-traductions.json');

// ---------------------------------------------------------------- options
const argv = process.argv.slice(2);
const opt = (nom, def) => {
  const i = argv.indexOf(nom);
  return i >= 0 ? argv[i + 1] : def;
};
const SOURCES = opt('--sources', process.env.DICO_SOURCES);
const SEULE = opt('--langue', null);
const SANS_GEMINI = argv.includes('--sans-gemini');
const MODELE = opt('--modele', 'gemini-flash-latest');
const MAX_LOTS = Number(opt('--max-lots', Infinity));
const PARALLELES = Number(opt('--paralleles', 6));
const TAILLE_LOT = Number(opt('--taille-lot', 50));
if (!SOURCES) {
  console.error('Indiquer le dossier des sources : --sources <dossier> (voir LISEZ-MOI.md)');
  process.exit(2);
}

const LANGUES = [
  { cle: 'lingala', code: 'ln', nom: 'lingala', inf: 'ko', enInverse: true },
  { cle: 'kiswahili', code: 'sw', nom: 'kiswahili', inf: 'ku', enInverse: false, wold: 'Swahili' },
  // Fichier kikongo : deux varietes distinguees par le champ "variete" :
  // le kikongo ya leta = kituba (ktu) et le kikongo proprement dit (kg, kng...).
  {
    cle: 'kikongo',
    varietes: [
      { cle: 'kikongo', variete: 'kituba', code: 'ktu', nom: 'kikongo ya leta (kituba)', inf: 'ku', enInverse: true },
      { cle: 'kikongo', variete: 'kikongo', code: 'kg', codes: ['kg', 'kon', 'kng', 'kwy'], nom: 'kikongo (langue kongo proprement dite, pas le kituba)', inf: 'ku', enInverse: true },
    ],
  },
  // tshiluba = ciluba (lua). Pas le kiluba (lu).
  { cle: 'tshiluba', code: 'lua', nom: 'tshiluba (ciluba)', inf: 'ku', enInverse: true },
].filter((l) => !SEULE || l.cle === SEULE);

// ---------------------------------------------------------------- outils texte
const nfc = (s) => String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
const sansTons = (s) => nfc(s).normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC').toLowerCase();
const aDesTons = (s) => /\p{M}/u.test(nfc(s).normalize('NFD'));
const page = (mot) => encodeURIComponent(nfc(mot).replace(/ /g, '_'));
const lienFr = (mot, code) => `https://fr.wiktionary.org/wiki/${page(mot)}#${code}`;
const lienEn = (mot, langue) => `https://en.wiktionary.org/wiki/${page(mot)}#${langue.replace(/ /g, '_')}`;

const NATURE = {
  noun: 'nom', verb: 'verbe', adj: 'adjectif', adv: 'adverbe', pron: 'pronom', num: 'nombre',
  intj: 'interjection', onomatopoeia: 'interjection', phrase: 'expression', prep_phrase: 'expression',
  prep: 'mot-outil', postp: 'mot-outil', conj: 'mot-outil', particle: 'mot-outil', det: 'mot-outil',
  article: 'mot-outil', contraction: 'mot-outil',
};
const POS_EXCLUS = new Set(['name', 'character', 'prefix', 'suffix', 'infix', 'interfix', 'circumfix', 'affix',
  'root', 'symbol', 'proverb', 'letter', 'punct', 'romanization']);
const TAGS_EXCLUS = new Set(['form-of', 'alt-of', 'no-gloss', 'misspelling', 'vulgar', 'offensive', 'derogatory',
  'slur', 'ethnic', 'pejorative', 'sexual', 'obsolete', 'archaic', 'Sheng']);
const TOPICS_EXCLUS = new Set(['sexuality', 'sex', 'human-sexuality']);

// Sens a ecarter pour un public de 12 a 18 ans (et formes flechies non balisees).
const VULG_FR = /(\bsexe|sexuel|co[iï]t|copul|accoupl|faire l[’']amour|p[ée]nis|\bvagin|\bvulve|clitoris|testicul|scrotum|masturb|prostitu|\bputain|\bpute\b|bordel|sodom|fornic|[ée]rection|sperme|orgasme|encul|couille|\bbite\b|\bchatte\b|\bcon\b|salope|p[ée]d[ée]\b|n[èé]gre|n[ée]gresse|vulgaire|injur|obsc[èe]ne|grossier|érotique|pornogr|libertin|d[ée]bauch|adult[èe]re|viol\b|violer)/i;
const VULG_EN = /(\bsex|copulat|intercourse|\bfuck|\bpenis|vagina|\bvulva|clitoris|testic|scrotum|masturbat|prostitut|\bwhore|harlot|brothel|sodom|fornicat|\berection|\bsemen\b|\bsperm\b|orgasm|\bcunt|\bdick\b|\bnigg|faggot|\bbitch|\bslut|vulgar|obscen|erotic|porn|lewd|adulter|\brape\b|\braping\b|genital|anus\b|\bpubic|\bbuttock|\barse\b|\bass\b(?!\w))/i;
const FORME_FR = /^(pluriel|singulier|infinitif|imp[ée]ratif|participe|forme|variante|graphie|ancienne orthographe|orthographe|f[ée]minin|masculin|diminutif|augmentatif|inflexion|conjugaison|abr[ée]viation|sigle|ancienne forme)\b[^.]*\bde\b/i;
const FORME_EN = /^(plural|singular|infinitive|imperative|inflection|alternative|obsolete|archaic|misspelling|nonstandard|eye dialect|abbreviation|contraction|diminutive|augmentative|applicative|causative|passive|stative|reciprocal|reflexive|conjunctive|intensive|form|(first|second|third)-person|present|past|future|negative|noun class|verbal noun)\b[^:]*\bof\b/i;

function nettoyerFr(g, garderMajuscule = false) {
  let s = nfc(g).replace(/\s*\[\s*\]\s*/g, ' ').replace(/[.;:,\s]+$/, '').trim();
  if (s.length > 80 && s.includes(' ; ')) {
    const a = s.split(' ; ')[0].trim();
    if (a.length >= 2) s = a;
  }
  if (s.length > 110) {
    const i = s.lastIndexOf(', ', 100);
    s = i > 20 ? s.slice(0, i) : s.slice(0, 100).replace(/\s+\S*$/, '') + '…';
  }
  if (!garderMajuscule) s = s.replace(/^((?:\([^)]*\)\s*)?)(\p{Lu})(?!\p{Lu})/u, (_, a, b) => a + b.toLowerCase());
  return s;
}

function senseExclu(s, d) {
  const tags = [...(s.tags || []), ...(d.tags || []).filter((t) => t !== 'form-of')];
  if (s.form_of || s.alt_of) return true;
  if (tags.some((t) => TAGS_EXCLUS.has(t))) return true;
  if ((s.topics || []).some((t) => TOPICS_EXCLUS.has(t))) return true;
  return false;
}

// Exemples en ecriture latine seulement (le Wiktionnaire cite parfois du swahili en ajami).
const latin = (t) => !/[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u.test(t);
const propreEx = (t) =>
  nfc(t)
    .replace(/\s*\[…\]\s*/g, ' … ')
    .replace(/\s*\((?:[^()]*\d+[:,.]\s?\d+[^()]*)\)\s*$/, '')
    .replace(/^[«"“\s]+|[»"”\s]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();

function exempleFr(senses) {
  for (const s of senses) {
    for (const e of s.examples || []) {
      let t = e.text || '';
      let tr = e.translation || '';
      if (!tr) {
        const m = t.split(/\s+[—‒–]\s+|\n/);
        if (m.length !== 2) continue;
        [t, tr] = m;
      }
      t = propreEx(t);
      tr = propreEx(tr);
      if (t.length < 3 || tr.length < 3 || t.length > 160 || tr.length > 200 || !latin(t)) continue;
      if (VULG_FR.test(tr)) continue;
      return { texte: t, fr: tr };
    }
  }
  return null;
}

function exempleEn(senses) {
  const tous = [];
  for (const s of senses) for (const e of s.examples || []) tous.push(e);
  tous.sort((a, b) => (a.type === 'example' ? 0 : 1) - (b.type === 'example' ? 0 : 1));
  for (const e of tous) {
    const t = propreEx(e.text || '');
    const en = propreEx(e.english || e.translation || '');
    if (t.length < 3 || en.length < 3 || t.length > 140 || en.length > 160 || !latin(t)) continue;
    if (VULG_EN.test(en)) continue;
    return { texte: t, en };
  }
  return null;
}

// ---------------------------------------------------------------- lecture
const lireJSONL = (f) =>
  readFileSync(f, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((l) => JSON.parse(l));

function lireTSV(f, codesLangue, codeArticle) {
  const out = [];
  for (const l of readFileSync(f, 'utf8').split('\n')) {
    const p = l.split('\t');
    if (p.length !== 6 || !codesLangue.includes(p[0]) || p[1] !== codeArticle) continue;
    out.push({ article: p[2], pos: p[3], sens: p[4], mot: p[5] });
  }
  return out;
}

function lireCSV(f) {
  const t = readFileSync(f, 'utf8');
  const lignes = [];
  let champ = '';
  let ligne = [];
  let guill = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (guill) {
      if (c === '"' && t[i + 1] === '"') {
        champ += '"';
        i++;
      } else if (c === '"') guill = false;
      else champ += c;
    } else if (c === '"') guill = true;
    else if (c === ',') {
      ligne.push(champ);
      champ = '';
    } else if (c === '\n') {
      ligne.push(champ);
      lignes.push(ligne);
      ligne = [];
      champ = '';
    } else if (c !== '\r') champ += c;
  }
  if (champ || ligne.length) lignes.push([...ligne, champ]);
  const [tete, ...corps] = lignes;
  return corps.map((r) => Object.fromEntries(tete.map((k, i) => [k, r[i] ?? ''])));
}

// ---------------------------------------------------------------- dictionnaire en construction
// Seaux de sens, par ordre d'affichage : definitions du Wiktionnaire, mots
// francais dont l'article donne ce mot en traduction, puis ce qui vient de
// l'anglais (definitions du Wiktionary, traductions des articles anglais, WOLD).
const PRIO = { frDef: 0, enDef: 1, wold: 2, frInv: 3, enInv: 4 };
const SOURCE_DE = { frDef: 'wiktionnaire', frInv: 'wiktionnaire', enDef: 'wiktionary', enInv: 'wiktionary', wold: 'wold' };

function nouveauDico(lang) {
  const parMot = new Map();
  const index = new Map(); // sansTons -> [entrees]
  const pluriels = new Map(); // mot -> pluriel (pris aux formes flechies)

  function trouver(mot, nature) {
    if (parMot.has(mot)) return parMot.get(mot);
    const t = aDesTons(mot);
    const compatibles = (cles, memeNature) => {
      const vus = [];
      for (const k of cles) for (const e of index.get(k) || []) {
        if (memeNature && e.nature && nature && e.nature !== nature) continue;
        if (t && aDesTons(e.mot)) continue; // tons differents : autre mot
        vus.push(e);
      }
      return vus.find((e) => e.nature === nature) || vus[0];
    };
    const k = sansTons(mot);
    // Sans tons, on ne fusionne que des mots de meme nature (« tála » lampe
    // n'est pas « -tala » regarder).
    const direct = compatibles([k], true);
    if (direct) return direct;
    if (nature === 'verbe') {
      const alts = [];
      if (!k.startsWith('-')) {
        alts.push('-' + k, lang.inf + k);
        if (k.startsWith(lang.inf) && k.length > lang.inf.length + 1) {
          const radical = k.slice(lang.inf.length);
          alts.push('-' + radical, radical);
        }
      } else alts.push(lang.inf + k.slice(1), k.slice(1));
      return compatibles(alts, true);
    }
    return null;
  }

  function ajouter(c) {
    const mot = nfc(c.mot);
    if (!mot) return;
    let e = trouver(mot, c.nature);
    if (!e) {
      e = {
        mot,
        nature: c.nature,
        seaux: { frDef: [], frInv: [], enDef: [], enInv: [], wold: [] },
        prio: 9,
        liens: {},
        exemple: null,
        exEn: null,
      };
      parMot.set(mot, e);
      const k = sansTons(mot);
      if (!index.has(k)) index.set(k, []);
      index.get(k).push(e);
    }
    for (const s of c.sens) if (s && !e.seaux[c.seau].includes(s)) e.seaux[c.seau].push(s);
    if (!e.nature && c.nature) e.nature = c.nature;
    if (!e.pluriel && c.pluriel) e.pluriel = nfc(c.pluriel);
    if (!e.exemple && c.exemple) e.exemple = c.exemple;
    if (!e.exEn && c.exEn) e.exEn = c.exEn;
    if (!e.liens[c.seau]) e.liens[c.seau] = c.lien;
    if (PRIO[c.seau] < e.prio) {
      e.prio = PRIO[c.seau];
      e.source = SOURCE_DE[c.seau];
      e.lien = c.lien;
    }
  }
  return { parMot, ajouter, pluriels };
}

const codesDe = (lang) => lang.codes || [lang.code];

function natureDe(d) {
  if (d.pos === 'adj' && (d.tags || []).includes('numeral')) return 'nombre';
  return NATURE[d.pos] || null;
}

function pluriel(d, nature) {
  if (nature !== 'nom') return null;
  for (const f of d.forms || []) {
    const tags = f.tags || [];
    if (tags.includes('plural') && !tags.includes('colloquial') && !tags.includes('alternative') && f.form)
      return f.form.replace(/\s+class\s+\S+$/i, '');
  }
  for (const r of d.related || []) if ((r.raw_tags || []).some((t) => /^pluriel/i.test(t)) && r.word) return r.word;
  return null;
}

// Retient les formes "pluriel de X" pour les verser dans X.
function noterPluriel(dico, d, fr) {
  for (const s of d.senses || []) {
    const g = (s.glosses || []).join(' ');
    const estPluriel = fr ? /^pluriel de/i.test(g) : (s.tags || []).includes('plural');
    if (estPluriel && s.form_of?.[0]?.word && s.form_of[0].word !== d.word)
      if (!dico.pluriels.has(s.form_of[0].word)) dico.pluriels.set(s.form_of[0].word, d.word);
  }
}

function charger(lang) {
  const dico = nouveauDico(lang);
  const motValide = (m) => m && !m.endsWith('-') && m.length <= 40 && !/[()\[\]{}/\\0-9=|<>@#]/.test(m) && m.split(' ').length <= 5;

  // 1. Wiktionnaire : articles de la langue.
  const fr = lireJSONL(join(SOURCES, 'kaikki-fr', 'entrees-cibles.jsonl')).filter((d) => codesDe(lang).includes(d.lang_code));
  for (const d of fr) {
    noterPluriel(dico, d, true);
    if (POS_EXCLUS.has(d.pos) || !motValide(d.word)) continue;
    const senses = (d.senses || []).filter((s) => !senseExclu(s, d));
    const sens = [];
    for (const s of senses) {
      const g = s.glosses?.[s.glosses.length - 1];
      if (!g || FORME_FR.test(g) || VULG_FR.test(g)) continue;
      const n = nettoyerFr(g);
      if (n.length >= 2) sens.push(n);
    }
    if (!sens.length) continue;
    const nature = natureDe(d);
    dico.ajouter({
      mot: d.word, nature, seau: 'frDef', sens, lien: lienFr(d.word, d.lang_code),
      pluriel: pluriel(d, nature), exemple: exempleFr(senses),
    });
  }

  // 2. Wiktionary anglais : articles de la langue.
  const en = lireJSONL(join(SOURCES, 'kaikki-en', 'entrees-cibles.jsonl')).filter((d) => codesDe(lang).includes(d.lang_code));
  for (const d of en) {
    noterPluriel(dico, d, false);
    if (POS_EXCLUS.has(d.pos) || !motValide(d.word)) continue;
    const senses = (d.senses || []).filter((s) => !senseExclu(s, d));
    const sens = [];
    for (const s of senses) {
      const g = s.glosses?.[s.glosses.length - 1];
      const brut = s.raw_glosses?.[s.raw_glosses.length - 1] || g;
      if (!g || FORME_EN.test(g) || VULG_EN.test(brut)) continue;
      if (/\[\[|inflected|\b(subjunctive|infinitive|imperative|participle|plural|singular) of\b|\bform of\b/i.test(brut)) continue;
      if (/^(\(.*\)\s*)?(used|a particle|a prefix|marker|indicates)\b/i.test(g) && g.length > 80) continue;
      sens.push(nfc(brut));
    }
    if (!sens.length) continue;
    const canon = (d.forms || []).find((f) => (f.tags || []).includes('canonical'))?.form;
    const mot = canon && canon === '-' + d.word ? canon : d.word;
    const nature = natureDe(d);
    dico.ajouter({
      mot, nature, seau: 'enDef', sens: sens.slice(0, 5), lien: lienEn(d.word, d.lang),
      pluriel: pluriel(d, nature), exEn: exempleEn(senses),
    });
  }

  // 3. WOLD (kiswahili).
  if (lang.wold && existsSync(join(SOURCES, 'wold', 'forms.csv'))) {
    const concepts = new Map(lireCSV(join(SOURCES, 'wold', 'parameters.csv')).map((p) => [p.ID, p.Name]));
    for (const f of lireCSV(join(SOURCES, 'wold', 'forms.csv'))) {
      if (f.Language_ID !== lang.wold || !f.Form) continue;
      const gi = f.grammatical_info || '';
      const nature = /^v/.test(gi) ? 'verbe' : /^n/.test(gi) ? 'nom' : /^adj/.test(gi) ? 'adjectif' : /^adv/.test(gi) ? 'adverbe' : null;
      const concept = concepts.get(f.Parameter_ID);
      if (!concept || VULG_EN.test(concept) || !motValide(f.Form)) continue;
      dico.ajouter({ mot: f.Form, nature, seau: 'wold', sens: [concept], lien: `https://wold.clld.org/word/${f.Word_ID}` });
    }
  }

  // 4. Traductions des articles francais (fr -> langue).
  const enPos = (p) => (p === 'name' ? undefined : NATURE[p] || null);
  for (const t of lireTSV(join(SOURCES, 'kaikki-fr', 'traductions-cibles.tsv'), codesDe(lang), 'fr')) {
    const mot = nfc(t.mot);
    const nature = enPos(t.pos);
    if (nature === undefined || !motValide(mot) || /^\p{Lu}/u.test(mot) || /^\p{Lu}/u.test(t.article)) continue;
    if (/^-|-$/.test(t.article)) continue; // affixes
    if (VULG_FR.test(t.article) || VULG_FR.test(t.sens)) continue;
    dico.ajouter({ mot, nature, seau: 'frInv', sens: [nfc(t.article)], lien: lienFr(t.article, 'fr') });
  }

  // 5. Traductions des articles anglais (en -> langue), pour les langues pauvres.
  if (lang.enInverse) {
    for (const t of lireTSV(join(SOURCES, 'kaikki-en', 'traductions-cibles.tsv'), codesDe(lang), 'en')) {
      const mot = nfc(t.mot);
      const nature = enPos(t.pos);
      if (nature === undefined || !motValide(mot) || /^\p{Lu}/u.test(mot) || /^\p{Lu}/u.test(t.article)) continue;
      if (/^-|-$/.test(t.article)) continue; // affixes
      if (VULG_EN.test(t.article) || VULG_EN.test(t.sens)) continue;
      const sens = t.sens ? `${t.article} (${nfc(t.sens).slice(0, 80)})` : t.article;
      dico.ajouter({ mot, nature, seau: 'enInv', sens: [sens], lien: lienEn(t.article, 'English') });
    }
  }

  // Pluriels tires des formes flechies.
  for (const [mot, pl] of dico.pluriels) {
    const e = dico.parMot.get(mot);
    if (e && !e.pluriel && e.nature === 'nom') e.pluriel = nfc(pl);
  }
  return dico;
}

// ---------------------------------------------------------------- traduction
const cache = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};
function sauverCache() {
  const tri = Object.fromEntries(Object.keys(cache).sort().map((k) => [k, cache[k]]));
  writeFileSync(CACHE + '.tmp', JSON.stringify(tri, null, 0).replace(/","/g, '",\n"') + '\n');
  renameSync(CACHE + '.tmp', CACHE);
}
const cleSens = (lang, e, s) => `${lang.code}|${e.mot}|${e.nature || ''}|${s}`;
const cleEx = (lang, ex) => `ex|${lang.code}|${ex.texte}|${ex.en}`;

const ANGLAIS = ['enDef', 'enInv', 'wold'];
const nbFrancais = (e) => e.seaux.frDef.length || Math.min(e.seaux.frInv.length, 3);
const aTraduire = (e) => nbFrancais(e) < 4;

function consigne(lang, lot) {
  return `Tu es lexicographe, spécialiste du ${lang.nom} et du français. Voici des mots ${lang.nom} avec leurs sens en anglais, tirés du Wiktionary. Traduis chaque sens anglais en français, pour un dictionnaire ${lang.nom}–français destiné à des élèves congolais de 12 à 18 ans.

Règles :
- Pour chaque mot, le tableau "fr" a EXACTEMENT autant d'éléments que "en", dans le même ordre : un sens français par sens anglais.
- Style dictionnaire : court, pas de phrase, pas d'article (« maison, case » ; « marcher » ; « rouge »). Verbes à l'infinitif (« to eat » → « manger »). Garde les synonymes utiles séparés par des virgules, trois au plus.
- Une précision entre parenthèses n'est gardée que si elle lève une ambiguïté, en français : « reine (aux échecs) ». Les étiquettes comme (transitive), (class 9), (Kenya) disparaissent.
- Un sens anglais ambigu se traduit par le sens le plus probable pour ce mot ${lang.nom}, vu sa nature et ses autres sens. Les éléments de la forme « mot (précision) » viennent d'articles anglais : traduis le mot anglais dans le sens indiqué par la précision, sans recopier la précision si elle est inutile.
- Si un sens est trop incertain, ou vulgaire, injurieux ou sexuel explicite, mets "" à sa place.
- N'invente rien, n'ajoute aucun sens. Noms scientifiques : nom français courant puis le nom latin entre parenthèses s'il est utile.
- Pour "exemples" : traduis en français naturel la traduction anglaise d'un exemple ${lang.nom} (aide-toi du texte ${lang.nom}).

Réponds uniquement en JSON : {"mots":[{"id":"…","fr":["…"]}],"exemples":[{"id":"…","fr":"…"}]}

Données :
${JSON.stringify(lot)}`;
}

async function traduire(lang, entrees) {
  const besoins = []; // {id, mot, nature, en:[], cles:[]}
  const exemples = []; // {id, texte, en, cle}
  for (const e of entrees) {
    if (!aTraduire(e)) continue;
    const en = [];
    const seaux = ANGLAIS.filter((k) => k !== 'enInv' || !(e.seaux.enDef.length || e.seaux.frDef.length));
    for (const s of seaux.flatMap((k) => e.seaux[k])) if (!(cleSens(lang, e, s) in cache) && !en.includes(s)) en.push(s);
    if (en.length) besoins.push({ id: String(besoins.length), mot: e.mot, nature: e.nature, en, e });
    if (e.exEn && !e.exemple && !(cleEx(lang, e.exEn) in cache))
      exemples.push({ id: 'x' + exemples.length, texte: e.exEn.texte, en: e.exEn.en, ex: e.exEn });
  }
  const nb = besoins.length + exemples.length;
  if (!nb) return;
  const cle = SANS_GEMINI ? null : cleGemini();
  if (!cle) {
    console.log(`  ${lang.cle} : ${besoins.length} mots et ${exemples.length} exemples non traduits (pas de Gemini) : laissés de côté`);
    return;
  }
  // Lots : ~TAILLE_LOT mots et une part des exemples.
  const lots = [];
  const nbLots = Math.max(Math.ceil(besoins.length / TAILLE_LOT), Math.ceil(exemples.length / 40), 1);
  for (let i = 0; i < nbLots; i++)
    lots.push({
      mots: besoins.slice(i * TAILLE_LOT, (i + 1) * TAILLE_LOT),
      exemples: exemples.filter((_, j) => j % nbLots === i),
    });
  const aFaire = lots.slice(0, MAX_LOTS);
  console.log(`  ${lang.cle} : ${besoins.length} mots, ${exemples.length} exemples à traduire, ${aFaire.length}/${lots.length} lots`);
  let fait = 0;
  let echecs = 0;
  let suivant = 0;
  async function ouvrier() {
    while (suivant < aFaire.length) {
      const lot = aFaire[suivant++];
      const donnees = {
        mots: lot.mots.map((b) => ({ id: b.id, mot: b.mot, nature: b.nature, en: b.en })),
        exemples: lot.exemples.map((x) => ({ id: x.id, texte: x.texte, en: x.en })),
      };
      try {
        const r = await demanderJSON(consigne(lang, donnees), { modele: MODELE, cle });
        const parId = new Map((r.mots || []).map((m) => [String(m.id), m.fr]));
        for (const b of lot.mots) {
          const fr = parId.get(b.id);
          if (!Array.isArray(fr) || fr.length !== b.en.length) {
            echecs++;
            continue;
          }
          b.en.forEach((s, i) => (cache[cleSens(lang, b.e, s)] = typeof fr[i] === 'string' ? fr[i].trim() : ''));
        }
        const exParId = new Map((r.exemples || []).map((x) => [String(x.id), x.fr]));
        for (const x of lot.exemples) {
          const fr = exParId.get(x.id);
          if (typeof fr === 'string') cache[cleEx(lang, x.ex)] = fr.trim();
        }
      } catch (err) {
        echecs += lot.mots.length;
        console.log(`    lot en échec : ${err.message.slice(0, 160)}`);
      }
      fait++;
      if (fait % 5 === 0 || fait === aFaire.length) {
        sauverCache();
        console.log(`    ${fait}/${aFaire.length} lots (${echecs} mots en échec)`);
      }
    }
  }
  await Promise.all(Array.from({ length: PARALLELES }, ouvrier));
  sauverCache();
}

// ---------------------------------------------------------------- assemblage final
const parties = (s) =>
  sansTons(s)
    .replace(/'/g, '’')
    .replace(/\s*\([^)]*\)/g, '')
    .split(/\s*[,;]\s*/)
    .map((x) => x.replace(/^(?:(?:le|la|les|un|une|des|se)\s+|l’|s’)(?=\S)/, '').replace(/[.…]+$/, '').trim())
    .filter(Boolean);

function finaliser(lang, e) {
  const sens = [];
  e.utilise = new Set();
  let premier = null;
  const vus = new Set();
  let traduit = false;
  const ajouterSens = (s, seau) => {
    const deLAnglais = ANGLAIS.includes(seau);
    s = nettoyerFr(s || '', /^\p{Lu}/u.test(e.mot));
    if (s.length < 2 || VULG_FR.test(s) || sansTons(s) === sansTons(e.mot).replace(/^-/, '')) return;
    const ps = parties(s);
    if (ps.length && ps.every((p) => vus.has(p))) return;
    if (!/[()]/.test(s) && ps.some((p) => vus.has(p))) {
      // Chevauchement (« jour » puis « jour, journée ») : on complete le sens
      // existant avec les seuls mots nouveaux, ou on n'ajoute que ceux-ci.
      const neufs = s.split(/\s*,\s*/).filter((m) => m && parties(m).some((p) => !vus.has(p)));
      const i = sens.findIndex((x) => parties(x).some((p) => ps.includes(p)));
      if (i >= 0 && (sens[i] + ', ' + neufs.join(', ')).length <= 70) {
        sens[i] += ', ' + neufs.join(', ');
        neufs.flatMap(parties).forEach((p) => vus.add(p));
        if (deLAnglais) traduit = true;
        e.utilise.add(SOURCE_DE[seau]);
        return;
      }
      s = neufs.join(', ');
    }
    if (sens.length >= 4) return;
    if (!premier) premier = seau;
    sens.push(s);
    ps.forEach((p) => vus.add(p));
    if (deLAnglais) traduit = true;
    e.utilise.add(SOURCE_DE[seau]);
  };
  e.seaux.frDef.forEach((s) => ajouterSens(s, 'frDef'));
  // Les traductions tirees des articles (fr ou en) sont plus bruitees que les
  // definitions : elles ne servent que si la langue n'a pas de definition.
  if (!e.seaux.frDef.length) e.seaux.frInv.slice(0, 3).forEach((s) => ajouterSens(s, 'frInv'));
  for (const k of ANGLAIS) {
    if (k === 'enInv' && (e.seaux.enDef.length || e.seaux.frDef.length)) continue;
    for (const s of e.seaux[k]) ajouterSens(cache[cleSens(lang, e, s)], k);
  }
  if (!sens.length) return null;

  let exemple = e.exemple;
  if (!exemple && e.exEn && cache[cleEx(lang, e.exEn)]) {
    exemple = { texte: e.exEn.texte, fr: cache[cleEx(lang, e.exEn)] };
    traduit = true;
    e.utilise.add('wiktionary');
  }
  // La source affichee est celle du premier sens retenu, si possible.
  const sortie = { mot: e.mot, sens, nature: e.nature || null };
  if (e.pluriel && e.nature === 'nom') sortie.pluriel = e.pluriel;
  if (exemple) sortie.exemple = exemple;
  sortie.source = SOURCE_DE[premier];
  sortie.lien = e.liens[premier];
  sortie.traduitDe = traduit ? 'en' : null;
  return sortie;
}

const CREDITS = {
  wiktionnaire: {
    source: 'Wiktionnaire',
    texte:
      'Contient des données du Wiktionnaire en français (fr.wiktionary.org), rédigées par ses contributeurs bénévoles et extraites avec wiktextract (kaikki.org). Modifications : sélection des entrées, regroupement, normalisation. Ces entrées sont rediffusées sous la même licence.',
    licence: 'CC BY-SA 4.0',
    lien: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
  },
  wiktionary: {
    source: 'Wiktionary',
    texte:
      'Contient des données du Wiktionary en anglais (en.wiktionary.org), rédigées par ses contributeurs bénévoles et extraites avec wiktextract (kaikki.org). Modifications : sélection des entrées, regroupement, traduction automatique des sens anglais en français (Gemini), normalisation. Ces entrées sont rediffusées sous la même licence.',
    licence: 'CC BY-SA 4.0',
    lien: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
  },
  wold: {
    source: 'World Loanword Database (WOLD)',
    texte:
      'Schadeberg, Thilo. 2009. Swahili vocabulary. Dans : Haspelmath, Martin & Tadmor, Uri (dir.), World Loanword Database. Leipzig : Max Planck Institute for Evolutionary Anthropology (wold.clld.org). Modifications : traduction des concepts anglais en français.',
    licence: 'CC BY 3.0 DE',
    lien: 'https://creativecommons.org/licenses/by/3.0/de/deed.fr',
  },
};

const triMot = (a, b) => {
  const k = (m) => sansTons(m).replace(/^-/, '');
  return k(a.mot).localeCompare(k(b.mot), 'fr') || a.mot.localeCompare(b.mot);
};

// Controle : JSON valide, champs obligatoires, aucun doublon de mot.
function verifierDico(fichier) {
  const d = JSON.parse(readFileSync(fichier, 'utf8'));
  const vus = new Set();
  const erreurs = [];
  for (const e of d.entrees) {
    if (!e.mot || !Array.isArray(e.sens) || !e.sens.length || e.sens.some((s) => !s) || !e.lien) erreurs.push(`incomplète : ${JSON.stringify(e)}`);
    // Kikongo : un meme mot peut exister une fois par variete (sens differents).
    const cle = `${e.mot}|${e.variete || ''}`;
    if (vus.has(cle)) erreurs.push(`doublon : ${e.mot}`);
    if (e.variete && !['kituba', 'kikongo', 'les deux'].includes(e.variete)) erreurs.push(`variete inconnue : ${e.mot}`);
    vus.add(cle);
  }
  if (!d.credits?.length) erreurs.push('aucun crédit');
  if (erreurs.length) {
    console.error(erreurs.slice(0, 20).join('\n'));
    process.exitCode = 1;
  }
}

// Kikongo : un meme mot dans les deux varietes ne fait qu'une entree
// ("les deux") si leurs sens se recoupent ; sinon deux entrees distinctes.
function fusionnerVarietes(entrees) {
  const parMot = new Map();
  const sortie = [];
  for (const e of entrees) {
    const autre = parMot.get(e.mot);
    if (autre && autre.variete !== e.variete) {
      const pa = new Set(autre.sens.flatMap(parties));
      if (e.sens.flatMap(parties).some((p) => pa.has(p))) {
        for (const s of e.sens) {
          const ps = parties(s);
          if (autre.sens.length < 4 && !ps.every((p) => pa.has(p))) {
            autre.sens.push(s);
            ps.forEach((p) => pa.add(p));
            if (e.traduitDe) autre.traduitDe = 'en';
          }
        }
        if (!autre.exemple && e.exemple) autre.exemple = e.exemple;
        autre.variete = 'les deux';
        continue;
      }
    }
    if (!autre) parMot.set(e.mot, e);
    sortie.push(e);
  }
  return sortie;
}

for (const L of LANGUES) {
  let entrees = [];
  const brutes = [];
  for (const lang of L.varietes || [L]) {
    const dico = charger(lang);
    const b = [...dico.parMot.values()];
    await traduire(lang, b);
    for (const e of b) {
      const f = finaliser(lang, e);
      if (!f) continue;
      if (lang.variete) {
        // "variete" juste apres "nature", pour la lisibilite du fichier.
        const { source, lien, traduitDe, ...debut } = f;
        entrees.push({ ...debut, variete: lang.variete, source, lien, traduitDe });
      } else entrees.push(f);
    }
    brutes.push(...b);
  }
  if (L.varietes) entrees = fusionnerVarietes(entrees);
  // LES MOTS DU PROGRAMME NATIONAL (CONTRAT-LANGUES.md, §11) ne viennent pas des
  // sources ci-dessus : ils ont ete ajoutes a la main depuis les manuels du
  // ministere. Une reconstruction les garde, avec leur credit, sauf si le
  // Wiktionary fournit desormais le meme mot.
  const fichierActuel = join(RACINE, 'src', 'lib', 'langues', L.cle, 'dictionnaire.json');
  let gardes = [];
  let creditsGardes = [];
  if (existsSync(fichierActuel)) {
    const actuel = JSON.parse(readFileSync(fichierActuel, 'utf8'));
    // Un mot est deja la s'il existe dans la meme variete (ou dans « les deux ») :
    // une « mbizi » kituba (poisson) n'est pas la « mbizi » kikongo (animal).
    const cle = (mot, v) => `${sansTons(mot)}|${v || ''}`;
    const dejaLa = new Set();
    for (const e of entrees) {
      if (e.variete === 'les deux') { dejaLa.add(cle(e.mot, 'kituba')); dejaLa.add(cle(e.mot, 'kikongo')); }
      dejaLa.add(cle(e.mot, e.variete));
    }
    gardes = (actuel.entrees || []).filter((e) => (e.source === 'programme-national' || e.source === 'corpus' || e.source === 'gatitos') && !dejaLa.has(cle(e.mot, e.variete)));
    creditsGardes = (actuel.credits || []).filter((c) => /minist|programme national|gatitos/i.test(`${c.source || ''} ${c.texte || ''}`));
  }
  entrees.push(...gardes);
  entrees.sort(triMot);
  const lang = L;
  // Credits : les sources qui ont fourni au moins un sens, un exemple ou un lien.
  const utilisees = new Set(entrees.map((e) => e.source));
  for (const e of brutes) for (const u of e.utilise || []) utilisees.add(u);
  const credits = [...['wiktionnaire', 'wiktionary', 'wold'].filter((s) => utilisees.has(s)).map((s) => CREDITS[s]), ...creditsGardes];
  const dossier = join(RACINE, 'src', 'lib', 'langues', lang.cle);
  mkdirSync(dossier, { recursive: true });
  const fichier = join(dossier, 'dictionnaire.json');
  const corps = entrees.map((e) => '    ' + JSON.stringify(e)).join(',\n');
  const tete = JSON.stringify({ langue: lang.cle, credits }, null, 2).replace(/\n}$/, '');
  writeFileSync(fichier, `${tete},\n  "entrees": [\n${corps}\n  ]\n}\n`);

  const parSource = {};
  for (const e of entrees) parSource[e.source] = (parSource[e.source] || 0) + 1;
  const traduites = entrees.filter((e) => e.traduitDe).length;
  verifierDico(fichier);
  // Le kiswahili de Toloba suit le programme national (kiswahili/ORTHOGRAPHE.md) :
  // le Wiktionary donne la forme est-africaine, on la convertit aussitot.
  if (lang.cle === 'kiswahili') execFileSync(process.execPath, [join(RACINE, 'contenu', 'kiswahili', 'convertir-dictionnaire.mjs')], { stdio: 'inherit' });
  const parVariete = {};
  for (const e of entrees) if (e.variete) parVariete[e.variete] = (parVariete[e.variete] || 0) + 1;
  console.log(`${lang.cle} : ${entrees.length} entrées ${JSON.stringify(parSource)}${L.varietes ? ' ' + JSON.stringify(parVariete) : ''}, ${traduites} avec sens traduits de l'anglais, ${entrees.filter((e) => e.exemple).length} exemples`);
}
