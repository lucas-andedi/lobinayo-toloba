// Toloba. Les decors de la MAISON : la parcelle, la cuisine dans la cour, le
// salon, la chambre. Chaque decor : { Fond, lampes, fenetres, interieur }.
// Les lampes s'allument la nuit (halo dessine par la scene) ; les fenetres
// d'une maison vue du dehors s'eclairent.

/* eslint-disable react/no-unknown-property */

import { Exterieur, Maison, Manguier, Portail, Cloture, CordeLinge, Toit, Fenetre, Piece, Ampoule } from './elements';
import { Objet } from '../imagier';

/** La cour d'une maison en briques : manguier, portail, linge qui seche. */
function Parcelle({ ctx }) {
  return (
    <Exterieur ctx={ctx}>
      <Cloture x1={300} x2={800} y={222} yb={270} />
      <Portail x={548} y={196} w={96} yb={270} />
      <Maison ids={ctx.ids} x={0} y={150} w={290} yb={298} porte={196} fenetres={[46, 120]} lampe={[218, 196]} />
      <CordeLinge x1={318} x2={500} y={202} />
      <Manguier x={720} y={292} s={0.95} />
      <Objet cle="seau" x={268} y={306} taille={34} ancre="base" />
    </Exterieur>
  );
}

/** La cuisine dehors : l'abri de tole, le brasero, les marmites, le mortier. */
function CuisineCour({ ctx }) {
  const { ids } = ctx;
  return (
    <Exterieur ctx={ctx}>
      <Maison ids={ids} x={420} y={150} w={380} yb={292} porte={520} fenetres={[640, 720]} lampe={[542, 196]} />
      {/* L'abri : quatre poteaux, un toit de tole. */}
      <path d="M40 300V178M300 300V178" stroke="#6B4528" strokeWidth="7" />
      <Toit ids={ids} x={30} y={146} w={280} h={34} deborde={10} />
      <rect x="60" y="250" width="210" height="50" fill="#5B4636" opacity="0.18" />
      <Objet cle="mbabula" x={110} y={304} taille={52} ancre="base" />
      <Objet cle="marmite" x={110} y={262} taille={42} ancre="base" />
      <Objet cle="mortier" x={222} y={304} taille={62} ancre="base" />
      <Objet cle="bidon" x={380} y={300} taille={40} ancre="base" />
      <g stroke="#7A4A26" strokeWidth="6" strokeLinecap="round">
        <path d="M150 300l40 -8M156 296l38 6M152 304l44 -2" />
      </g>
    </Exterieur>
  );
}

