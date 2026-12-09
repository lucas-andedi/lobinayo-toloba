// Toloba. Imagier : le CORPS. Peau foncee (carnation « cannelle » de
// Learning), la partie nommee grosse et centree, les paumes plus claires.
// Cadre 120 x 120.

/* eslint-disable react/no-unknown-property */

import { carnationDe, CHEVEUX_NOIRS } from '../avatar/apparence';
import { Visage, geometrieDe, calotte } from '../avatar/visage';

const C = { ...carnationDe('cannelle'), cheveux: CHEVEUX_NOIRS };
const PAUME = '#B07A55';
const ENCRE = '#24150E';
const BLANC = '#FBF8F2';

function Tete() {
  const g = geometrieDe('rond');
  return (
    <g>
      <path d="M48 92h24v14H48z" fill={C.ombre} />
      <path d="M20 106q4 -14 40 -14t40 14z" fill="#2E9C86" />
      <g transform="translate(60 54) scale(3.3) translate(-60 -52)">
        <Visage g={g} c={C} expr="grand" />
        <path d={calotte(g)} fill={C.cheveux} />
      </g>
    </g>
  );
}

function Oeil() {
  return (
    <g>
      <ellipse cx="60" cy="62" rx="54" ry="34" fill={C.peau} />
      <path d="M22 42q38 -26 76 -2" stroke={CHEVEUX_NOIRS} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M16 64Q60 24 104 64Q60 96 16 64Z" fill={BLANC} />
      <circle cx="60" cy="63" r="19" fill="#5B3420" />
      <circle cx="60" cy="63" r="13" fill="#3A1E10" />
      <circle cx="60" cy="63" r="8" fill={ENCRE} />
      <circle cx="66" cy="56" r="4.5" fill="#fff" />
      <path d="M16 64Q60 24 104 64" stroke={ENCRE} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M30 52l-6 -6M44 44l-3 -7M60 41v-7M76 44l3 -7M90 52l6 -6" stroke={ENCRE} strokeWidth="3" strokeLinecap="round" />
      <path d="M20 66Q60 94 100 66" stroke={C.ombre} strokeWidth="2.5" fill="none" />
    </g>
  );
}

function Oreille() {
  return (
    <g>
      <circle cx="60" cy="60" r="54" fill="#43261A" />
      <path d="M14 34A54 54 0 0 1 74 8Q44 16 34 40Q30 50 30 62Q20 56 14 34Z" fill={CHEVEUX_NOIRS} />
      <path d="M50 18C84 8 104 36 92 62C86 76 76 78 74 90C72 104 52 110 44 98C38 90 44 80 42 72C38 54 32 28 50 18Z" fill="#9B6440" />
      <path d="M54 32C74 26 86 44 78 58C74 66 66 66 64 76C62 84 58 88 54 84" stroke={C.peau} strokeWidth="6" fill="none" strokeLinecap="round" />
      <ellipse cx="62" cy="58" rx="7" ry="9" fill={C.ombre} />
      <path d="M56 22C80 16 96 34 92 52" stroke={C.clair} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
      <circle cx="56" cy="99" r="4" fill="#E0A93C" />
    </g>
  );
}

