// Client API unifié (composants serveur et client).
//
// CE MODULE SERT DEUX MONDES, ET C'EST TOUT SON INTERET.
//
//   EN LIGNE (learning.lobinayo.com) : NEXT_PUBLIC_API_URL porte l'adresse de
//   l'API publique et le navigateur l'appelle directement. Il le faut : le
//   cookie de session est pose sur « .lobinayo.com », et seul un appel direct
//   depuis le navigateur l'emporte avec lui. Un relais cote serveur casserait
//   l'authentification sans rien dire.
//
//   HORS LIGNE (l'application installee dans une ecole) : il n'y a pas d'API
//   distante. NEXT_PUBLIC_API_URL est vide a la compilation ; le navigateur
//   appelle alors « /api/... » sur sa propre origine, que le serveur Next
//   relaie vers le petit serveur local qui rejoue le paquet de contenu. Le
//   rendu serveur, lui, ne peut pas se contenter d'un chemin relatif : il lit
//   API_INTERNE, une variable ordinaire donc evaluee au demarrage et non figee
//   a la compilation.
//
// NEXT_PUBLIC_API_URL est inline a la COMPILATION. C'est la raison pour
// laquelle l'application de bureau se construit a part, avec cette variable
// vide : on ne peut pas la changer apres coup.

const AU_SERVEUR = typeof window === 'undefined';

const BASE = AU_SERVEUR
  ? process.env.API_INTERNE || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4400'
  : process.env.NEXT_PUBLIC_API_URL ?? '';

export class ApiError extends Error {
  constructor(status, message, details, corps) {
    super(message);
    this.status = status;
    this.details = details;
    // Le corps entier de la reponse. Les refus de Boussole et des paiements
    // portent plus qu'un message : un « code » (CREDITS_EPUISES...), l'etat
    // des credits, un motif. Ne garder que « error » les rendait illisibles.
    this.corps = corps ?? null;
    this.code = corps?.code ?? null;
  }
}

/**
 * Appel API générique.
 * @param {string} path  ex: "/filieres"
 * @param {object} opts  { method, body, token, next, cache, surReponse }
 *   surReponse(res) : appelee avec la reponse brute, succes ou refus, pour
 *   lire un en-tete (X-Essais-Restants des essais offerts du compte Pro).
 */
export async function api(path, opts = {}) {
  const { method = 'GET', body, token, next, cache, headers = {}, surReponse } = opts;
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include',
    ...(next ? { next } : {}),
    ...(cache ? { cache } : {}),
  });

  if (typeof surReponse === 'function') {
    try {
      surReponse(res);
    } catch {
      // un lecteur d'en-tete ne doit jamais casser l'appel
    }
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && token) signalerSessionExpiree(path);
    throw new ApiError(res.status, data?.error || `Erreur ${res.status}`, data?.details, data);
  }
  return data;
}

/**
 * Prévient l'application qu'une session authentifiée n'est plus valable.
 *
 * POURQUOI PASSER PAR UN ÉVÉNEMENT : cette fonction est appelée depuis
 * n'importe quel composant, y compris pendant un rendu serveur. Elle ne peut
 * donc ni naviguer, ni toucher au contexte d'authentification. Le fournisseur
 * d'authentification, lui, est monté une seule fois et sait faire les deux : il
 * écoute, vide la session et renvoie vers la page de connexion.
 *
 * La condition « token » compte : un 401 sur un appel SANS jeton est le
 * fonctionnement normal d'un visiteur anonyme, en particulier au démarrage,
 * quand « /auth/refresh » répond 401 faute de cookie. Déclencher là-dessus
 * renverrait chaque visiteur vers la connexion sans raison.
 */
function signalerSessionExpiree(chemin) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('session:expiree', { detail: { chemin } }));
}

/**
 * Récupération de contenu public côté serveur, avec revalidation (cache ISR).
 * Renvoie `fallback` en cas d'erreur (API indisponible) pour ne jamais casser le rendu.
 */
export async function getPublic(path, { revalidate = 300, fallback = null } = {}) {
  try {
    return await api(path, { next: { revalidate } });
  } catch (e) {
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.warn(`[getPublic] ${path} indisponible:`, e.message);
    }
    return fallback;
  }
}

/**
 * Construit l'URL absolue d'un fichier servi par l'API.
 * Les routes de téléversement renvoient des chemins relatifs (ex. "/uploads/x.jpg") :
 * on les préfixe par l'origine de l'API. Les URL déjà absolues (http, https, data, blob)
 * sont renvoyées telles quelles.
 * @param {string} chemin
 * @returns {string}
 */
export function fichierUrl(chemin) {
  if (!chemin) return '';
  if (/^(https?:|data:|blob:)/i.test(chemin)) return chemin;
  return `${BASE}${chemin.startsWith('/') ? '' : '/'}${chemin}`;
}
