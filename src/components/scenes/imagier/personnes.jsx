// Toloba. Imagier : les PERSONNES, en portraits en buste dans un medaillon.
//
// Chaque portrait reprend le personnage des scenes (Personnage.jsx), cadre de
// la tete a la poitrine, et lui ajoute ce qui dit son metier : le stethoscope
// du medecin, le kepi du policier, le volant du chauffeur, la houe du
// cultivateur... Les memes visages, les memes tenues que dans les scenes.

/* eslint-disable react/no-unknown-property */

import { Personnage } from '../Personnage';
import { gabaritDe } from '../corps';
import { Objet } from './index';

/**
 * Le medaillon : un disque de couleur, le personnage dedans (coupe a la
 * poitrine), puis les attributs (`devant`, en coordonnees du cadre 120).
 * `fond` : la couleur du disque ; `decor` : ce qu'on voit derriere ;
 * `coiffe` : un chapeau dessine sur la tete ; `marge` : descendre le portrait
 * (un foulard noue prend de la hauteur).
 */
function Buste({ id = 'b', p, fond, decor, devant, coiffe, marge = 0, zoom = 1 }) {
  const G = gabaritDe(p);
  const s = (26 / (11.5 * G.k)) * zoom; // le rayon de la tete devient 26
  const haut = G.hc - 11.5 * G.k;
  const ty = 18 - haut * s + marge + (coiffe ? 6 : 0);
  return (
    <g>
      <defs>
        <clipPath id={`${id}m`}>
          <path d="M8 60A52 52 0 0 0 112 60V0H8Z" />
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="52" fill={fond} />
      <g clipPath={`url(#${id}m)`}>
        {decor}
        <g transform={`translate(60 ${Math.round(ty * 10) / 10}) scale(${Math.round(s * 1000) / 1000})`}>
          <Personnage p={{ regard: 'face', pose: 'debout', ...p }} id={`${id}p`} />
          {coiffe ? coiffe(G) : null}
        </g>
      </g>
      {devant}
    </g>
  );
}

/** Le kepi du policier (coordonnees du personnage). */
const kepi = (G) => {
  const y = G.hc - 7 * G.k;
  const r = 12.6 * G.k;
  return (
    <g>
      <path d={`M${-r} ${y}Q${-r} ${y - 14 * G.k * 0.75} 0 ${y - 15 * G.k * 0.75}Q${r} ${y - 14 * G.k * 0.75} ${r} ${y}Z`} fill="#1E2F55" />
      <path d={`M${-r} ${y - 3}H${r}`} stroke="#14213D" strokeWidth="5" />
      <path d={`M${-r - 2} ${y + 1}Q0 ${y + 9} ${r + 2} ${y + 1}Q0 ${y + 4} ${-r - 2} ${y + 1}Z`} fill="#0D1526" />
      <circle cx="0" cy={y - 10} r="5" fill="#E0B54A" />
      <path d={`M-2.5 ${y - 10}h5`} stroke="#1E2F55" strokeWidth="1.5" />
    </g>
  );
};

/** Le chapeau de paille du cultivateur et du pecheur. */
const paille = (G) => {
  const y = G.hc - 6.5 * G.k;
  return (
    <g>
      <ellipse cx="0" cy={y} rx={22 * G.k} ry={4.5 * G.k} fill="#D9B26A" />
      <path d={`M${-11 * G.k} ${y}Q${-11 * G.k} ${y - 12 * G.k} 0 ${y - 12 * G.k}Q${11 * G.k} ${y - 12 * G.k} ${11 * G.k} ${y}Z`} fill="#E8C77E" />
      <path d={`M${-11 * G.k} ${y - 3 * G.k}H${11 * G.k}`} stroke="#A3262F" strokeWidth={2.2 * G.k} />
      <path d={`M${-18 * G.k} ${y + 1}Q0 ${y + 5 * G.k} ${18 * G.k} ${y + 1}`} stroke="#B98F45" strokeWidth="1.5" fill="none" />
    </g>
  );
};

