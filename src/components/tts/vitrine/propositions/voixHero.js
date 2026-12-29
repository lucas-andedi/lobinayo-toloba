// Les voix du haut de page : une par langue, des extraits deja verifies (usages de la vitrine).
import { USAGES } from '@/lib/tts/vitrine';

const u = Object.fromEntries(USAGES.map((x) => [x.cle, x]));

export const VOIX_HERO = [
  { langue: 'lingala', nom: 'Lingala', freq: '88.2', voix: 'Présentateur radio', src: '/tts/usages/radio.mp3', texte: u.radio.texte, fr: u.radio.fr,
    perso: { nom: 'Papa Lokwa', age: 'adulte', genre: 'm', tenue: 'chemise', peau: 'ebene', coiffure: 'courts', pose: 'parle', regard: 'droite' } },
  { langue: 'kiswahili', nom: 'Kiswahili', freq: '92.6', voix: 'Enseignante', src: '/tts/usages/ecole.mp3', texte: u.ecole.texte, fr: u.ecole.fr,
    perso: { nom: 'Mwalimu Amina', age: 'adulte', genre: 'f', tenue: 'robe', peau: 'cannelle', coiffure: 'chignon', pose: 'montre', regard: 'droite' } },
  { langue: 'kikongo', nom: 'Kikongo ya leta', freq: '96.4', voix: 'Conseiller', src: '/tts/usages/banque.mp3', texte: u.banque.texte, fr: u.banque.fr,
    perso: { nom: 'Tata Nsimba', age: 'aine', genre: 'm', tenue: 'boubou', peau: 'brun', coiffure: 'gris', pose: 'salue', regard: 'gauche' } },
  { langue: 'tshiluba', nom: 'Tshiluba', freq: '101.8', voix: 'Conseillère', src: '/tts/usages/administration.mp3', texte: u.administration.texte, fr: u.administration.fr,
    perso: { nom: 'Mamu Kapinga', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'cacao', coiffure: 'foulard', pose: 'rit', regard: 'gauche' } },
  { langue: 'francais', nom: 'Français', freq: '105.4', voix: 'Présentatrice', src: '/tts/hero/francais.mp3',
    texte: 'Bonjour, et bienvenue sur Toloba. Votre message sera prêt dans quelques secondes.', fr: null },
];
