// Les sons des pages d'accueil se telechargent en arriere-plan, avant le clic :
// quand le visiteur appuie sur lecture, le son est deja dans la memoire et part
// tout de suite.
//
//   precharger(srcs, { prioritaire })  met des sons dans la file (deux a la fois)
//   pret(url)                          l'adresse en memoire si le son est arrive
//
// Les donnees mobiles coutent cher. Sans geste du visiteur, seul le premier son
// du haut de page part (Precharge immediat). Les autres sons d'une section ne
// partent que si on la survole a la souris, ou apres un premier toucher dedans.
// Rien du tout en mode « economie de donnees » ou en 2G, sauf le son montre du doigt.
// Un son qu'on lance pendant qu'il se telecharge : on coupe le prechargement,
// le lecteur le prend lui-meme (pas deux telechargements du meme fichier).

const prets = new Map();
const vus = new Set();
const file = [];
const enCours = new Map(); // url -> AbortController
let actifs = 0;
const MAX = 2;

export function economie() {
  if (typeof navigator === 'undefined') return false;
  const c = navigator.connection;
  return Boolean(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')));
}

export function pret(url) {
  return prets.get(url) ?? null;
}

async function charger(url) {
  const ctrl = new AbortController();
  enCours.set(url, ctrl);
  try {
    const r = await fetch(url, { signal: ctrl.signal });
    if (!r.ok) return;
    prets.set(url, URL.createObjectURL(await r.blob()));
  } catch {
    if (!ctrl.signal.aborted) vus.delete(url); // on retentera au prochain appel
  } finally {
    enCours.delete(url);
  }
}

/** Le lecteur prend ce son lui-meme : on ne le precharge plus. */
export function abandonner(url) {
  vus.add(url);
  const k = file.indexOf(url);
  if (k >= 0) file.splice(k, 1);
  enCours.get(url)?.abort();
}

function pomper() {
  while (actifs < MAX && file.length) {
    const url = file.shift();
    actifs += 1;
    charger(url).finally(() => {
      actifs -= 1;
      pomper();
    });
  }
}

/** urls : adresses deja versionnees (voir son()). */
export function prechargerUrls(urls, { prioritaire = false } = {}) {
  if (typeof window === 'undefined') return;
  if (!prioritaire && economie()) return;
  if (prioritaire) {
    // deja dans la file mais pas encore parti : il passe devant
    for (const u of urls) {
      const k = file.indexOf(u);
      if (k > 0) {
        file.splice(k, 1);
        file.unshift(u);
      }
    }
  }
  const neufs = urls.filter((u) => u && !vus.has(u));
  neufs.forEach((u) => vus.add(u));
  if (prioritaire) file.unshift(...neufs);
  else file.push(...neufs);
  pomper();
}
