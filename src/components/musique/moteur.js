'use client';

// LE MOTEUR SONORE DE « MUSIQUE ».
//
// Aucun fichier audio : chaque son est fabrique dans le navigateur par la Web
// Audio API, donc tout marche hors ligne. Un seul AudioContext pour le site,
// cree (ou reveille) au premier geste de l'eleve, comme l'exigent les
// navigateurs. Chaine de sortie :
//
//   voix -> bus sec ----------------\
//        -> bus d'echo (reverb) -----> compresseur -> volume -> analyseur -> haut-parleurs
//
// Le compresseur evite la saturation quand on plaque un accord ; la reverb,
// fabriquee elle aussi (bruit qui s'eteint), donne de la piece au son.
//
// window.__musique expose des compteurs (noeuds crees, sons joues, erreurs) et
// le niveau de sortie : les tests automatiques s'en servent pour verifier
// qu'un vrai son sort.

let ctx = null;
let sortie = null;
let echo = null;
let analyseur = null;
let volume = null;

const stats = { noeuds: 0, sons: 0, erreurs: [] };

function exposer() {
  if (typeof window === 'undefined') return;
  window.__musique = {
    stats,
    etat: () => ctx?.state ?? 'absent',
    niveau: () => {
      if (!analyseur) return 0;
      const t = new Float32Array(analyseur.fftSize);
      analyseur.getFloatTimeDomainData(t);
      let crete = 0;
      for (let i = 0; i < t.length; i += 1) crete = Math.max(crete, Math.abs(t[i]));
      return crete;
    },
  };
}

export function compter(n = 1) {
  stats.noeuds += n;
}

export function signalerErreur(e) {
  stats.erreurs.push(String(e?.message ?? e));
}

function reponseImpulsionnelle(c, duree = 1.8) {
  const n = Math.floor(c.sampleRate * duree);
  const buf = c.createBuffer(2, n, c.sampleRate);
  for (let canal = 0; canal < 2; canal += 1) {
    const d = buf.getChannelData(canal);
    for (let i = 0; i < n; i += 1) {
      const x = i / n;
      d[i] = (Math.random() * 2 - 1) * (1 - x) ** 3.2 * (i < 200 ? i / 200 : 1);
    }
  }
  return buf;
}

function construire() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) throw new Error('Web Audio indisponible');
  ctx = new AC({ latencyHint: 'interactive' });
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.knee.value = 12;
  comp.ratio.value = 4;
  comp.attack.value = 0.004;
  comp.release.value = 0.2;
  volume = ctx.createGain();
  volume.gain.value = 0.9;
  analyseur = ctx.createAnalyser();
  analyseur.fftSize = 1024;
  comp.connect(volume).connect(analyseur).connect(ctx.destination);

  sortie = ctx.createGain();
  sortie.gain.value = 0.8;
  sortie.connect(comp);

  const conv = ctx.createConvolver();
  // Le Convolver exige la frequence exacte du contexte : la reverb preparee
  // d'avance sert si elle correspond, sinon on la calcule juste apres ce
  // geste, pour ne pas retarder la premiere note.
  if (reverbPrete && reverbPrete.sampleRate === ctx.sampleRate) conv.buffer = reverbPrete;
  else setTimeout(() => {
    try {
      conv.buffer = reponseImpulsionnelle(ctx);
    } catch (e) {
      signalerErreur(e);
    }
  }, 0);
  echo = ctx.createGain();
  echo.gain.value = 0.22;
  echo.connect(conv).connect(comp);
  compter(8);
  exposer();
}

