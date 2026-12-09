'use client';

// LES SONS CALCULES A L'AVANCE : piano, guitare, likembe.
//
// Ces trois instruments sont frappes ou pinces : une fois la note lancee, elle
// ne fait que s'eteindre. On calcule donc chaque note UNE fois, dans un tampon
// (quelques millisecondes), puis on le rejoue sans delai a chaque appui.
//
// - Piano : synthese additive. Chaque partiel s'eteint a sa vitesse (les aigus
//   d'abord), les cordes sont legerement inharmoniques comme sur un vrai piano,
//   deux cordes un peu desaccordees battent doucement, et le marteau ajoute un
//   petit bruit d'attaque. Deux pentes d'extinction : vive puis longue.
// - Guitare : algorithme de Karplus-Strong. Un bruit court circule dans une
//   boucle dont la longueur fixe la note ; une moyenne a chaque tour adoucit
//   le son, comme une corde qui perd ses harmoniques.
// - Likembe : une lamelle de metal vibre surtout sur sa fondamentale, avec un
//   partiel inharmonique aigu tres bref (le « tic » du pouce) et un leger
//   gresillement, celui des anneaux qu'on accroche aux lamelles.

import { frequence, versMidi } from '@/lib/musique/notes';

const cache = new Map();

// Avant le premier geste, il n'y a pas encore d'AudioContext (le navigateur
// le refuserait). On calcule quand meme les tampons, a 44,1 kHz, avec le
// constructeur AudioBuffer : le contexte les relira a sa propre frequence.
// Ainsi la toute premiere note part aussi vite que les suivantes.
const SANS_CONTEXTE = {
  sampleRate: 44100,
  createBuffer: (canaux, n, sr) => new AudioBuffer({ numberOfChannels: canaux, length: n, sampleRate: sr }),
};
export const fabriqueSansContexte = () => (typeof AudioBuffer === 'function' ? SANS_CONTEXTE : null);

function tampon(ctx, duree) {
  const n = Math.max(1, Math.floor(ctx.sampleRate * duree));
  return ctx.createBuffer(1, n, ctx.sampleRate);
}

function normaliser(d, cible) {
  let crete = 0;
  for (let i = 0; i < d.length; i += 1) crete = Math.max(crete, Math.abs(d[i]));
  if (crete > 0) {
    const k = cible / crete;
    for (let i = 0; i < d.length; i += 1) d[i] *= k;
  }
}

// Partiel sinusoidal par rotation (bien plus rapide que Math.sin a chaque echantillon).
function ajouterPartiel(d, sr, f, amp, tauVif, tauLong, partVif) {
  if (f >= sr / 2 - 200) return;
  const w = (2 * Math.PI * f) / sr;
  const c = Math.cos(w);
  const s = Math.sin(w);
  let x = 0;
  let y = 1;
  const rv = Math.exp(-1 / (tauVif * sr));
  const rl = Math.exp(-1 / (tauLong * sr));
  let ev = amp * partVif;
  let el = amp * (1 - partVif);
  for (let i = 0; i < d.length; i += 1) {
    const nx = x * c + y * s;
    y = y * c - x * s;
    x = nx;
    d[i] += x * (ev + el);
    ev *= rv;
    el *= rl;
    if (ev + el < 1e-5) break;
  }
}

function piano(ctx, midi) {
  const sr = ctx.sampleRate;
  const f0 = 440 * 2 ** ((midi - 69) / 12);
  const duree = Math.max(1.6, Math.min(5, 5 - (midi - 36) * 0.06));
  const buf = tampon(ctx, duree);
  const d = buf.getChannelData(0);
  const tau1 = Math.max(0.9, 3.4 - (midi - 48) * 0.05);
  const B = 0.00025 + Math.max(0, midi - 60) * 0.00002;
  for (let k = 1; k <= 18; k += 1) {
    const fk = k * f0 * Math.sqrt(1 + B * k * k);
    if (fk > 9000) break;
    // Le marteau frappe vers le septieme de la corde : le 7e partiel est faible.
    const position = 0.25 + 0.75 * Math.abs(Math.sin((Math.PI * k) / 7.3));
    const brillance = midi > 72 ? 1.4 : 1.1;
    const amp = position / k ** brillance;
    const tau = tau1 / (1 + 0.45 * (k - 1));
    // Deux cordes par note, a un ou deux cents l'une de l'autre : le son « vit ».
    ajouterPartiel(d, sr, fk * 1.0007, amp * 0.5, tau * 0.22, tau, 0.6);
    ajouterPartiel(d, sr, fk * 0.9994, amp * 0.5, tau * 0.22, tau * 1.1, 0.6);
  }
  // Le marteau : un souffle tres bref, adouci.
  let lp = 0;
  const nb = Math.floor(sr * 0.02);
  for (let i = 0; i < nb; i += 1) {
    lp += 0.25 * ((Math.random() * 2 - 1) - lp);
    d[i] += lp * 0.12 * (1 - i / nb) ** 2;
  }
  // Attaque de 2 ms, pour eviter le clic.
  const na = Math.floor(sr * 0.002);
  for (let i = 0; i < na; i += 1) d[i] *= i / na;
  normaliser(d, 0.55);
  return buf;
}

