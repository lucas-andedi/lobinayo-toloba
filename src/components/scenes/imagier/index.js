// Toloba. L'IMAGIER : les 134 objets dessines du contrat (SCENES.md, §6),
// ranges par famille. Chaque fiche :
//   dessin : le composant, dessine dans un cadre 120 x 120, centre en x 60,
//            pose sur le sol en y 106 (l'ombre est ajoutee par <Dessin>) ;
//   taille : sa taille dans une scene quand on le tient (unites du viewBox
//            800 x 450 ; le cadre de 100 unites devient `taille`) ;
//   sol    : sa taille pose dans le decor (par defaut, taille x 1,3) ;
//   prise  : 'anse' (tenu par le haut : seau, cartable) ou 'centre'.

import { NOURRITURE } from './nourriture';
import { MAISON } from './maison';
import { ECOLE } from './ecole';
import { CORPS } from './corps';
import { PERSONNES } from './personnes';
import { ANIMAUX } from './animaux';
import { VILLE } from './ville';
import { NATURE } from './nature';
import { VETEMENTS, TEMPS, JEUX } from './divers';

export const FAMILLES = [
  { cle: 'nourriture', nom: 'Nourriture', objets: NOURRITURE },
  { cle: 'maison', nom: 'Maison', objets: MAISON },
  { cle: 'ecole', nom: 'École', objets: ECOLE },
  { cle: 'corps', nom: 'Corps', objets: CORPS },
  { cle: 'personnes', nom: 'Personnes', objets: PERSONNES },
  { cle: 'animaux', nom: 'Animaux', objets: ANIMAUX },
  { cle: 'ville', nom: 'Ville et transport', objets: VILLE },
  { cle: 'nature', nom: 'Nature', objets: NATURE },
  { cle: 'vetements', nom: 'Vêtements', objets: VETEMENTS },
  { cle: 'temps', nom: 'Le temps', objets: TEMPS },
  { cle: 'jeux', nom: 'Jeux', objets: JEUX },
];

export const IMAGIER = Object.assign({}, ...FAMILLES.map((f) => f.objets));
export const CLES_IMAGIER = Object.keys(IMAGIER);

/** Le point d'interrogation dessine a la place d'une cle inconnue. */
function Inconnu() {
  return (
    <g>
      <circle cx="60" cy="58" r="40" fill="#EFE6D4" />
      <path d="M48 46q0-14 13-14t13 12q0 8-9 12q-4 2-4 8v3" stroke="#C85A37" strokeWidth="8" fill="none" strokeLinecap="round" />
      <circle cx="61" cy="80" r="5" fill="#C85A37" />
    </g>
  );
}

const INCONNU = { dessin: Inconnu, taille: 24 };

/** La fiche d'un objet (jamais d'erreur : un objet inconnu a sa fiche). */
export const infoObjet = (cle) => {
  const o = IMAGIER[cle] || INCONNU;
  return { taille: o.taille ?? 28, sol: o.sol ?? (o.taille ?? 28) * 1.3, prise: o.prise ?? 'centre', fond: !!o.fond };
};

/**
 * Un objet de l'imagier pose dans une scene : (x, y) est le point d'ancrage
 * (« base » : le sol sous l'objet ; « anse » : le haut ; « centre »), `taille`
 * la taille voulue en unites de la scene.
 */
export function Objet({ cle, x, y, taille, ancre = 'centre', miroir = false, id }) {
  const D = (IMAGIER[cle] || INCONNU).dessin;
  const s = taille / 100;
  const ay = ancre === 'base' ? 106 : ancre === 'anse' ? 18 : 60;
  const tr = miroir
    ? `translate(${Math.round((x + 60 * s) * 10) / 10} ${Math.round((y - ay * s) * 10) / 10}) scale(${-s} ${s})`
    : `translate(${Math.round((x - 60 * s) * 10) / 10} ${Math.round((y - ay * s) * 10) / 10}) scale(${Math.round(s * 1000) / 1000})`;
  return (
    <g transform={tr}>
      <D id={id ?? `o-${cle}`} />
    </g>
  );
}
