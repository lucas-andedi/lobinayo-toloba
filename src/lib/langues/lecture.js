// LOBINAYO Toloba. « Lire et écrire » : la logique du parcours de lecture.
//
// Fonctions pures (ni navigateur, ni disque) : la page d'une étape, le
// vérificateur (outils/verifier-langues.mjs) et les tests
// (test/langues-lecture.test.mjs) les partagent. Le contrat du contenu est
// dans LECTURE.md (même dossier).
//
// CE QUE LE MOTEUR FABRIQUE À PARTIR D'UNE ÉTAPE DE lecture.json
//
//   lettre         la lettre en grand, capitale et minuscule, son mot-repère
//                  et son dessin (rien à répondre) ;
//   syllabes       le tableau des syllabes de l'étape, à toucher et à lire ;
//   trouverLettre  retrouver la lettre parmi d'autres (ou la petite lettre
//                  d'une capitale) ;
//   sonInitial     quel mot commence par ce son ? (trois dessins) ;
//   assembler      faire une syllabe : une consonne, puis une voyelle ;
//   lireMot        lire un mot et toucher son dessin ;
//   ordreSyllabes  remettre les syllabes d'un mot dans l'ordre ;
//   lirePhrase     lire une phrase et toucher le dessin qui va avec ;
//   texte          un petit texte à lire, phrase par phrase (rien à répondre) ;
//   question       une question sur le texte, dans la langue.

import { melanger } from './exercices.js';

export const NIVEAUX = ['lettres', 'syllabes', 'mots', 'phrases', 'textes'];
export const NOMS_NIVEAUX = {
  lettres: 'Les lettres',
  syllabes: 'Les syllabes',
  mots: 'Les mots',
  phrases: 'Les phrases',
  textes: 'Les petits textes',
};
export const VOYELLES = ['a', 'e', 'i', 'o', 'u'];

/** La clé de progression d'une étape : `lecons["<langue>/lire-<etape>"]`. */
export const cleLecture = (id) => `lire-${id}`;

/** Une lettre sans accent ni majuscule (pour comparer). */
const base = (c) => c.normalize('NFD').charAt(0).toLowerCase();
export const sansAccents = (s) => [...String(s ?? '').normalize('NFC')].map(base).join('');

/**
 * L'inventaire des graphies d'une langue : les lettres de l'alphabet et les
 * lettres combinées enseignées (ny, mb, sh…), les plus longues d'abord.
 */
export function inventaire(lecture) {
  const g = new Set((lecture?.alphabet ?? []).map((x) => sansAccents(x)));
  for (const e of lecture?.etapes ?? []) for (const l of e.lettres ?? []) g.add(sansAccents(l.graphie));
  return [...g].filter(Boolean).sort((a, b) => b.length - a.length || a.localeCompare(b));
}

/**
 * Découpe un mot en graphies (la plus longue d'abord : « mbote » -> mb o t e).
 * Rend des morceaux du texte d'origine (la casse est gardée : « Ny », « a »).
 * Ce qui n'est pas une lettre (espace, tiret, apostrophe) est ignoré.
 */
export function graphies(mot, inv) {
  const brut = [...String(mot ?? '').normalize('NFC')];
  const bas = brut.map(base);
  const r = [];
  let i = 0;
  while (i < brut.length) {
    if (!/[a-z]/.test(bas[i])) {
      i += 1;
      continue;
    }
    let pris = 1;
    for (const g of inv) {
      if (g.length > 1 && bas.slice(i, i + g.length).join('') === g) {
        pris = g.length;
        break;
      }
    }
    r.push(brut.slice(i, i + pris).join(''));
    i += pris;
  }
  return r;
}

const estVoyelle = (g) => VOYELLES.includes(sansAccents(g));

/**
 * Les syllabes d'un mot. Toutes les syllabes de ces langues sont ouvertes :
 * les consonnes s'accrochent à la voyelle qui suit (« ndako » -> nda-ko,
 * « muntu » -> mu-ntu), deux voyelles font deux syllabes (« mai » -> ma-i).
 * En kiswahili, un m devant une consonne fait syllabe à lui seul
 * (« mtoto » -> m-to-to), sauf devant b et w (« mbuzi », « mwana »).
 * `decoupe` (« ba-na ») passe avant tout calcul.
 */
