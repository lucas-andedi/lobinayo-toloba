// TOLOBA. L'espace « Pratiquer » : la logique commune aux jeux et aux cartes.
//
// Tout part de la meme fiche de mot que la revision espacee (progression.js,
// e.mots["langue/id"] = { b, vu, rate, p }). Deux champs s'y ajoutent :
//   f  : le mot est dans les favoris de l'eleve ;
//   d  : le mot a ete ajoute a la main (« ajouter a mes mots »).
// Ces champs voyagent avec la fiche : la fusion serveur garde la fiche entiere.
//
// Chaque jeu renvoie des resultats { id: juste } enregistres comme une
// revision : jouer fait avancer les mots dans leurs boites, comme reviser.

import { aujourdhui, motsDuJour } from './progression';
import { melanger, normaliser } from './exercices';

/** Les niveaux du chemin, par tranches de dix unites. */
export const NIVEAUX = [
  { n: 1, code: 'N1', nom: 'Débutant', de: 1, a: 10 },
  { n: 2, code: 'N2', nom: 'Élémentaire', de: 11, a: 20 },
  { n: 3, code: 'N3', nom: 'Intermédiaire', de: 21, a: 30 },
  { n: 4, code: 'N4', nom: 'Intermédiaire supérieur', de: 31, a: 99 },
];

export function niveauDe(uniteId) {
  const k = Number(String(uniteId || '').replace(/\D/g, '')) || 1;
  return NIVEAUX.find((x) => k >= x.de && k <= x.a)?.n ?? 1;
}

/** id du mot -> id de l'unite ou il apparait la premiere fois. */
export function unitesDesMots(cours) {
  const r = {};
  for (const u of cours.unites) for (const l of u.lecons) for (const id of l.nouveaux || []) if (!r[id]) r[id] = u.id;
  return r;
}

const fiche = (e, langue, id) => e?.mots?.[`${langue}/${id}`];

/** La solidite d'un mot, de 0 (pas appris) a 4 barres. */
export function force(m) {
  if (!m || !m.vu) return 0;
  if (m.b >= 5) return 4;
  if (m.b >= 4) return 3;
  if (m.b >= 2 && (m.rate || 0) <= m.vu / 2) return 2;
  return 1;
}

/** Les mots de l'eleve dans une langue, avec leur fiche. */
export function mesMots(e, langue) {
  return Object.entries(e?.mots || {})
    .filter(([k]) => k.startsWith(`${langue}/`))
    .map(([k, m]) => ({ id: k.slice(langue.length + 1), ...m }));
}

/** Difficiles : rates au moins une fois et encore fragiles, les plus rates d'abord. */
export function difficiles(e, langue) {
  return mesMots(e, langue)
    .filter((m) => m.vu && (m.rate || 0) >= 1 && m.b <= 3)
    .sort((a, b) => (b.rate || 0) / b.vu - (a.rate || 0) / a.vu || a.b - b.b)
    .map((m) => m.id);
}

export const favoris = (e, langue) => mesMots(e, langue).filter((m) => m.f).map((m) => m.id);
export const estFavori = (e, langue, id) => Boolean(fiche(e, langue, id)?.f);

/**
 * Met un mot en favori (ou l'en retire). Un mot jamais vu entre du meme coup
 * dans « mes mots » : il arrive en revision des aujourd'hui.
 */
export function basculerFavori(e, langue, id) {
  const n = structuredClone(e);
  const k = `${langue}/${id}`;
  const m = n.mots[k];
  if (m) n.mots[k] = { ...m, f: !m.f };
  else n.mots[k] = { b: 0, vu: 0, rate: 0, p: aujourdhui(), f: true, d: true };
  return n;
}

/** Ajoute un mot a « mes mots » sans le mettre en favori. */
export function ajouterMot(e, langue, id) {
  const k = `${langue}/${id}`;
  if (e.mots[k]) return e;
  const n = structuredClone(e);
  n.mots[k] = { b: 0, vu: 0, rate: 0, p: aujourdhui(), d: true };
  return n;
}

/**
 * Les sources de mots qu'on peut choisir pour un jeu :
 *   jour, difficiles, favoris, appris, niveau-N, unite-uXX
 */
export const SOURCES = [
  { cle: 'jour', nom: 'Mots du jour' },
  { cle: 'difficiles', nom: 'Mots difficiles' },
  { cle: 'favoris', nom: 'Mes favoris' },
  { cle: 'appris', nom: 'Tous mes mots' },
];

/**
 * Choisit les mots d'une seance. Si la source est vide (rien d'appris
 * encore), on prend les premiers mots du cours : un nouveau venu peut jouer
 * tout de suite, et ce qu'il trouve entre dans ses mots.
 */
