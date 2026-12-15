// LOBINAYO Toloba. Les corrections faites dans l'administration.
//
// Le cours vit en JSON dans ce depot. L'administration (toloba.lobinayo.com/admin,
// onglet Contenus) enregistre des corrections en base ; a la construction du
// site, outils/tirer-corrections.mjs (prebuild) les ecrit dans
// src/lib/langues/corrections.json, et lireCours / lireDictionnaire /
// lireConversations / lireChansons les appliquent au fichier d'origine.
//
// Une correction : { langue, fichier, chemin, valeur } ou { …, masque: true }.
//   fichier : cours | conversations | chansons | dictionnaire
//   chemin  : « unites/0/lecons/1/phrases/3/fr », indices du fichier D'ORIGINE
//
// L'ORDRE COMPTE. Les chemins designent le fichier tel qu'il est dans le depot :
// on remplace d'abord toutes les valeurs, puis on retire les elements masques,
// et dans un meme tableau du plus grand indice au plus petit, pour qu'un
// retrait ne decale pas les indices des suivants. Un chemin qui ne mene nulle
// part (le fichier a change depuis) est ignore, sans erreur.
//
// Module pur : il ne lit aucun fichier (les tests l'appellent directement).

const morceaux = (chemin) => String(chemin).split('/').filter(Boolean);
const cle = (parent, m) => (Array.isArray(parent) ? Number(m) : m);

/** Le parent d'un chemin et la derniere cle, ou null si le chemin ne mene nulle part. */
function atteindre(objet, chemin) {
  const ms = morceaux(chemin);
  if (!ms.length) return null;
  let parent = objet;
  for (const m of ms.slice(0, -1)) {
    if (parent == null || typeof parent !== 'object') return null;
    const k = cle(parent, m);
    if (Array.isArray(parent) && (!Number.isInteger(k) || k < 0 || k >= parent.length)) return null;
    if (!Array.isArray(parent) && !Object.prototype.hasOwnProperty.call(parent, k)) return null;
    parent = parent[k];
  }
  if (parent == null || typeof parent !== 'object') return null;
  const dernier = cle(parent, ms[ms.length - 1]);
  if (Array.isArray(parent) && (!Number.isInteger(dernier) || dernier < 0)) return null;
  return { parent, dernier };
}

/**
 * Applique les corrections d'un fichier a son contenu brut (modifie l'objet et
 * le renvoie). `corrections` : la liste complete, filtree ici par langue et fichier.
 */
export function appliquerCorrections(objet, corrections, { langue, fichier } = {}) {
  if (!objet || !Array.isArray(corrections) || !corrections.length) return objet;
  const miennes = corrections.filter((c) => c && (!langue || c.langue === langue) && (!fichier || c.fichier === fichier) && typeof c.chemin === 'string');
  if (!miennes.length) return objet;

  // 1. Les valeurs. Un tableau accepte une valeur a un indice existant, ou juste apres le dernier.
  for (const c of miennes.filter((x) => !x.masque && 'valeur' in x)) {
    const a = atteindre(objet, c.chemin);
    if (!a) continue;
    if (Array.isArray(a.parent) && a.dernier > a.parent.length) continue;
    a.parent[a.dernier] = c.valeur;
  }

  // 2. Les masques, resolus AVANT tout retrait (les chemins sont ceux d'origine).
  const cibles = [];
  for (const c of miennes.filter((x) => x.masque)) {
    const a = atteindre(objet, c.chemin);
    if (!a) continue;
    if (Array.isArray(a.parent) ? a.dernier < a.parent.length : Object.prototype.hasOwnProperty.call(a.parent, a.dernier)) cibles.push(a);
  }
  // Les cles d'objet d'abord (sans effet sur les indices), puis les tableaux,
  // du plus grand indice au plus petit.
  for (const a of cibles.filter((x) => !Array.isArray(x.parent))) delete a.parent[a.dernier];
  const parTableau = new Map();
  for (const a of cibles.filter((x) => Array.isArray(x.parent))) {
    if (!parTableau.has(a.parent)) parTableau.set(a.parent, new Set());
    parTableau.get(a.parent).add(a.dernier);
  }
  for (const [tableau, indices] of parTableau) {
    for (const i of [...indices].sort((x, y) => y - x)) tableau.splice(i, 1);
  }
  return objet;
}