export function syllabesDe(mot, { inv = [], langue = '', decoupe = null } = {}) {
  if (decoupe) return String(decoupe).split('-').filter(Boolean);
  const r = [];
  for (const partie of String(mot ?? '').split(/[\s-]+/).filter(Boolean)) {
    const g = graphies(partie, inv);
    let attaque = '';
    const s = [];
    for (let i = 0; i < g.length; i += 1) {
      const x = g[i];
      if (estVoyelle(x)) {
        s.push(attaque + x);
        attaque = '';
      } else if (langue === 'kiswahili' && sansAccents(x) === 'm' && !attaque && g[i + 1] && !estVoyelle(g[i + 1]) && !['b', 'w'].includes(sansAccents(g[i + 1]).charAt(0))) {
        s.push(x);
      } else attaque += x;
    }
    if (attaque) {
      if (s.length) s[s.length - 1] += attaque;
      else s.push(attaque);
    }
    r.push(...s);
  }
  return r;
}

/** Les mots d'une phrase (sans ponctuation). */
export const motsDePhrase = (t) => String(t ?? '').replace(/[.,!?;:«»"“”…()]/g, ' ').split(/\s+/).filter(Boolean);

/**
 * Les graphies apprises jusqu'à l'étape `index` incluse, dans les étapes de
 * déchiffrage (niveau « syllabes » et au-delà). Les étapes « lettres »
 * présentent l'alphabet, elles n'apprennent pas encore à déchiffrer.
 */
export function connuesJusqua(lecture, index) {
  const s = new Set();
  (lecture?.etapes ?? []).forEach((e, i) => {
    if (i <= index && e.niveau !== 'lettres') for (const l of e.lettres ?? []) s.add(sansAccents(l.graphie));
  });
  return s;
}

/** Un mot (ou une phrase) ne contient-il que des graphies déjà apprises ? */
export function dechiffrable(texte, connues, inv) {
  const g = motsDePhrase(texte).flatMap((m) => graphies(m, inv));
  return g.length > 0 && g.every((x) => connues.has(sansAccents(x)));
}

/** La capitale d'une graphie : « ny » -> « Ny », « b » -> « B ». */
export const capitale = (g) => (g ? g.charAt(0).toUpperCase() + g.slice(1) : g);

// Les lettres qu'un enfant confond : on les propose en priorité comme intrus.
const VOISINES = [['b', 'd', 'p', 'q'], ['m', 'n', 'u', 'w'], ['i', 'l', 'j', 't'], ['a', 'o', 'e', 'c'], ['f', 't'], ['v', 'w', 'y'], ['s', 'z', 'c'], ['k', 'g', 'h']];

function intrusLettres(cible, inv, n, alea) {
  const c = sansAccents(cible);
  const pool = inv.filter((g) => g !== c && (c.length > 1 ? g.length > 1 : g.length === 1));
  const proches = pool.filter((g) => VOISINES.some((v) => v.includes(c) && v.includes(g)) || (c.length > 1 && (g[0] === c[0] || g.slice(-1) === c.slice(-1))));
  const loin = pool.filter((g) => !proches.includes(g));
  // Trop peu de lettres combinées : on complète avec des lettres seules.
  const secours = inv.filter((g) => g !== c && g.length === 1 && !pool.includes(g));
  return [...melanger(proches, alea), ...melanger(loin, alea), ...melanger(secours, alea)].slice(0, n);
}

/** Les mots illustrés d'une étape (repères compris), sans doublon de dessin. */
function motsIllustres(etape) {
  const r = [];
  for (const l of etape.lettres ?? []) if (l.repere?.image) r.push(l.repere);
  for (const m of etape.mots ?? []) if (m.image) r.push(m);
  const vus = new Set();
  return r.filter((m) => !vus.has(m.mot) && vus.add(m.mot));
}

/** Tous les mots illustrés d'un parcours (pour les intrus), sans doublon. */
export function reserveImages(lecture) {
  const vus = new Set();
  const r = [];
  for (const e of lecture?.etapes ?? []) {
    for (const m of motsIllustres(e)) {
      if (vus.has(m.mot)) continue;
      vus.add(m.mot);
      r.push({ mot: m.mot, fr: m.fr, image: m.image });
    }
  }
  return r;
}

// n mots de la réserve aux dessins tous différents (et différents de `sauf`).
function autresImages(reserve, sauf, n, alea, filtre = () => true) {
  const pris = new Set(sauf.map((m) => m.image));
  const r = [];
  for (const m of melanger(reserve, alea)) {
    if (r.length >= n) break;
    if (pris.has(m.image) || sauf.some((s) => s.mot === m.mot) || !filtre(m)) continue;
    pris.add(m.image);
    r.push(m);
  }
  return r;
}

const premiereGraphie = (mot, inv) => sansAccents(graphies(mot, inv)[0] ?? '');

/** Place la bonne réponse parmi les intrus : { options, reponse }. */
function placer(bonne, intrus, alea) {
  const options = melanger([bonne, ...intrus], alea);
  return { options, reponse: options.indexOf(bonne) };
}

/**
 * Les exercices d'une étape, dans l'ordre où l'élève les fait.
 * d : { lecture (le parcours entier, ou au moins alphabet et étapes),
 *       index (la position de l'étape), reserve (reserveImages), inv,
 *       connues (Set des graphies apprises) }
 * Les éléments ont tous une `cle` unique ; `neutre: true` : rien à répondre.
 */
export function construireEtape(d, alea = Math.random) {
  const { lecture, index } = d;
  const etape = lecture.etapes[index];
  const inv = d.inv ?? inventaire(lecture);
  const reserve = d.reserve ?? reserveImages(lecture);
  const connues = d.connues ?? connuesJusqua(lecture, index);
  const langue = lecture.langue;
  const items = [];
  const ajouter = (x) => items.push({ ...x, cle: `${x.type}-${items.length}` });

  const lettres = etape.lettres ?? [];
  const illustres = motsIllustres(etape);
  const syllabesDuMot = (m) => syllabesDe(m.mot, { inv, langue, decoupe: m.decoupe });

  // 1. Chaque lettre de l'étape : la découvrir, la retrouver, l'entendre au début d'un mot.
  for (const l of lettres) {
    const g = sansAccents(l.graphie);
    const sesSyllabes = (etape.syllabes ?? []).filter((s) => sansAccents(s).startsWith(g));
    // Le mot-repère en morceaux, pour colorer la lettre étudiée (« ny » de nyama, pas son « n »).
    const morceaux = l.repere ? graphies(l.repere.mot, inv).map((x) => ({ g: x, cible: sansAccents(x) === g })) : [];
    ajouter({ type: 'lettre', neutre: true, lettre: l, morceaux, syllabes: sesSyllabes });
    const intrus = intrusLettres(l.graphie, inv, 3, alea);
    if (intrus.length >= 2) ajouter({ type: 'trouverLettre', montrer: l.graphie, cible: g, ...placer(g, intrus, alea) });
    if (etape.niveau === 'lettres' && intrus.length >= 2) {
      const autres = intrusLettres(l.graphie, inv, 3, alea);
      ajouter({ type: 'trouverLettre', montrer: capitale(l.graphie), capitale: true, cible: g, ...placer(g, autres, alea) });
    }
    const commencent = illustres.filter((m) => premiereGraphie(m.mot, inv) === g);
    if (commencent.length) {
      const bonne = commencent[Math.floor(alea() * commencent.length)];
      const intrusMots = autresImages(reserve, [bonne], 2, alea, (m) => premiereGraphie(m.mot, inv) !== g && sansAccents(m.mot).charAt(0) !== g.charAt(0));
      if (intrusMots.length === 2) ajouter({ type: 'sonInitial', graphie: l.graphie, ...placer(bonne, intrusMots, alea) });
    }
  }

  // 2. Les syllabes : les lire, puis en fabriquer (consonne + voyelle).
  if (etape.niveau === 'syllabes' && (etape.syllabes ?? []).length) {
    ajouter({ type: 'syllabes', neutre: true, syllabes: etape.syllabes });
    const simples = etape.syllabes.filter((s) => {
      const g = graphies(s, inv);
      return g.length === 2 && !estVoyelle(g[0]) && estVoyelle(g[1]);
    });
    for (const s of melanger(simples, alea).slice(0, 2)) {
      const [c, v] = graphies(s, inv).map(sansAccents);
      const consonnes = [c, ...intrusLettres(c, inv, inv.length, alea).filter((x) => !estVoyelle(x)).slice(0, 2)];
      const voyelles = [v, ...melanger(VOYELLES.filter((x) => x !== v), alea).slice(0, 2)];
      if (consonnes.length < 2) continue;
      ajouter({ type: 'assembler', cible: sansAccents(s), consonnes: melanger(consonnes, alea), voyelles: melanger(voyelles, alea) });
    }
  }

  // 3. Lire des mots : d'abord ceux qu'on sait déchiffrer, puis les autres.
  if (etape.niveau !== 'lettres') {
    const tri = (t) => [...melanger(t.filter((m) => dechiffrable(m.mot, connues, inv)), alea), ...melanger(t.filter((m) => !dechiffrable(m.mot, connues, inv)), alea)];
    const nbLire = { syllabes: 2, mots: 4, phrases: 2, textes: 1 }[etape.niveau] ?? 2;
    for (const m of tri(illustres).slice(0, nbLire)) {
      const intrusMots = autresImages(reserve, [m], 2, alea);
      if (intrusMots.length === 2) ajouter({ type: 'lireMot', mot: m, ...placer(m, intrusMots, alea) });
    }
    const nbOrdre = { syllabes: 2, mots: 3, phrases: 2, textes: 0 }[etape.niveau] ?? 0;
    const longs = (etape.mots ?? []).filter((m) => {
      const s = syllabesDuMot(m);
      return s.length >= 2 && s.length <= 5 && new Set(s.map(sansAccents)).size === s.length;
    });
    for (const m of tri(longs).slice(0, nbOrdre)) {
      const syllabes = syllabesDuMot(m);
      let tuiles = melanger(syllabes, alea);
      for (let k = 0; k < 5 && tuiles.join('') === syllabes.join(''); k += 1) tuiles = melanger(syllabes, alea);
      if (tuiles.join('') === syllabes.join('')) tuiles = [...syllabes].reverse();
      ajouter({ type: 'ordreSyllabes', mot: m, syllabes, tuiles });
    }
  }

  // 4. Les phrases : lire, puis toucher le dessin qui va avec.
  for (const p of etape.phrases ?? []) {
    if (!p.image || !(p.intrus ?? []).length) continue;
    const intrus = p.intrus.slice(0, 2).map((image) => ({ image }));
    ajouter({ type: 'lirePhrase', phrase: { texte: p.texte, fr: p.fr }, ...placer({ image: p.image }, intrus, alea) });
  }

  // 5. Le petit texte, puis ses questions.
  if (etape.texte) {
    ajouter({ type: 'texte', neutre: true, texte: etape.texte });
    for (const q of etape.texte.questions ?? []) {
      const bonne = q.options[q.reponse];
      const options = melanger(q.options, alea);
      ajouter({ type: 'question', question: q.question, fr: q.fr, options, reponse: options.indexOf(bonne) });
    }
  }
  return items;
}

/** Un exercice compte-t-il dans la précision ? */
export const estNoteLecture = (x) => !x.neutre;

/** La réponse « assembler » : la consonne et la voyelle forment-elles la syllabe ? */
export const syllabeJuste = (item, consonne, voyelle) => `${consonne}${voyelle}` === item.cible;

/** La réponse « ordreSyllabes » : les tuiles posées refont-elles le mot ? */
export const ordreJuste = (item, posees) => sansAccents(posees.join('')) === sansAccents(item.syllabes.join(''));

/** Tous les textes d'une étape qui peuvent avoir une voix (lettres, syllabes, mots, phrases, texte). */
export function textesEtape(etape) {
  const t = [];
  for (const l of etape.lettres ?? []) t.push(l.graphie, l.repere?.mot);
  t.push(...(etape.syllabes ?? []));
  for (const m of etape.mots ?? []) t.push(m.mot);
  for (const p of etape.phrases ?? []) t.push(p.texte);
  for (const p of etape.texte?.phrases ?? []) t.push(p.texte);
  for (const q of etape.texte?.questions ?? []) t.push(q.question);
  return [...new Set(t.filter(Boolean))];
}
