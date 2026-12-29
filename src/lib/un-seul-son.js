// Un seul son a la fois sur tout le site : quand un son demarre, celui qui jouait s'arrete.
// Vaut pour les <audio> de la page (lecture, autoPlay, controles natifs) et pour les new Audio()
// jamais attaches au document. Ignores : un media muet, et un son marque tolobaLibre (le silence du moteur de musique).
let installe = false;
let courant = null;

function prendre(el) {
  if (!el || el.tolobaLibre || el.muted) return;
  if (courant && courant !== el && !courant.paused) courant.pause();
  courant = el;
}

export function unSeulSon() {
  if (installe || typeof window === 'undefined' || !window.HTMLMediaElement) return;
  installe = true;
  const jouer = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function play(...args) {
    prendre(this);
    return jouer.apply(this, args);
  };
  document.addEventListener('play', (e) => prendre(e.target), true);
}

/** Un son joue-t-il deja ? (une scene qui arrive a l'ecran ne coupe pas ce que la personne ecoute) */
export function unSonJoue() {
  return !!(courant && !courant.paused && !courant.ended);
}
