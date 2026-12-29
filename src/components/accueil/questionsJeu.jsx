// Les questions du jeu « Devine le mot », preparees cote serveur (meme rendu au serveur et au
// navigateur). Partage par /apprendre et par l'accueil de Toloba TTS.

import { Dessin } from '@/components/scenes/Dessin';

// Des choses concretes, qu'on reconnait du premier coup d'oeil, dans cet ordre de preference.
const IMAGES_JEU = ['mangue', 'poisson', 'chien', 'moto', 'soleil', 'banane', 'poule', 'ballon', 'pirogue', 'maison', 'eau', 'enfant', 'chat', 'arbre', 'voiture'];
const PAR_JEU = 5;

/** Cinq questions pour une langue. */
export function questionsDe(cours) {
  const pool = [];
  for (const cle of IMAGES_JEU) {
    const m = cours.lexique.find((x) => x.image === cle && !x.aVerifier && !pool.some((p) => p.mot === x.mot));
    if (m) pool.push(m);
  }
  const retenus = pool.slice(0, PAR_JEU);
  return retenus.map((m, k) => {
    const autres = pool.filter((p) => p.mot !== m.mot && p.fr !== m.fr);
    const leurres = [autres[(k + 1) % autres.length], autres[(k + 3) % autres.length]].filter(Boolean).map((p) => p.mot);
    const choix = [...new Set([m.mot, ...leurres])];
    // L'ordre tourne d'une question a l'autre : la bonne reponse n'est jamais toujours en haut.
    const r = k % choix.length;
    return { mot: m.mot, fr: m.fr, choix: [...choix.slice(r), ...choix.slice(0, r)], dessin: <Dessin cle={m.image} className="h-full w-full" titre={m.fr} /> };
  });
}

/** Le jeu complet : les langues qui ont au moins trois questions. */
export function jeuDevineMot(langues) {
  return langues.map((l) => ({ cle: l.cle, nom: l.nom, couleur: l.couleur, questions: questionsDe(l.cours) })).filter((l) => l.questions.length >= 3);
}
