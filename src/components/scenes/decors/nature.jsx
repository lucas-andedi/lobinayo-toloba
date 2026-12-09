// Toloba. Les decors de PLEIN AIR : la rive du fleuve, le champ de manioc
// et de mais, le terrain de foot en terre.

/* eslint-disable react/no-unknown-property */

import { Ciel } from './ciel';
import { Paysage } from './paysages';
import { Exterieur, Palmier, Manguier, Sol, Figurant } from './elements';
import { Objet } from '../imagier';

/** La rive : l'eau large, les pirogues, le sable. */
function Fleuve({ ctx }) {
  const { ids, m, paysage } = ctx;
  const eau = m.nuit ? ['#26456C', '#1E3A5E'] : m.soir ? ['#E9A27A', '#D98C6A'] : ['#6FB8DA', '#5AA6CC'];
  return (
    <g>
      <Ciel ids={ids} m={m} h={260} />
      <Paysage cle={paysage === 'fleuve' ? 'aucun' : paysage} m={m} y={226} />
      <rect y="226" width="800" height="120" fill={eau[0]} />
      <path d="M0 270h800v76H0z" fill={eau[1]} opacity="0.6" />
      <path d="M40 246h90M210 262h140M470 240h80M600 276h150M90 300h120M380 310h160" stroke="#fff" strokeOpacity={m.nuit ? 0.2 : 0.5} strokeWidth="3" strokeLinecap="round" />
      {/* Une pirogue avec son pagayeur, au large. */}
      <Objet cle="pirogue" x={560} y={262} taille={170} ancre="base" />
      <Figurant x={556} y={250} s={0.36} peau="#3A2117" haut="#C85A37" />
      <Objet cle="pirogue" x={170} y={322} taille={230} ancre="base" />
      <path d="M0 330Q200 312 420 326T800 318V450H0Z" fill={ctx.terre[0]} />
      <Sol y={340} c={ctx.terre} />
      <path d="M0 330Q200 312 420 326T800 318" stroke="#fff" strokeOpacity="0.5" strokeWidth="4" fill="none" />
      <Palmier x={740} y={340} s={1} />
      <Objet cle="lampe" x={690} y={356} taille={34} ancre="base" />
    </g>
  );
}

/** Un pied de manioc : tiges fines et feuilles palmees (dessine une fois, reutilise). */
function Manioc() {
  const feuille = (a, i) => (
    <g key={i} transform={`rotate(${a})`}>
      {[-30, -15, 0, 15, 30].map((b) => (
        <ellipse key={b} cx="0" cy="-16" rx="3.2" ry="15" transform={`rotate(${b})`} fill={i % 2 ? '#3E8A47' : '#2F6B3A'} />
      ))}
    </g>
  );
 return (
    <g>
      <path d="M0 0V-90M0 -60l-18 -26M0 -40l20 -30" stroke="#8C5A6B" strokeWidth="3" fill="none" />
      <g transform="translate(0 -90)">{[-20, 30].map(feuille)}</g>
      <g transform="translate(-18 -86)">{[-40].map(feuille)}</g>
      <g transform="translate(20 -70)">{[40].map(feuille)}</g>
    </g>
  );
}

/** Un pied de mais : la tige, les longues feuilles, l'epi. */
function Mais({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0V-130" stroke="#7FA04A" strokeWidth="4" />
      {[[-110, -1], [-86, 1], [-60, -1], [-36, 1]].map(([yy, c]) => (
        <path key={yy} d={`M0 ${yy}q${c * 30} -10 ${c * 46} 14q${-c * 20} -16 ${-c * 46} -8z`} fill="#6E9A3E" />
      ))}
      <ellipse cx="6" cy="-72" rx="5" ry="13" fill="#E8C34A" />
      <path d="M0 -130l-6 -14M0 -130l6 -14M0 -130v-16" stroke="#C9A24A" strokeWidth="2" />
    </g>
  );
}

/** Le champ : buttes de terre, manioc et mais, une houe plantee. */
function Champ({ ctx }) {
  const brun = ctx.terre[0] === '#CF7A46' ? '#B5602F' : '#9C6B3E';
  return (
    <Exterieur ctx={ctx} sol={258}>
      {[278, 306, 340].map((y, i) => (
        <path key={y} d={`M0 ${y}q100 -14 200 0t200 0t200 0t200 0V${y + 10}H0Z`} fill={brun} opacity={0.5 + i * 0.15} />
      ))}
      <defs>
        <g id={`${ctx.ids}m`}>
          <Manioc />
        </g>
      </defs>
      {[30, 130, 230, 560, 660, 760].map((x, i) => (
        <use key={x} href={`#${ctx.ids}m`} transform={`translate(${x} ${i % 2 ? 300 : 286}) scale(${i % 2 ? 0.95 : 0.8})`} />
      ))}
      {[330, 380, 430, 480].map((x, i) => <Mais key={x} x={x} y={274 - (i % 2) * 4} s={0.72} />)}
      <Palmier x={720} y={260} s={0.7} />
      {/* La houe plantee dans la terre. */}
      <g transform="translate(600 352) rotate(14)">
        <path d="M0 0V-84" stroke="#8C5A2B" strokeWidth="6" strokeLinecap="round" />
        <path d="M-4 -2h26l-4 18q-14 -2 -22 -10z" fill="#8A96A3" />
      </g>
    </Exterieur>
  );
}

/** Le terrain de foot : la terre, les buts en bois, quelques spectateurs. */
function TerrainFoot({ ctx }) {
  const but = (x, s) => (
    <g transform={`translate(${x} 0) scale(${s} 1)`}>
      <path d="M0 330V200M110 300V190M0 200L110 190" stroke="#8C5A2B" strokeWidth="8" strokeLinecap="round" />
      <path d="M0 200l-30 20v104M110 190l-26 18v96" stroke="#8C5A2B" strokeWidth="3" opacity="0.6" fill="none" />
    </g>
  );
  return (
    <Exterieur ctx={ctx} sol={256}>
      <Manguier x={400} y={262} s={0.6} />
      <path d="M0 300Q400 284 800 300M400 270v200" stroke="#fff" strokeOpacity="0.45" strokeWidth="4" fill="none" />
      <ellipse cx="400" cy="300" rx="90" ry="16" stroke="#fff" strokeOpacity="0.45" strokeWidth="4" fill="none" />
      {but(40, 1)}
      {but(760, -1)}
      {[[200, '#4F2D1D', '#C85A37', 0], [236, '#653B23', '#E0A93C', 1], [560, '#9B6440', '#3BA4E0', 0], [600, '#7F4B2B', '#2E9C86', 1]].map(([x, peau, haut, f], i) => (
        <Figurant key={x} x={x} y={262} s={i % 2 ? 0.42 : 0.38} peau={peau} haut={haut} bas={f ? haut : '#2F3B4C'} f={!!f} bras={i === 2 ? 1 : 0} />
      ))}
    </Exterieur>
  );
}

export const DECORS_NATURE = {
  fleuve: { Fond: Fleuve, lampes: [[690, 338]] },
  champ: { Fond: Champ, lampes: [] },
  'terrain-foot': { Fond: TerrainFoot, lampes: [] },
};