function Nez() {
  return (
    <g>
      <circle cx="60" cy="60" r="52" fill={C.peau} />
      <path d="M22 22q12 -6 24 0M74 22q12 -6 24 0" stroke={CHEVEUX_NOIRS} strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="34" cy="34" rx="8" ry="5" fill={BLANC} />
      <ellipse cx="86" cy="34" rx="8" ry="5" fill={BLANC} />
      <circle cx="34" cy="34" r="4" fill={ENCRE} />
      <circle cx="86" cy="34" r="4" fill={ENCRE} />
      <path d="M52 30C52 50 44 60 38 70C34 78 40 86 48 84Q60 90 72 84C80 86 86 78 82 70C76 60 68 50 68 30Z" fill={C.clair} />
      <path d="M38 72C34 82 44 88 50 82M82 72C86 82 76 88 70 82" stroke={C.ombre} strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="50" cy="80" rx="5" ry="3" fill={C.ombre} />
      <ellipse cx="70" cy="80" rx="5" ry="3" fill={C.ombre} />
      <path d="M56 42q-2 16 -4 22" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
      <path d="M42 100q18 8 36 0" stroke={C.levres} strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Bouche() {
  return (
    <g>
      <ellipse cx="60" cy="62" rx="54" ry="40" fill={C.peau} />
      <path d="M50 30q10 6 20 0" stroke={C.ombre} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M18 60Q40 44 60 52Q80 44 102 60Q60 70 18 60Z" fill="#6B2A26" />
      <path d="M18 60Q60 72 102 60Q84 98 60 98Q36 98 18 60Z" fill="#7E3430" />
      <path d="M26 63Q60 74 94 63Q90 72 60 74Q30 72 26 63Z" fill={BLANC} />
      <path d="M44 63v8M60 65v9M76 63v8" stroke="#DCD6C8" strokeWidth="1.5" />
      <path d="M40 86q20 6 40 0" stroke="#A65450" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

function Dent() {
  return (
    <g>
      <circle cx="60" cy="58" r="48" fill="#DCEEF6" />
      <path d="M30 34C30 14 50 14 60 22C70 14 90 14 90 34C90 54 84 62 82 82C80 102 70 104 66 86C64 76 56 76 54 86C50 104 40 102 38 82C36 62 30 54 30 34Z" fill="#FFFFFF" />
      <path d="M78 26C88 32 88 50 82 62C80 74 80 90 76 98C74 102 70 100 70 92C72 70 80 56 78 26Z" fill="#D6E4EE" />
      <path d="M40 28q6 -6 12 -2" stroke="#E8F1F7" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M100 18v14M93 25h14M18 58v10M13 63h10" stroke="#E0A93C" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Main() {
  const doigts = [[36, 54, 30, 22], [48, 46, 46, 12], [60, 44, 62, 10], [72, 46, 78, 16]];
  return (
    <g>
      <path d="M46 100h30v8H46z" fill={C.peau} />
      {doigts.map(([x1, y1, x2, y2]) => <path key={x2} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={C.peau} strokeWidth="13" strokeLinecap="round" />)}
      <path d="M78 66L100 50" stroke={C.peau} strokeWidth="14" strokeLinecap="round" />
      <path d="M34 50Q32 92 50 102H74Q86 92 86 62Q86 46 60 44Q36 44 34 50Z" fill={C.peau} />
      <path d="M42 62Q44 90 56 94H70Q80 86 78 64Q60 56 42 62Z" fill={PAUME} />
      <path d="M48 70q12 6 26 -2M50 80q10 4 20 -4" stroke={C.ombre} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
      {doigts.map(([, , x2, y2]) => <path key={x2} d={`M${x2 - 3} ${y2 + 2}h6`} stroke={PAUME} strokeWidth="4" strokeLinecap="round" />)}
    </g>
  );
}

function Bras() {
  return (
    <g>
      <path d="M8 58q14 -6 24 0v28q-12 6 -24 0z" fill="#2E9C86" />
      <path d="M30 72H76L84 30" stroke={C.peau} strokeWidth="24" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 66q18 -18 36 0" fill={C.peau} />
      <path d="M38 64q16 -14 32 -2" stroke={C.clair} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
      <circle cx="84" cy="24" r="16" fill={C.peau} />
      <path d="M76 18h14M75 25h15" stroke={C.ombre} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30 84H72" stroke={C.ombre} strokeWidth="4" strokeLinecap="round" opacity="0.5" />
      <path d="M26 58q14 -4 24 -2" stroke="#25806D" strokeWidth="3" fill="none" />
    </g>
  );
}

function Jambe() {
  return (
    <g>
      <path d="M40 14h36l2 26H38z" fill="#1E5AA8" />
      <path d="M56 38Q50 62 56 70Q52 86 54 96" stroke={C.peau} strokeWidth="22" fill="none" strokeLinecap="round" />
      <ellipse cx="56" cy="66" rx="10" ry="7" fill={C.clair} opacity="0.5" />
      <path d="M44 96Q44 90 54 90Q66 90 76 96Q86 100 86 104Q86 107 80 107H48Q42 107 44 96Z" fill={C.peau} />
      <path d="M44 104h42" stroke="#8C3620" strokeWidth="4" strokeLinecap="round" />
      <path d="M56 92q10 2 14 8" stroke="#8C3620" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Pied() {
  const orteils = [[78, 74, 4], [85, 76, 4.6], [92, 78.5, 5.2], [100, 82, 6.4]];
  return (
    <g>
      <path d="M34 8H54L56 54Q60 66 78 72Q98 76 106 82Q114 88 111 97Q108 104 96 104H34Q20 104 21 90Q22 72 32 58Z" fill={C.peau} />
      {orteils.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={C.peau} />)}
      {orteils.slice(0, 3).map(([x, y, r]) => <path key={x} d={`M${x + r - 0.5} ${y - r * 0.6}q1 3 0 6`} stroke={C.ombre} strokeWidth="1.4" fill="none" strokeLinecap="round" />)}
      <ellipse cx="104" cy="81" rx="3.4" ry="2.4" fill={C.clair} />
      <path d="M28 101H98Q107 101 110 96" stroke={PAUME} strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="34" cy="74" r="5" fill={C.ombre} opacity="0.6" />
      <path d="M50 8V40" stroke={C.ombre} strokeWidth="3" opacity="0.35" />
    </g>
  );
}

function Ventre() {
  return (
    <g>
      <path d="M24 26Q22 16 32 16H88Q98 16 96 26L98 86H22Z" fill={C.peau} />
      <path d="M22 84h76v22H22z" fill="#C85A37" />
      <path d="M22 90h76" stroke="#AE4527" strokeWidth="2" />
      <path d="M34 34q12 8 24 2M62 36q12 6 24 -2" stroke={C.ombre} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="60" cy="64" rx="26" ry="20" fill={C.clair} opacity="0.55" />
      <ellipse cx="60" cy="68" rx="4" ry="5" fill={C.ombre} />
      <circle cx="60" cy="68" r="13" fill="none" stroke="#E0A93C" strokeWidth="3" strokeDasharray="5 4" />
      <path d="M10 26q4 -10 14 -10v30q-10 -4 -14 -20zM110 26q-4 -10 -14 -10v30q10 -4 14 -20z" fill={C.peau} />
    </g>
  );
}

function Dos() {
  return (
    <g>
      <rect x="50" y="20" width="20" height="14" fill={C.ombre} />
      <circle cx="60" cy="16" r="14" fill={CHEVEUX_NOIRS} />
      <path d="M18 46Q20 30 40 30H80Q100 30 102 46L96 92H24Z" fill={C.peau} />
      <path d="M22 90h76v16H22z" fill="#1E4456" />
      <path d="M60 34V88" stroke={C.ombre} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 6" />
      <path d="M60 36V86" stroke={C.ombre} strokeWidth="1.5" opacity="0.6" />
      <path d="M34 44q8 12 18 6M86 44q-8 12 -18 6" stroke={C.ombre} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M28 74q6 6 14 6M92 74q-6 6 -14 6" stroke={C.ombre} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.6" />
      <path d="M8 66Q10 38 22 38L20 70ZM112 66Q110 38 98 38L100 70Z" fill={C.peau} />
    </g>
  );
}

function Cheveux() {
  const t = [];
  for (let d = 0; d < 360; d += 22.5) {
    const a = (d * Math.PI) / 180;
    t.push(<circle key={d} cx={Math.round(60 + 44 * Math.cos(a))} cy={Math.round(48 + 36 * Math.sin(a))} r="11" fill={CHEVEUX_NOIRS} />);
  }
  return (
    <g>
      <path d="M50 92h20v14H50z" fill={C.ombre} />
      <ellipse cx="60" cy="48" rx="44" ry="36" fill={CHEVEUX_NOIRS} />
      {t}
      {[[38, 30], [58, 22], [80, 32], [44, 52], [74, 50]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#4A3A30" />)}
      <ellipse cx="60" cy="74" rx="20" ry="22" fill={C.peau} />
      <path d="M40 66q20 -16 40 0q-4 -12 -20 -12t-20 12z" fill={CHEVEUX_NOIRS} />
      <circle cx="52" cy="76" r="2.4" fill={ENCRE} />
      <circle cx="68" cy="76" r="2.4" fill={ENCRE} />
      <path d="M53 86q7 5 14 0" stroke={C.levres} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </g>
  );
}

export const CORPS = {
  tete: { dessin: Tete, taille: 30 },
  oeil: { dessin: Oeil, taille: 24, ombre: false },
  oreille: { dessin: Oreille, taille: 24, ombre: false },
  nez: { dessin: Nez, taille: 24, ombre: false },
  bouche: { dessin: Bouche, taille: 24, ombre: false },
  dent: { dessin: Dent, taille: 20 },
  main: { dessin: Main, taille: 24, ombre: false },
  bras: { dessin: Bras, taille: 30, ombre: false },
  jambe: { dessin: Jambe, taille: 34 },
  pied: { dessin: Pied, taille: 26 },
  ventre: { dessin: Ventre, taille: 30, ombre: false },
  dos: { dessin: Dos, taille: 30, ombre: false },
  cheveux: { dessin: Cheveux, taille: 30, ombre: false },
};
