// Toloba. Un objet de l'imagier, seul, centre dans un cadre 120 x 120 :
// les cartes « choisis l'image » (environ 110 px de cote sur telephone), le
// lexique, les fiches. Une cle inconnue dessine un point d'interrogation.

import { useId } from 'react';

import { IMAGIER } from './imagier';

export function Dessin({ cle, className, titre }) {
  const fiche = IMAGIER[cle];
  const D = fiche?.dessin;
  const id = `d${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={titre ?? cle ?? 'image'} xmlns="http://www.w3.org/2000/svg">
      {fiche && fiche.ombre !== false ? <ellipse cx="60" cy="108" rx="36" ry="4.5" fill="#0C2A3A" opacity="0.1" /> : null}
      {D ? (
        <D id={id} />
      ) : (
        <g>
          <circle cx="60" cy="58" r="40" fill="#EFE6D4" />
          <path d="M48 46q0-14 13-14t13 12q0 8-9 12q-4 2-4 8v3" stroke="#C85A37" strokeWidth="8" fill="none" strokeLinecap="round" />
          <circle cx="61" cy="80" r="5" fill="#C85A37" />
        </g>
      )}
    </svg>
  );
}

export default Dessin;