// LE DEVERROUILLAGE SUR TELEPHONE (rapporte par le proprietaire, 2026-10-11 :
// « on n'entend pas le son des instruments dans le telephone »).
//
// 1. Au doigt, « pointerdown » n'est PAS un geste qui autorise le son (Chrome
//    et Safari ne l'accordent qu'au relachement : pointerup, touchend, click).
//    Les instruments jouent sur pointerdown pour la latence : le contexte
//    restait donc endormi. On le reveille aussi au relachement, avec un son
//    vide joue dans le meme geste (exige par Safari).
// 2. iPhone en mode silencieux : le Web Audio est traite comme un son
//    « ambiant » et coupe. On demande la categorie « lecture » (Safari 17+),
//    et, pour les versions plus anciennes, on lance un <audio> muet en boucle
//    qui fait passer toute la page en categorie lecture.
// 3. Retour sur la page apres un appel ou un changement d'application : le
//    contexte peut etre « interrupted » ; on le relance au geste suivant.
//
// Le silence joue en boucle dure UNE SECONDE. L'ancien fichier ne contenait
// aucun echantillon (duree nulle) : en boucle, le lecteur du navigateur
// recommencait sans fin, et sur Chrome (ordinateur et Android, qui n'ont pas
// audioSession) les gestes suivants restaient bloques jusqu'a 40 secondes
// apres une dizaine de notes (mesure du 2026-10-12). Une seconde de silence
// (8 kHz, 8 bits, 8 Ko) se rejoue une fois par seconde, sans aucun cout.
function silenceWav() {
  const n = 8000;
  const b = new Uint8Array(44 + n);
  const v = new DataView(b.buffer);
  const ecrire = (o, t) => { for (let i = 0; i < t.length; i += 1) b[o + i] = t.charCodeAt(i); };
  ecrire(0, 'RIFF');
  v.setUint32(4, 36 + n, true);
  ecrire(8, 'WAVEfmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); // PCM
  v.setUint16(22, 1, true); // mono
  v.setUint32(24, 8000, true);
  v.setUint32(28, 8000, true);
  v.setUint16(32, 1, true);
  v.setUint16(34, 8, true);
  ecrire(36, 'data');
  v.setUint32(40, n, true);
  b.fill(128, 44); // le zero du PCM 8 bits
  let s = '';
  for (let i = 0; i < b.length; i += 1) s += String.fromCharCode(b[i]);
  return `data:audio/wav;base64,${btoa(s)}`;
}
let deverrouillageInstalle = false;
let audioMuet = null;

function deverrouiller() {
  if (!ctx) {
    try {
      construire();
    } catch {
      ctx = null;
      sortie = null;
      return;
    }
  }
  try {
    if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback';
  } catch { /* navigateur sans audioSession */ }
  if (!audioMuet && !navigator.audioSession) {
    try {
      audioMuet = new Audio(silenceWav());
      audioMuet.loop = true;
      audioMuet.tolobaLibre = true; // le silence qui garde le son ouvert : hors du « un seul son »
      audioMuet.setAttribute('playsinline', '');
      audioMuet.play().catch(() => { audioMuet = null; });
    } catch {
      audioMuet = null;
    }
  }
  if (ctx.state !== 'running') {
    ctx.resume().catch(signalerErreur);
    try {
      const b = ctx.createBuffer(1, 1, ctx.sampleRate);
      const s = ctx.createBufferSource();
      s.buffer = b;
      s.connect(ctx.destination);
      s.start(0);
    } catch { /* sans gravite */ }
  }
}

function installerDeverrouillage() {
  if (deverrouillageInstalle || typeof window === 'undefined') return;
  deverrouillageInstalle = true;
  const options = { capture: true, passive: true };
  ['pointerup', 'touchend', 'click', 'keydown'].forEach((t) => window.addEventListener(t, deverrouiller, options));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
  });
}

/** Le son est-il pret ? (faux tant que le navigateur n'a pas reveille le contexte) */
export const sonActif = () => !!ctx && ctx.state === 'running';

// La reverb calculee d'avance (avant le premier geste), pour que la premiere
// note ne paie pas ce calcul.
let reverbPrete = null;
export function preparerMoteur() {
  installerDeverrouillage();
  // Le contexte est cree tout de suite, endormi (le navigateur le veut ainsi
  // tant qu'il n'y a pas eu de geste) : le premier geste n'a plus qu'a le
  // reveiller, ce qui est presque instantane.
  if (!ctx && typeof window !== 'undefined') {
    try {
      construire();
    } catch {
      ctx = null;
      sortie = null;
    }
  }
  if (typeof AudioBuffer !== 'function' || reverbPrete) return;
  try {
    const sr = 48000; // la frequence la plus courante des cartes son actuelles
    reverbPrete = reponseImpulsionnelle({
      sampleRate: sr,
      createBuffer: (c, n, sr) => new AudioBuffer({ numberOfChannels: c, length: n, sampleRate: sr }),
    });
  } catch {
    reverbPrete = null;
  }
}

/**
 * A appeler DANS un gestionnaire de geste (clic, touche, doigt) : cree ou
 * reveille le contexte. Renvoie le contexte, ou null si le navigateur n'a pas
 * de Web Audio.
 */
export function demarrer() {
  if (typeof window === 'undefined') return null;
  installerDeverrouillage();
  try {
    if (!ctx) {
      try {
        construire();
      } catch (e) {
        // Construction ratee : on repart de zero au prochain geste.
        ctx = null;
        sortie = null;
        throw e;
      }
    }
    if (ctx.state === 'suspended') ctx.resume().catch(signalerErreur);
    return ctx;
  } catch (e) {
    signalerErreur(e);
    return null;
  }
}

export const contexte = () => ctx;
export const maintenant = () => (ctx ? ctx.currentTime : 0);

/** Les deux entrees ou brancher une voix : le bus sec et l'envoi vers la reverb. */
export function bus() {
  return { sec: sortie, echo };
}

/** Branche un noeud sur la sortie, avec un peu ou beaucoup de reverb. */
export function brancher(noeud, reverb = 0.25) {
  noeud.connect(sortie);
  if (reverb > 0) {
    const g = ctx.createGain();
    g.gain.value = reverb;
    noeud.connect(g).connect(echo);
    compter(1);
  }
}

export function sonJoue() {
  stats.sons += 1;
}

export function reglerVolume(v) {
  if (volume) volume.gain.setTargetAtTime(Math.max(0, Math.min(1.2, v)), ctx.currentTime, 0.03);
}

/** Bruit blanc reutilisable (percussions, souffle de la flute, marteau du piano). */
let bruit = null;
export function tamponBruit() {
  if (bruit) return bruit;
  const n = ctx.sampleRate * 2;
  bruit = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = bruit.getChannelData(0);
  for (let i = 0; i < n; i += 1) d[i] = Math.random() * 2 - 1;
  return bruit;
}

if (typeof window !== 'undefined') exposer();
