// Toloba. Les CARNATIONS et les couleurs de cheveux des personnages.
//
// Reprises de Lobinayo Learning (magellan/avatar/apparence.js) pour que les
// deux sites soient de la meme famille : memes teintes, memes noms. Le contrat
// des scenes (src/lib/langues/SCENES.md) n'emploie que les six plus foncees ;
// sable et ivoire restent la pour un usage eventuel, jamais par defaut.

import { melanger } from '../outils';

const carnation = (cle, nom, peau) => ({
  cle,
  nom,
  peau,
  ombre: melanger(peau, '#1a0c06', 0.32),
  levres: melanger(peau, '#5a1f1c', 0.5),
  clair: melanger(peau, '#ffffff', 0.12),
});

export const CARNATIONS = [
  carnation('ebene', 'Ébène', '#3A2117'),
  carnation('cacao', 'Cacao', '#4F2D1D'),
  carnation('brun', 'Brun', '#653B23'),
  carnation('cannelle', 'Cannelle', '#7F4B2B'),
  carnation('noisette', 'Noisette', '#9B6440'),
  carnation('miel', 'Miel', '#BA8457'),
  carnation('sable', 'Sable', '#D4A67F'),
  carnation('ivoire', 'Ivoire', '#EDCDB0'),
];

/** Les six cles du contrat, de la plus foncee a la plus claire. */
export const PEAUX = ['ebene', 'cacao', 'brun', 'cannelle', 'noisette', 'miel'];

/** Une carnation connue, sinon « brun » (jamais une erreur). */
export const carnationDe = (cle) => CARNATIONS.find((c) => c.cle === cle) || CARNATIONS[2];

export const CHEVEUX_NOIRS = '#17110D';
export const CHEVEUX_GRIS = '#C4C0B8';

/** Les couleurs utiles aux cheveux, tirees de la couleur de base. */
export function couleursCheveux(cheveux) {
  const gris = cheveux === CHEVEUX_GRIS;
  return {
    cheveux,
    ombre: gris ? '#8F8A82' : melanger(cheveux, '#5a4a40', 0.28),
    lien: '#C8553D',
  };
}