/** Le salon : fauteuils et napperons, table basse, television, photos. */
function Salon({ ctx }) {
  return (
    <g>
      <Piece mur="#BFE0D6" bas="#9FCBC0" sol={['#D9C7A8', '#C9B594']} />
      <Fenetre ctx={ctx} x={300} y={80} w={170} h={130} rideaux="#C85A37" />
      {/* Les photos de famille et l'horloge. */}
      <g>
        <rect x="90" y="96" width="56" height="70" fill="#7A5A3A" />
        <rect x="96" y="102" width="44" height="58" fill="#E8D9C0" />
        <circle cx="118" cy="122" r="10" fill="#4F2D1D" />
        <path d="M102 160q16 -26 32 0z" fill="#2E6F9E" />
        <rect x="170" y="112" width="44" height="54" fill="#7A5A3A" />
        <rect x="175" y="117" width="34" height="44" fill="#E8D9C0" />
        <circle cx="192" cy="134" r="7" fill="#653B23" />
        <path d="M180 161q12 -20 24 0z" fill="#C85A37" />
        <circle cx="560" cy="110" r="22" fill="#F4F1E8" stroke="#7A5A3A" strokeWidth="4" />
        <path d="M560 110V96M560 110l9 5" stroke="#0C2A3A" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* Le fauteuil a napperon, a gauche. */}
      <g>
        <rect x="14" y="230" width="130" height="80" rx="16" fill="#8C3620" />
        <rect x="4" y="268" width="150" height="56" rx="14" fill="#A3432A" />
        <rect x="0" y="252" width="26" height="80" rx="10" fill="#8C3620" />
        <rect x="132" y="252" width="26" height="80" rx="10" fill="#8C3620" />
        <path d="M44 232h70v26q-35 10 -70 0z" fill="#FBF8F2" />
        <path d="M44 258q8 6 14 0q8 6 14 0q8 6 14 0q8 6 14 0q8 6 14 0" stroke="#FBF8F2" strokeWidth="3" fill="none" />
        <path d="M14 332v10M144 332v10" stroke="#4A2A18" strokeWidth="6" />
      </g>
      {/* La television sur son meuble, a droite. */}
      <g>
        <rect x="620" y="250" width="170" height="80" fill="#7A4A26" />
        <rect x="628" y="262" width="74" height="58" fill="#6B3F20" />
        <rect x="708" y="262" width="74" height="58" fill="#6B3F20" />
        <rect x="642" y="162" width="126" height="82" rx="5" fill="#1D252B" />
        <rect x="650" y="170" width="110" height="64" fill="#3E7CB1" />
        <path d="M650 214q30 -20 56 -4t54 -8V234H650z" fill="#4FA36B" />
        <circle cx="736" cy="186" r="7" fill="#F2C14E" />
        <path d="M698 244h14v6h-14z" fill="#1D252B" />
      </g>
      {/* La table basse et le thermos. */}
      <g>
        <rect x="460" y="300" width="110" height="10" rx="3" fill="#9C6234" />
        <path d="M470 310v24M560 310v24" stroke="#6E4224" strokeWidth="6" />
        <rect x="486" y="270" width="18" height="30" rx="5" fill="#C85A37" />
        <rect x="488" y="264" width="14" height="7" rx="2" fill="#F4F1E8" />
        <rect x="520" y="284" width="12" height="16" rx="2" fill="#BFE3F2" opacity="0.9" />
        <rect x="538" y="284" width="12" height="16" rx="2" fill="#BFE3F2" opacity="0.9" />
      </g>
      <Ampoule x={400} y={40} />
    </g>
  );
}

/** La chambre : le lit sous sa moustiquaire, la fenetre, la valise. */
function Chambre({ ctx }) {
  return (
    <g>
      <Piece mur="#E9D8C0" bas="#D9C2A2" sol={['#C9B08A', '#B89C76']} />
      <Fenetre ctx={ctx} x={560} y={84} w={150} h={120} rideaux="#2E9C86" />
      {/* Le lit et sa moustiquaire, a gauche. */}
      <g>
        <rect x="20" y="236" width="14" height="100" fill="#7A4A26" />
        <rect x="290" y="270" width="12" height="66" fill="#7A4A26" />
        <rect x="26" y="262" width="272" height="44" rx="6" fill="#F4F1E8" />
        <path d="M26 278h272v28H26z" fill="#E0A93C" />
        <path d="M40 286q30 -10 60 0t60 0t60 0t60 0" stroke="#C85A37" strokeWidth="5" fill="none" />
        <ellipse cx="70" cy="258" rx="38" ry="12" fill="#FBF8F2" />
        <path d="M160 24L8 300H316Z" fill="#FFFFFF" opacity="0.3" />
        <path d="M160 24L8 300M160 24L316 300M160 24L110 300M160 24L214 300" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
        <path d="M8 300Q160 316 316 300" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.8" />
        <circle cx="160" cy="24" r="4" fill="#9C968C" />
      </g>
      {/* La valise et la petite table de nuit. */}
      <rect x="380" y="278" width="80" height="50" rx="6" fill="#2E6F9E" />
      <path d="M380 296h80M404 278v-8h32v8" stroke="#24577D" strokeWidth="4" fill="none" />
      <rect x="690" y="262" width="70" height="10" fill="#9C6234" />
      <path d="M698 272v60M752 272v60" stroke="#6E4224" strokeWidth="6" />
      <Objet cle="lampe" x={724} y={262} taille={34} ancre="base" />
      <Ampoule x={430} y={36} />
    </g>
  );
}

export const DECORS_MAISON = {
  parcelle: { Fond: Parcelle, lampes: [[218, 196]], fenetres: [[46, 176, 52, 44], [120, 176, 52, 44]] },
  'cuisine-cour': { Fond: CuisineCour, lampes: [[542, 196], [110, 236]], fenetres: [[640, 176, 52, 44], [720, 176, 52, 44]] },
  salon: { Fond: Salon, interieur: true, lampes: [[400, 40]] },
  chambre: { Fond: Chambre, interieur: true, lampes: [[430, 36], [724, 238]] },
};
