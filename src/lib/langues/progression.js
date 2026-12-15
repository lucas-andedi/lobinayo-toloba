// LOBINAYO Learning. Langues du Congo : la progression de l'eleve, gardee sur
// l'appareil (localStorage), comme les autres sections du site.
//
//   - les lecons faites (et la meilleure precision) ;
//   - les points gagnes, jour par jour, d'ou se deduisent la serie de jours
//     et l'objectif du jour ;
//   - pour chaque mot appris, sa boite de revision (repetition espacee).
//
// LA REVISION ESPACEE. Un mot rate revient le lendemain ; un mot reussi revient
// de plus en plus tard : 1, 3, 7, 16, 35 jours (cinq boites). C'est le principe
// des cartes de Leitner, la forme la plus simple de ce qui marche le mieux pour
// retenir du vocabulaire : revoir un mot juste avant de l'oublier.
//
// Rien ici n'est une protection : ces points ne vont pas au classement public
// (le serveur seul credite des points, cf. lib/classement.js).

const CLE = 'lobinayo:langues';
const VERSION = 1;
const INTERVALLES = [0, 1, 3, 7, 16, 35];
export const OBJECTIFS = [
  { points: 10, nom: 'Tranquille', detail: 'une leçon par jour' },
  { points: 30, nom: 'Régulier', detail: 'environ trois leçons' },
  { points: 50, nom: 'Sérieux', detail: 'environ cinq leçons' },
];

const vide = () => ({ v: VERSION, objectif: 30, jours: {}, lecons: {}, mots: {} });

