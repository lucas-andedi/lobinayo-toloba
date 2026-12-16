// LOBINAYO Toloba. LA MESURE D'AUDIENCE, ANONYME.
//
// Ce qu'on compte : les pages vues, les lecons commencees et finies, les
// ecoutes, les recherches du dictionnaire, les traductions, les parties de jeu… pour savoir ce
// qui sert et ce qui ne sert pas. Ce qu'on NE garde PAS : ni nom, ni adresse IP,
// ni cookie. L'appareil tire un identifiant au hasard (localStorage), qui ne
// dit rien de la personne ; s'il est efface, le visiteur redevient nouveau.
//
//   suivre('lecon-fin', { l: 'lingala', k: 'u01-l1', n: 85 });
//
// Les evenements partent par paquets (toutes les 5 s, et quand la page se
// ferme) vers POST /api/langues/stats. Aucune erreur n'est jamais montree :
// une mesure perdue ne doit rien casser.

const TYPES = new Set(['vue', 'lecon-debut', 'lecon-fin', 'revision-fin', 'conversation', 'chanson', 'dico', 'ecoute', 'jeu', 'signalement', 'studio-envoi', 'candidature', 'traduction']);
const LANGUES = new Set(['lingala', 'kiswahili', 'kikongo', 'tshiluba']);
const CLE = 'toloba-visiteur';
const API = process.env.NEXT_PUBLIC_API_URL ?? '';

let file = [];
let minuteur = null;
let branche = false;
let visiteur = null;

function identifiant() {
  if (visiteur) return visiteur;
  const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const neuf = () => {
    const t = new Uint8Array(16);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(t);
    else for (let i = 0; i < t.length; i += 1) t[i] = Math.floor(Math.random() * 256);
    return Array.from(t, (x) => alphabet[x % alphabet.length]).join('');
  };
  try {
    visiteur = window.localStorage.getItem(CLE);
    if (!visiteur || !/^[A-Za-z0-9]{16}$/.test(visiteur)) {
      visiteur = neuf();
      window.localStorage.setItem(CLE, visiteur);
    }
  } catch {
    // Stockage refuse (navigation privee) : un identifiant pour la seule visite.
    visiteur = visiteur || neuf();
  }
  return visiteur;
}

/** Envoie ce qui attend. `fermeture` : la page se ferme, il faut keepalive. */
function vider() {
  clearTimeout(minuteur);
  minuteur = null;
  if (!file.length || typeof window === 'undefined') return;
  // En developpement sans API distante, on ne mesure rien.
  if (!API) {
    file = [];
    return;
  }
  const paquets = [];
  while (file.length) paquets.push(file.splice(0, 25));
  const v = identifiant();
  for (const e of paquets) {
    try {
      fetch(`${API}/api/langues/stats`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ v, e }),
        keepalive: true,
        credentials: 'omit',
      }).catch(() => {});
    } catch {
      // rien : une mesure perdue
    }
  }
}

function brancher() {
  if (branche || typeof window === 'undefined') return;
  branche = true;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') vider();
  });
  window.addEventListener('pagehide', vider);
}

/**
 * Note un evenement. t : un des TYPES ; l : la langue ; k : une cle courte
 * (chemin, identifiant de lecon…) ; n : un nombre (score en %…).
 */
export function suivre(t, { l, k, n } = {}) {
  if (typeof window === 'undefined' || !TYPES.has(t)) return;
  try {
    brancher();
    const e = { t };
    if (l && LANGUES.has(l)) e.l = l;
    if (k != null && k !== '') e.k = String(k).slice(0, 120);
    if (Number.isFinite(n)) e.n = Math.max(0, Math.min(100000, Math.round(n)));
    file.push(e);
    if (file.length >= 25) vider();
    else if (!minuteur) minuteur = setTimeout(vider, 5000);
  } catch {
    // jamais d'erreur visible
  }
}

/** La langue d'un chemin du site (/lingala/lecon/… -> lingala), ou undefined. */
export function langueDuChemin(chemin) {
  const premier = String(chemin || '').split('/')[1];
  return LANGUES.has(premier) ? premier : undefined;
}
