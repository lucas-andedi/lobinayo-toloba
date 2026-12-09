'use client';

// JOUER UNE NOTE. Point d'entree unique du moteur :
//
//   const son = jouer('piano', 'C4', { vel: 0.8 });   // tout de suite
//   son.arreter();                                     // touche relachee
//   jouer('guitare', 'E2', { quand: t, duree: 0.5 });  // planifie (lecteur)
//
// instrument : 'piano' | 'guitare' | 'flute' | 'likembe' | 'djembe'.
// Pour le djembe, la « note » est une frappe : 'basse', 'ton', 'claque',
// 'cloche', 'shekere'. Une hauteur ('C4') donnee au djembe devient un ton.

import { bus, brancher, compter, demarrer, signalerErreur, sonJoue, tamponBruit } from './moteur';
import { tamponNote } from './tampons';
import { frequence } from '@/lib/musique/notes';
import { frapper } from './percussions';

const RELACHE = { piano: 0.14, guitare: 0.09, likembe: 0.9 };
const REVERB = { piano: 0.28, guitare: 0.2, likembe: 0.35, flute: 0.35, djembe: 0.12 };
const VOLUME = { piano: 0.9, guitare: 1, likembe: 0.85, flute: 0.5, djembe: 1 };

const silencieux = { arreter() {} };

function jouerTampon(ctx, instrument, note, t, vel, duree, desaccord = 0) {
  const buf = tamponNote(ctx, instrument, note);
  if (!buf) return silencieux;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  // Une corde desaccordee (lecon d'accordage) : on lit le tampon un peu plus vite ou plus lentement.
  if (desaccord) src.playbackRate.value = 2 ** (desaccord / 1200);
  const g = ctx.createGain();
  const v = VOLUME[instrument] * (0.35 + 0.65 * vel);
  g.gain.setValueAtTime(v, t);
  let sortieVoix = g;
  if (instrument === 'guitare') {
    // La caisse de la guitare : une bosse dans les graves, un peu d'air.
    const caisse = ctx.createBiquadFilter();
    caisse.type = 'peaking';
    caisse.frequency.value = 180;
    caisse.Q.value = 1.1;
    caisse.gain.value = 5;
    g.connect(caisse);
    sortieVoix = caisse;
    compter(1);
  } else if (instrument === 'piano' && vel < 0.7) {
    // Joue doucement, un piano est aussi plus sombre.
    const doux = ctx.createBiquadFilter();
    doux.type = 'lowpass';
    doux.frequency.value = 1800 + vel * 5000;
    g.connect(doux);
    sortieVoix = doux;
    compter(1);
  }
  src.connect(g);
  brancher(sortieVoix, REVERB[instrument]);
  src.start(t);
  compter(2);
  sonJoue();
  const arreter = (quand) => {
    const q = Math.max(quand ?? ctx.currentTime, t + 0.02);
    const r = RELACHE[instrument];
    try {
      g.gain.cancelScheduledValues(q);
      g.gain.setValueAtTime(g.gain.value || v, q);
      g.gain.setTargetAtTime(0, q, r / 3);
      src.stop(q + r * 3);
    } catch {
      /* deja arrete */
    }
  };
  if (duree) arreter(t + duree);
  return { arreter };
}

// La flute a bec : un son tenu tant qu'on souffle. Fondamentale presque pure,
// deux harmoniques discrets, un vibrato qui arrive apres l'attaque, et le
// souffle (un bruit filtre autour de la note), plus fort au debut.
let ondeFlute = null;
function jouerFlute(ctx, note, t, vel, duree) {
  const f = frequence(note) * 2; // la flute soprano sonne une octave au-dessus de l'ecrit
  if (!f) return silencieux;
  if (!ondeFlute) ondeFlute = ctx.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0]), new Float32Array([0, 1, 0.22, 0.09, 0.03]));
  const osc = ctx.createOscillator();
  osc.setPeriodicWave(ondeFlute);
  osc.frequency.value = f;
  const vib = ctx.createOscillator();
  vib.frequency.value = 5.2;
  const prof = ctx.createGain();
  prof.gain.setValueAtTime(0, t);
  prof.gain.linearRampToValueAtTime(f * 0.004, t + 0.45);
  vib.connect(prof).connect(osc.frequency);
  const souffle = ctx.createBufferSource();
  souffle.buffer = tamponBruit();
  souffle.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = f * 1.5;
  bp.Q.value = 1.2;
  const gs = ctx.createGain();
  gs.gain.setValueAtTime(0, t);
  gs.gain.linearRampToValueAtTime(0.18, t + 0.03);
  gs.gain.exponentialRampToValueAtTime(0.03, t + 0.2);
  souffle.connect(bp).connect(gs);
  const g = ctx.createGain();
  const v = VOLUME.flute * (0.5 + 0.5 * vel);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + 0.06);
  osc.connect(g);
  gs.connect(g);
  brancher(g, REVERB.flute);
  osc.start(t);
  vib.start(t);
  souffle.start(t, Math.random());
  compter(9);
  sonJoue();
  let fini = false;
  const arreter = (quand) => {
    if (fini) return;
    fini = true;
    const q = Math.max(quand ?? ctx.currentTime, t + 0.07);
    try {
      g.gain.cancelScheduledValues(q);
      g.gain.setValueAtTime(v, q);
      g.gain.linearRampToValueAtTime(0, q + 0.08);
      [osc, vib, souffle].forEach((n) => n.stop(q + 0.1));
    } catch {
      /* deja arrete */
    }
  };
  if (duree) arreter(t + duree);
  else [osc, vib, souffle].forEach((n) => n.stop(t + 12)); // securite : aucune note ne reste coincee
  return { arreter };
}

/**
 * Joue une note. quand : temps de l'AudioContext (0 = tout de suite).
 * vel : force de 0 a 1. duree : en secondes (sinon jusqu'a arreter()).
 * desaccord : en cents (piano, guitare, likembe), pour les lecons d'accordage.
 */
export function jouer(instrument, note, { quand = 0, vel = 0.8, duree = null, desaccord = 0 } = {}) {
  const ctx = demarrer(); // cree ou reveille le contexte
  if (!ctx || note == null || note === 'R') return silencieux;
  if (!bus().sec) return silencieux;
  const t = Math.max(quand || 0, ctx.currentTime);
  try {
    if (instrument === 'djembe') return frapper(ctx, note, t, vel);
    if (instrument === 'flute') return jouerFlute(ctx, note, t, vel, duree);
    return jouerTampon(ctx, instrument, note, t, vel, duree, desaccord);
  } catch (e) {
    signalerErreur(e);
    return silencieux;
  }
}

/** Plusieurs notes a la fois (un accord), eventuellement egrenees comme a la guitare. */
export function jouerAccord(instrument, notes, { quand = 0, vel = 0.75, duree = null, egrener = 0 } = {}) {
  const ctx = demarrer(); // cree ou reveille le contexte
  if (!ctx) return [];
  const t0 = Math.max(quand || 0, ctx.currentTime);
  return notes.map((n, i) => jouer(instrument, n, { quand: t0 + i * egrener, vel, duree }));
}