export function choisirMots(e, langue, lexique, source = 'jour', n = 10, filtre = () => true) {
  const lex = new Map(lexique.map((m) => [m.id, m]));
  const ok = (id) => lex.has(id) && filtre(lex.get(id));
  let ids = [];
  if (source === 'difficiles') ids = difficiles(e, langue);
  else if (source === 'favoris') ids = favoris(e, langue);
  else if (source === 'appris') ids = melanger(mesMots(e, langue).map((m) => m.id));
  else if (source.startsWith('niveau-')) {
    const nv = Number(source.slice(7));
    ids = melanger(lexique.filter((m) => niveauDe(m.unite) === nv).map((m) => m.id));
  } else if (source.startsWith('unite-')) {
    const u = source.slice(6);
    ids = melanger(lexique.filter((m) => m.unite === u).map((m) => m.id));
  } else {
    ids = motsDuJour(e, langue);
    if (ids.filter(ok).length < n) {
      const deja = new Set(ids);
      ids = ids.concat(melanger(mesMots(e, langue).map((m) => m.id).filter((id) => !deja.has(id))));
    }
  }
  ids = ids.filter(ok);
  if (ids.length < Math.min(n, 4) && !source.startsWith('niveau-') && !source.startsWith('unite-')) {
    const deja = new Set(ids);
    ids = ids.concat(lexique.filter((m) => !deja.has(m.id) && filtre(m)).slice(0, 40).map((m) => m.id).sort(() => Math.random() - 0.5));
  }
  return ids.slice(0, n).map((id) => lex.get(id));
}

/** Le bilan par niveau, pour les statistiques. */
export function bilanNiveaux(e, langue, lexique, jour = aujourdhui()) {
  return NIVEAUX.map((nv) => {
    const mots = lexique.filter((m) => niveauDe(m.unite) === nv.n);
    let appris = 0;
    let somme = 0;
    let dus = 0;
    for (const m of mots) {
      const f = fiche(e, langue, m.id);
      if (f?.vu) {
        appris += 1;
        somme += Math.min(5, f.b) / 5;
        if (f.p <= jour) dus += 1;
      }
    }
    return { ...nv, total: mots.length, appris, dus, progression: mots.length ? Math.round((100 * somme) / mots.length) : 0 };
  }).filter((x) => x.total > 0);
}

/** Les lettres d'un mot, pour les jeux (sans espaces ni ponctuation). */
export const lettres = (mot) => [...normaliser(mot).replace(/[^a-z']/g, '').replace(/'/g, '')];

/** Un mot jouable dans une grille : un seul mot, 3 a 9 lettres. */
export const jouable = (m, max = 9) => {
  const l = lettres(m.mot);
  return !/\s/.test(m.mot.trim()) && l.length >= 3 && l.length <= max;
};

const ALPHABET = 'abdefgiklmnopstuy';

/**
 * Une grille de mots meles. Les mots sont places a l'horizontale, a la
 * verticale ou en diagonale (jamais a l'envers : on apprend a lire, pas a
 * dechiffrer). Les cases vides recoivent des lettres frequentes de la langue.
 */
export function grilleMotsMeles(mots, taille = 9, alea = Math.random) {
  const g = Array.from({ length: taille }, () => Array(taille).fill(null));
  const dirs = [[0, 1], [1, 0], [1, 1]];
  const places = [];
  for (const m of mots) {
    const l = lettres(m.mot);
    let fait = false;
    for (let essai = 0; essai < 200 && !fait; essai += 1) {
      const [dl, dc] = dirs[Math.floor(alea() * dirs.length)];
      const r0 = Math.floor(alea() * (taille - dl * (l.length - 1)));
      const c0 = Math.floor(alea() * (taille - dc * (l.length - 1)));
      if (r0 < 0 || c0 < 0) continue;
      const cases = l.map((_, i) => [r0 + dl * i, c0 + dc * i]);
      if (cases.every(([r, c], i) => g[r][c] === null || g[r][c] === l[i])) {
        cases.forEach(([r, c], i) => { g[r][c] = l[i]; });
        places.push({ id: m.id, cases });
        fait = true;
      }
    }
  }
  const frequentes = [...new Set(mots.flatMap((m) => lettres(m.mot)))].join('') + ALPHABET;
  for (const ligne of g) for (let c = 0; c < taille; c += 1) if (ligne[c] === null) ligne[c] = frequentes[Math.floor(alea() * frequentes.length)];
  return { grille: g, places };
}

/** Les lettres d'un mot melangees, avec quelques intruses. */
export function tuilesLettres(mot, intruses = 2, alea = Math.random) {
  const l = lettres(mot);
  const extra = Array.from({ length: intruses }, () => ALPHABET[Math.floor(alea() * ALPHABET.length)]);
  return melanger([...l, ...extra], alea).map((x, i) => ({ i, x }));
}

/** Les facons de pratiquer. `voix` : seulement les mots qui ont un son. */
export const MODES = [
  { cle: 'cartes', nom: 'Cartes illustrées', detail: 'Retourne la carte, dis si tu savais.', n: 12, famille: 'reviser' },
  { cle: 'ecoute', nom: 'Écoute', detail: 'Reconnais le mot que tu entends.', n: 10, famille: 'reviser', voix: true },
  { cle: 'ecriture', nom: 'Écriture', detail: 'Écris le mot à partir de son sens.', n: 10, famille: 'reviser' },
  { cle: 'parler', nom: 'Parler', detail: 'Écoute, répète, compare ta voix au modèle.', n: 8, famille: 'reviser', voix: true },
  { cle: 'meles', nom: 'Mots mêlés', detail: 'Trouve les mots cachés dans la grille.', n: 14, famille: 'jeu' },
  { cle: 'lettres', nom: 'Lettres mêlées', detail: 'Remets les lettres du mot dans l’ordre.', n: 12, famille: 'jeu' },
  { cle: 'paires', nom: 'Paires', detail: 'Relie chaque mot à son sens, vite.', n: 6, famille: 'jeu' },
];
export const modeDe = (cle) => MODES.find((m) => m.cle === cle);