function Bebe({ id = 'bb' }) {
  return (
    <g>
      <circle cx="60" cy="60" r="52" fill="#F7E4BC" />
      <defs>
        <pattern id={`${id}w`} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="4.2" fill="none" stroke="#F2C14E" strokeWidth="2" />
          <circle cx="0" cy="0" r="2" fill="#FCE4A8" />
          <circle cx="14" cy="14" r="2" fill="#FCE4A8" />
        </pattern>
      </defs>
      {/* Le lange : un pagne enroule jusqu'au menton. */}
      <path d="M22 112C18 84 30 70 60 70S102 84 98 112Z" fill="#2E9C86" />
      <path d="M22 112C18 84 30 70 60 70S102 84 98 112Z" fill={`url(#${id}w)`} />
      <path d="M36 76Q60 92 86 78" stroke="#0F7C6C" strokeWidth="3" fill="none" />
      <circle cx="60" cy="52" r="27" fill="#7F4B2B" />
      <ellipse cx="34" cy="54" rx="4" ry="6" fill="#7F4B2B" />
      <ellipse cx="86" cy="54" rx="4" ry="6" fill="#7F4B2B" />
      <path d="M44 32q16 -14 32 0q-8 -4 -16 -3q-8 -1 -16 3z" fill="#17110D" />
      <path d="M58 26q4 -6 8 -2q-4 0 -5 4z" fill="#17110D" />
      <ellipse cx="49" cy="64" rx="5" ry="3.2" fill="#E0756A" opacity="0.3" />
      <ellipse cx="71" cy="64" rx="5" ry="3.2" fill="#E0756A" opacity="0.3" />
      <ellipse cx="51" cy="53" rx="3.6" ry="4" fill="#FBF8F2" />
      <ellipse cx="69" cy="53" rx="3.6" ry="4" fill="#FBF8F2" />
      <circle cx="51.5" cy="53.6" r="2.8" fill="#24150E" />
      <circle cx="69.5" cy="53.6" r="2.8" fill="#24150E" />
      <circle cx="52.6" cy="52.4" r="1" fill="#fff" />
      <circle cx="70.6" cy="52.4" r="1" fill="#fff" />
      <path d="M57 60q3 2 6 0" stroke="#4F2D1D" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M54 67q6 5 12 0q-6 2 -12 0z" fill="#5B2320" />
    </g>
  );
}

const portrait = (p, fond, extra = {}) => function Portrait({ id }) {
  return <Buste id={id} p={p} fond={fond} {...extra} />;
};

const P = (nom, age, genre, tenue, peau, coiffure, plus = {}) => ({ nom, age, genre, tenue, peau, coiffure, ...plus });

