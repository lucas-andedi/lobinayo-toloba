'use client';

// LE DJEMBE ET SES COMPAGNONS, fabriques a partir de sinus et de bruit.
//
// Le djembe a trois sons principaux, selon l'endroit ou la main frappe :
// - la BASSE, paume au centre : une note grave qui descend un peu ;
// - le TON, doigts a plat pres du bord : une note ronde et claire ;
// - la CLAQUE, doigts detendus sur le bord : un claquement sec et aigu.
// Autour : la cloche (comme le gankogui d'Afrique de l'Ouest) et le shekere,
// une calebasse couverte de perles.

import { brancher, compter, sonJoue, tamponBruit } from './moteur';
import { estHauteur } from '@/lib/musique/notes';

const silencieux = { arreter() {} };

function sinus(ctx, t, f0, f1, glisse, amp, decroit) {
  const o = ctx.createOscillator();
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + glisse);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(amp, t + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0008, t + decroit);
  o.connect(g);
  o.start(t);
  o.stop(t + decroit + 0.05);
  compter(2);
  return g;
}

function bruit(ctx, t, type, f, q, amp, decroit) {
  const s = ctx.createBufferSource();
  s.buffer = tamponBruit();
  const filtre = ctx.createBiquadFilter();
  filtre.type = type;
  filtre.frequency.value = f;
  filtre.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(amp, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0008, t + decroit);
  s.connect(filtre).connect(g);
  s.start(t, Math.random() * 1.5);
  s.stop(t + decroit + 0.05);
  compter(3);
  return g;
}

const FRAPPES = {
  basse(ctx, t, v) {
    return [sinus(ctx, t, 92, 58, 0.12, 0.95 * v, 0.45), bruit(ctx, t, 'lowpass', 300, 0.7, 0.35 * v, 0.08)];
  },
  ton(ctx, t, v) {
    return [
      sinus(ctx, t, 230, 196, 0.05, 0.7 * v, 0.28),
      sinus(ctx, t, 470, 430, 0.04, 0.18 * v, 0.12),
      bruit(ctx, t, 'bandpass', 900, 1.2, 0.25 * v, 0.05),
    ];
  },
  claque(ctx, t, v) {
    return [
      bruit(ctx, t, 'bandpass', 2600, 0.9, 0.9 * v, 0.09),
      bruit(ctx, t, 'highpass', 5000, 0.7, 0.35 * v, 0.05),
      sinus(ctx, t, 420, 380, 0.03, 0.25 * v, 0.07),
    ];
  },
  cloche(ctx, t, v) {
    return [
      sinus(ctx, t, 820, 818, 0.3, 0.4 * v, 0.6),
      sinus(ctx, t, 2263, 2260, 0.3, 0.16 * v, 0.25),
      sinus(ctx, t, 4430, 4425, 0.3, 0.06 * v, 0.1),
    ];
  },
  shekere(ctx, t, v) {
    const s = ctx.createBufferSource();
    s.buffer = tamponBruit();
    const filtre = ctx.createBiquadFilter();
    filtre.type = 'highpass';
    filtre.frequency.value = 4200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.45 * v, t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    s.connect(filtre).connect(g);
    s.start(t, Math.random());
    s.stop(t + 0.2);
    compter(3);
    return [g];
  },
};

export const NOMS_FRAPPES = Object.keys(FRAPPES);

export function frapper(ctx, nom, t, vel = 0.8) {
  const cle = FRAPPES[nom] ? nom : estHauteur(nom) ? 'ton' : null;
  if (!cle) return silencieux;
  const v = 0.4 + 0.6 * vel;
  const sorties = FRAPPES[cle](ctx, t, v);
  const somme = ctx.createGain();
  sorties.forEach((g) => g.connect(somme));
  brancher(somme, 0.12);
  compter(1);
  sonJoue();
  // Une frappe programmee pas encore jouee se debranche a l'arret.
  return { arreter: (quand) => { if (quand == null && ctx.currentTime < t) { try { somme.disconnect(); } catch { /* deja fait */ } } } };
}
