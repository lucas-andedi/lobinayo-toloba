// Les sons des pages d'accueil se telechargent en arriere-plan, avant le clic :
// quand le visiteur appuie sur lecture, le son est deja dans la memoire et part
// tout de suite.
//
//   precharger(srcs, { prioritaire })  met des sons dans la file (deux a la fois)
//   pret(url)                          l'adresse en memoire si le son est arrive
//
// Les donnees mobiles coutent cher : rien n'est precharge en mode « economie de
// donnees » ou en 2G, sauf le son que l'on montre du doigt (survol, toucher).
// Le reste de la page ne charge que les sons des sections qui approchent.

const prets = new Map();
const vus = new Set();
const file = [];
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
  try {
    const r = await fetch(url);
    if (!r.ok) return;
    prets.set(url, URL.createObjectURL(await r.blob()));
  } catch {
    vus.delete(url); // on retentera au prochain appel
  }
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
