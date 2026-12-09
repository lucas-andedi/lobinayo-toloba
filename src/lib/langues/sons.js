// LOBINAYO Toloba. Les petits sons de reussite et d'erreur, fabriques par le
// navigateur (Web Audio) : aucun fichier a telecharger, rien a payer en donnees.
// Coupables d'un clic dans le lecteur ; le choix est garde sur l'appareil.

const CLE = 'lobinayo:langues:sons';
let ctx = null;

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

export function jouerSon(genre) {
  if (typeof window === 'undefined' || !sonsActifs()) return;
  try {
    ctx = ctx ?? new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    if (genre === 'juste') {
      note(660, 0, 0.18);
      note(990, 0.09, 0.28);
    } else if (genre === 'faux') {
      note(220, 0, 0.22, 0.1, 'triangle');
      note(185, 0.12, 0.3, 0.1, 'triangle');
    } else if (genre === 'fin') {
      [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.11, 0.35, 0.1));
    }
  } catch {
    // pas de Web Audio : on se passe du son
  }
}
