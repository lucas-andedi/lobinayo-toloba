// LOBINAYO Toloba. Les petits sons de l'appli : bonne reponse, erreur, paire
// trouvee, serie de bonnes reponses, fin de lecon, serie de jours, toucher.
//
// Ce sont de vrais sons (likembe, marimba, guitare), sept fichiers de 54 Ko en
// tout dans public/sons/, charges une seule fois puis joues sans delai depuis
// la memoire. Le service worker les garde : ils marchent ensuite hors ligne.
// Tant qu'un fichier n'est pas arrive (premier clic, reseau lent), on joue a
// sa place un petit son fabrique par le navigateur.
// Coupables d'un clic dans le lecteur ; le choix est garde sur l'appareil.

const CLE = 'lobinayo:langues:sons';
const GENRES = ['juste', 'faux', 'paire', 'combo', 'fin', 'serie', 'tap'];
// Volume de chaque son, pour qu'aucun ne couvre les voix des lecons.
const VOLUME = { juste: 0.8, faux: 0.7, paire: 0.65, combo: 0.75, fin: 0.8, serie: 0.8, tap: 0.5 };

let ctx = null;
let charge = null;
const tampons = {};

export function sonsActifs() {
  try {
    return window.localStorage.getItem(CLE) !== 'non';
  } catch {
    return true;
  }
}

export function reglerSons(oui) {
  try {
    window.localStorage.setItem(CLE, oui ? 'oui' : 'non');
  } catch {
    // tant pis : le reglage vaut pour cette visite
  }
}

function contexte() {
  ctx = ctx ?? new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

/** Charge les sons en memoire (une fois). A appeler a l'ouverture d'une lecon ou d'un jeu. */
export function prechargerSons() {
  if (typeof window === 'undefined' || charge) return charge;
  // Decodage dans un contexte HORS LIGNE : creer le vrai AudioContext avant
  // tout geste du visiteur fait avertir le navigateur (lecture automatique
  // bloquee). Un AudioBuffer ne depend pas du contexte qui l'a decode : celui
  // du premier son joue, cree pendant le clic, le lira tel quel.
  let c;
  try {
    const Hors = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    c = Hors ? new Hors(1, 1, 44100) : contexte();
  } catch {
    return null;
  }
  charge = Promise.all(
    GENRES.map(async (g) => {
      try {
        const r = await fetch(`/sons/${g}.mp3`);
        if (!r.ok) return;
        const octets = await r.arrayBuffer();
        tampons[g] = await new Promise((ok, ko) => c.decodeAudioData(octets, ok, ko));
      } catch {
        // ce son restera fabrique
      }
    }),
  );
  return charge;
}

function note(freq, debut, duree, volume = 0.12, forme = 'sine') {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = forme;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, ctx.currentTime + debut);
  g.gain.linearRampToValueAtTime(volume, ctx.currentTime + debut + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + debut + duree);
  o.connect(g).connect(ctx.destination);
  o.start(ctx.currentTime + debut);
  o.stop(ctx.currentTime + debut + duree + 0.05);
}

function fabrique(genre) {
  if (genre === 'juste' || genre === 'paire') {
    note(660, 0, 0.18);
    note(990, 0.09, 0.28);
  } else if (genre === 'faux') {
    note(220, 0, 0.22, 0.1, 'triangle');
    note(185, 0.12, 0.3, 0.1, 'triangle');
  } else if (genre === 'combo') {
    [660, 784, 990, 1320].forEach((f, i) => note(f, i * 0.07, 0.25, 0.09));
  } else if (genre === 'fin' || genre === 'serie') {
    [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.11, 0.35, 0.1));
  } else if (genre === 'tap') {
    note(1200, 0, 0.05, 0.04, 'triangle');
  }
}

/** Joue un son : juste, faux, paire, combo, fin, serie ou tap. */
export function jouerSon(genre) {
  if (typeof window === 'undefined' || !sonsActifs()) return;
  try {
    const c = contexte();
    if (!charge) prechargerSons();
    const t = tampons[genre];
    if (!t) {
      fabrique(genre);
      return;
    }
    const s = c.createBufferSource();
    const g = c.createGain();
    s.buffer = t;
    g.gain.value = VOLUME[genre] ?? 0.7;
    s.connect(g).connect(c.destination);
    s.start();
  } catch {
    // pas de Web Audio : on se passe du son
  }
}