export const PERSONNES = {
  pere: { dessin: portrait(P('Papa', 'adulte', 'm', 'chemise', 'cacao', 'courts'), '#C3E6DF'), taille: 40, sol: 60 },
  mere: { dessin: portrait(P('Mama', 'adulte', 'f', 'pagne', 'brun', 'foulard'), '#F7E4BC', { marge: 8 }), taille: 40, sol: 60 },
  enfant: { dessin: portrait(P('Mwana', 'enfant', 'm', 'tshirt', 'cannelle', 'ras'), '#FCE4A8'), taille: 40, sol: 60 },
  bebe: { dessin: Bebe, taille: 40, sol: 50 },
  'grand-pere': { dessin: portrait(P('Nkoko', 'aine', 'm', 'boubou', 'brun', 'gris'), '#D2DEE5'), taille: 40, sol: 60 },
  'grand-mere': { dessin: portrait(P('Koko', 'aine', 'f', 'pagne', 'cacao', 'foulard'), '#F4D2C4', { marge: 8 }), taille: 40, sol: 60 },
  garcon: { dessin: portrait(P('Junior', 'ado', 'm', 'tshirt', 'noisette', 'courts'), '#C3E6DF'), taille: 40, sol: 60 },
  fille: { dessin: portrait(P('Grace', 'enfant', 'f', 'robe', 'brun', 'nattes'), '#F4D2C4'), taille: 40, sol: 60 },
  medecin: { dessin: portrait(P('Docteur', 'adulte', 'f', 'blouse', 'cannelle', 'chignon'), '#C3E6DF'), taille: 40, sol: 60 },
  enseignant: {
    dessin: portrait(P('Mwalimu', 'adulte', 'm', 'costume', 'cacao', 'courts'), '#2F5A3E', {
      decor: (
        <g stroke="#F4F1E8" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.85">
          <path d="M14 38q4 -10 8 0q4 10 8 0M88 30l6 14l6 -14M92 56h12" />
        </g>
      ),
    }),
    taille: 40,
    sol: 60,
  },
  vendeuse: {
    dessin: portrait(P('Mama Ntoto', 'adulte', 'f', 'pagne', 'ebene', 'foulard'), '#FCE4A8', {
      devant: <Objet cle="bassine" x={60} y={116} taille={58} ancre="base" />,
    }),
    taille: 40,
    sol: 60,
  },
  chauffeur: {
    dessin: portrait(P('Chauffeur', 'adulte', 'm', 'tshirt', 'brun', 'casquette'), '#D2DEE5', {
      devant: (
        <g>
          <circle cx="60" cy="108" r="30" fill="none" stroke="#22303C" strokeWidth="7" />
          <path d="M33 104H87M60 104v14" stroke="#22303C" strokeWidth="6" />
          <circle cx="60" cy="104" r="7" fill="#3B4F6B" />
        </g>
      ),
    }),
    taille: 40,
    sol: 60,
  },
  cultivateur: {
    dessin: portrait(P('Cultivateur', 'adulte', 'm', 'chemise', 'cacao', 'ras'), '#DCEFC8', {
      coiffe: paille,
      devant: (
        <g>
          <path d="M98 18L80 108" stroke="#8C5A2B" strokeWidth="5" strokeLinecap="round" />
          <path d="M92 14l14 4l-4 14q-8 -6 -12 -6z" fill="#8A96A3" />
        </g>
      ),
    }),
    taille: 40,
    sol: 60,
  },
  pecheur: {
    dessin: portrait(P('Pecheur', 'adulte', 'm', 'tshirt', 'ebene', 'ras'), '#BFE3F2', {
      coiffe: paille,
      decor: <path d="M8 86q13 -6 26 0t26 0t26 0t26 0V120H8Z" fill="#7CC3E3" />,
      devant: <Objet cle="poisson" x={64} y={98} taille={52} ancre="centre" />,
    }),
    taille: 40,
    sol: 60,
  },
  policier: {
    dessin: portrait(P('Policier', 'adulte', 'm', 'chemise', 'brun', 'ras', { teinte: '#6F8FB8' }), '#E6EEF5', {
      coiffe: kepi,
      devant: (
        <g>
          <path d="M28 100l8 -3M84 97l8 3" stroke="#1E2F55" strokeWidth="4" strokeLinecap="round" />
          <path d="M70 92l4 -2l4 2v5q-4 3 -8 0z" fill="#E0B54A" />
        </g>
      ),
    }),
    taille: 40,
    sol: 60,
  },
  couturier: {
    dessin: portrait(P('Tailleur', 'adulte', 'm', 'chemise', 'cannelle', 'courts'), '#F4D2C4', {
      devant: (
        <g>
          <path d="M44 74q-6 18 -4 40M76 74q6 18 4 40" stroke="#F2C14E" strokeWidth="5" fill="none" />
          <path d="M42 84h4M41 92h4M41 100h4M78 84h-4M79 92h-4M79 100h-4" stroke="#0C2A3A" strokeWidth="1.2" />
          <g transform="translate(88 96) rotate(-30)">
            <circle cx="-5" cy="10" r="4" fill="none" stroke="#C85A37" strokeWidth="3" />
            <circle cx="5" cy="10" r="4" fill="none" stroke="#C85A37" strokeWidth="3" />
            <path d="M-3 7L2 -12M3 7L-2 -12" stroke="#A9B4BF" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      ),
    }),
    taille: 40,
    sol: 60,
  },
  menuisier: {
    dessin: portrait(P('Menuisier', 'adulte', 'm', 'tshirt', 'cacao', 'courts'), '#F7E4BC', {
      devant: (
        <g>
          <path d="M84 30L76 38" stroke="#E0A93C" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M24 112L40 78" stroke="#8C5A2B" strokeWidth="5" strokeLinecap="round" />
          <path d="M30 74l18 8l-3 6l-18 -8z" fill="#5E6E6B" />
        </g>
      ),
    }),
    taille: 40,
    sol: 60,
  },
};