/** La date locale du jour, AAAA-MM-JJ (Kinshasa ou ailleurs : l'heure de l'appareil). */
export function aujourdhui(d = new Date()) {
  const z = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

function decaler(jour, n) {
  const [a, m, j] = jour.split('-').map(Number);
  return aujourdhui(new Date(a, m - 1, j + n));
}

export function lire() {
  try {
    const brut = window.localStorage.getItem(CLE);
    const e = brut ? JSON.parse(brut) : null;
    return e && e.v === VERSION ? { ...vide(), ...e } : vide();
  } catch {
    return vide();
  }
}

export function ecrire(e) {
  try {
    window.localStorage.setItem(CLE, JSON.stringify(e));
    window.dispatchEvent(new Event('langues-progres'));
  } catch {
    // stockage plein ou refuse : la lecon reste faite pour cette visite
  }
  return e;
}

/** Les points de toute la vie, et ceux du jour. */
export function points(e, jour = aujourdhui()) {
  const total = Object.values(e.jours).reduce((s, x) => s + x, 0);
  return { total, jour: e.jours[jour] ?? 0 };
}

/**
 * La serie : le nombre de jours d'affilee avec au moins une lecon, en
 * comptant aujourd'hui s'il y en a deja une, sinon a partir d'hier (la serie
 * n'est pas perdue tant que la journee n'est pas finie).
 *
 * UNE SERIE BIENVEILLANTE. Un jour manque est pardonne une fois par semaine
 * de serie (un jour de deuil, une coupure de courant, un telephone sans
 * credit) : la serie saute ce jour sans le compter. Deux jours manques de
 * suite, elle repart a zero. Les applications qui punissent chaque oubli
 * fabriquent de l'angoisse, pas des eleves.
 */
export function serie(e, jour = aujourdhui()) {
  let j = e.jours[jour] ? jour : decaler(jour, -1);
  let n = 0;
  let pardonnes = 0;
  let depuisPardon = 7;
  for (;;) {
    if (e.jours[j]) {
      n += 1;
      depuisPardon += 1;
      j = decaler(j, -1);
    } else if (n > 0 && depuisPardon >= 7 && e.jours[decaler(j, -1)]) {
      pardonnes += 1;
      depuisPardon = 0;
      j = decaler(j, -1);
    } else break;
  }
  return { jours: n, pardonnes, faiteAujourdhui: Boolean(e.jours[jour]) };
}

/** Les 7 derniers jours, pour le petit calendrier. */
export function semaine(e, jour = aujourdhui()) {
  return Array.from({ length: 7 }, (_, i) => {
    const j = decaler(jour, i - 6);
    return { jour: j, points: e.jours[j] ?? 0 };
  });
}

export const cleLecon = (langue, id) => `${langue}/${id}`;
export const leconFaite = (e, langue, id) => Boolean(e?.lecons[cleLecon(langue, id)]);

/**
 * Enregistre une lecon (ou une revision) terminee.
 * resultats : { [motId]: true|false } pour la revision espacee.
 */
export function terminer(e, { langue, lecon, gagnes, precision, resultats = {} }, jour = aujourdhui()) {
  const n = structuredClone(e);
  n.jours[jour] = (n.jours[jour] ?? 0) + gagnes;
  if (lecon) {
    const k = cleLecon(langue, lecon);
    const avant = n.lecons[k];
    n.lecons[k] = { fois: (avant?.fois ?? 0) + 1, meilleure: Math.max(avant?.meilleure ?? 0, precision), date: jour };
  }
  for (const [id, juste] of Object.entries(resultats)) {
    const k = `${langue}/${id}`;
    const m = n.mots[k] ?? { b: 0, vu: 0, rate: 0 };
    m.vu += 1;
    if (juste) m.b = Math.min(5, m.b + 1);
    else {
      m.rate += 1;
      m.b = 1;
    }
    m.p = decaler(jour, INTERVALLES[m.b] || 1);
    n.mots[k] = m;
  }
  return n;
}

/**
 * Les mots d'une langue a revoir aujourd'hui (les plus en retard d'abord).
 * PLAFOND : 20 par seance. Une avalanche de revisions dues d'un coup est la
 * premiere raison d'abandonner les cartes de revision ; le reste attend demain.
 */
export const PLAFOND_REVISION = 20;
export function motsDuJour(e, langue, jour = aujourdhui()) {
  return Object.entries(e.mots)
    .filter(([k, m]) => k.startsWith(`${langue}/`) && m.p <= jour)
    .sort((a, b) => (a[1].p < b[1].p ? -1 : a[1].p > b[1].p ? 1 : a[1].b - b[1].b))
    .map(([k]) => k.slice(langue.length + 1));
}

/** Combien de mots appris, et combien bien ancres (boite 4 ou 5). */
export function bilanMots(e, langue) {
  const mots = Object.entries(e.mots).filter(([k]) => k.startsWith(`${langue}/`));
  return { appris: mots.length, ancres: mots.filter(([, m]) => m.b >= 4).length };
}

/**
 * Fusionne deux progressions sans rien perdre ni compter deux fois. La meme
 * regle que le serveur (lobinayo-backend/src/services/toloba.js,
 * fusionnerProgression) : la synchronisation fusionne aussi cote appareil,
 * pour ne pas effacer une lecon finie pendant l'aller-retour avec le serveur.
 *   - jours : le plus grand nombre de points de chaque jour ;
 *   - lecons : le plus de passages, la meilleure precision, la date la plus recente ;
 *   - mots : la fiche la plus vue (a egalite, la revision la plus lointaine) ;
 *   - objectif : celui de `b` (l'appareil).
 */
export function fusionner(a, b) {
  const x = a && typeof a === 'object' ? a : {};
  const y = b && typeof b === 'object' ? b : {};
  const jours = { ...(x.jours || {}) };
  for (const [j, p] of Object.entries(y.jours || {})) jours[j] = Math.max(jours[j] || 0, Number(p) || 0);
  const lecons = { ...(x.lecons || {}) };
  for (const [k, l] of Object.entries(y.lecons || {})) {
    const z = lecons[k];
    lecons[k] = z
      ? { fois: Math.max(z.fois || 0, l.fois || 0), meilleure: Math.max(z.meilleure || 0, l.meilleure || 0), date: (z.date || '') > (l.date || '') ? z.date : l.date }
      : l;
  }
  const mots = { ...(x.mots || {}) };
  for (const [k, m] of Object.entries(y.mots || {})) {
    const z = mots[k];
    if (!z || (m.vu || 0) > (z.vu || 0) || ((m.vu || 0) === (z.vu || 0) && (m.p || '') > (z.p || ''))) mots[k] = m;
  }
  return { v: VERSION, objectif: y.objectif ?? x.objectif ?? 30, jours, lecons, mots };
}

/** Rien de fait sur cet appareil (ni points, ni lecon, ni mot). */
export const estVide = (e) => !e || (!Object.keys(e.jours || {}).length && !Object.keys(e.lecons || {}).length && !Object.keys(e.mots || {}).length);

/** Oublie la progression de l'appareil (a la deconnexion, une fois synchronisee). */
export function effacer() {
  try {
    window.localStorage.removeItem(CLE);
    window.dispatchEvent(new Event('langues-progres'));
  } catch {
    // rien a faire
  }
}