function guitare(ctx, midi) {
  const sr = ctx.sampleRate;
  const f = 440 * 2 ** ((midi - 69) / 12);
  const duree = Math.max(1.8, Math.min(4, 4.2 - (midi - 40) * 0.05));
  const buf = tampon(ctx, duree);
  const d = buf.getChannelData(0);
  const P = sr / f - 0.5;
  const M = Math.floor(P);
  const fr = P - M;
  // Excitation : bruit adouci, avec l'empreinte du point de pincement.
  let lp = 0;
  for (let i = 0; i <= M + 1; i += 1) {
    lp += 0.55 * ((Math.random() * 2 - 1) - lp);
    d[i] = lp;
  }
  const pince = Math.max(1, Math.floor(M * 0.13));
  for (let i = M + 1; i >= pince; i -= 1) d[i] -= 0.5 * d[i - pince];
  const perte = 0.996 - Math.max(0, midi - 64) * 0.0004;
  for (let i = M + 2; i < d.length; i += 1) {
    const a = d[i - M] * (1 - fr) + d[i - M - 1] * fr;
    const b = d[i - M - 1] * (1 - fr) + d[i - M - 2] * fr;
    d[i] = perte * 0.5 * (a + b);
  }
  normaliser(d, 0.5);
  return buf;
}

function likembe(ctx, midi) {
  const sr = ctx.sampleRate;
  const f = 440 * 2 ** ((midi - 69) / 12);
  const buf = tampon(ctx, 2.6);
  const d = buf.getChannelData(0);
  ajouterPartiel(d, sr, f, 1, 0.5, 1.6, 0.25);
  ajouterPartiel(d, sr, f * 2.01, 0.12, 0.3, 0.6, 0.5);
  ajouterPartiel(d, sr, f * 5.93, 0.32, 0.04, 0.12, 0.8);
  // Gresillement des anneaux : une distorsion douce qui suit l'enveloppe.
  for (let i = 0; i < d.length; i += 1) d[i] += 0.06 * Math.tanh(9 * d[i]);
  const nb = Math.floor(sr * 0.006);
  for (let i = 0; i < nb; i += 1) d[i] += (Math.random() * 2 - 1) * 0.15 * (1 - i / nb);
  normaliser(d, 0.5);
  return buf;
}

const FABRIQUES = { piano, guitare, likembe };

/** Le tampon d'une note, calcule une fois puis garde. */
export function tamponNote(ctx, instrument, note) {
  const midi = versMidi(note);
  const fab = FABRIQUES[instrument];
  if (midi == null || !fab) return null;
  const cle = `${instrument}:${midi}`;
  if (!cache.has(cle)) cache.set(cle, fab(ctx, midi));
  return cache.get(cle);
}

/** Calcule a l'avance, pendant les temps morts, les notes qu'on va jouer. */
export function prechauffer(ctxDonne, instrument, notes) {
  const ctx = ctxDonne ?? fabriqueSansContexte();
  if (!ctx || !FABRIQUES[instrument]) return;
  const file = notes.filter((n) => !cache.has(`${instrument}:${versMidi(n)}`) && frequence(n) > 0);
  // Sans requestIdleCallback (Safari, notamment sur iPhone), une seule note
  // par tour : avant, les 25 notes du piano partaient d'un bloc, une longue
  // tache qui figeait la page juste apres son affichage.
  const etape = (deadline) => {
    if (!deadline) tamponNote(ctx, instrument, file.shift());
    else while (file.length && deadline.timeRemaining() > 4) tamponNote(ctx, instrument, file.shift());
    if (file.length) planifier(etape);
  };
  planifier(etape);
}

function planifier(fn) {
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(fn, { timeout: 400 });
  else setTimeout(() => fn(null), 30);
}
