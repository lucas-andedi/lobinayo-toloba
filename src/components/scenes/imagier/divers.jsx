// Toloba. Imagier : les VETEMENTS (chemise, pantalon, pagne wax plie, robe,
// chaussures, chapeau de paille), LE TEMPS (horloge, calendrier) et les JEUX
// (ballon). Cadre 120 x 120, pose sur y 106.

/* eslint-disable react/no-unknown-property */

import { Motif } from '../avatar/motifs';

const ENCRE = '#0C2A3A';

function Chemise() {
  return (
    <g>
      <path d="M40 18L22 26L8 52L24 60L32 48V104H88V48L96 60L112 52L98 26L80 18Q60 26 40 18Z" fill="#8EC5E8" />
      <path d="M32 48V60M88 48V60" stroke="#6FA8CF" strokeWidth="2" />
      <path d="M40 18L50 34L60 26L70 34L80 18Q60 24 40 18Z" fill="#F4F8FB" />
      <path d="M60 28V104" stroke="#6FA8CF" strokeWidth="2" />
      {[42, 58, 74, 90].map((y) => <circle key={y} cx="64" cy={y} r="2" fill="#F4F8FB" />)}
      <path d="M38 50h14v14H38z" fill="none" stroke="#6FA8CF" strokeWidth="2" />
    </g>
  );
}

function Pantalon() {
  return (
    <g>
      <path d="M30 18H90L98 106H70L60 48L50 106H22Z" fill="#3B4F6B" />
      <rect x="30" y="18" width="60" height="9" fill="#2F3F57" />
      {[36, 52, 68, 84].map((x) => <rect key={x} x={x - 1.5} y="16" width="3" height="12" fill="#22303C" />)}
      <path d="M60 27V48" stroke="#22303C" strokeWidth="2" />
      <path d="M38 34q8 6 14 0M82 34q-8 6 -14 0" stroke="#22303C" strokeWidth="2" fill="none" />
      <path d="M36 60L32 104M84 60L88 104" stroke="#4E6585" strokeWidth="2" />
    </g>
  );
}

// Un pagne wax plie, pose en pile, le motif bien en vue.
function Pagne({ id = 'pagne' }) {
  const m = `${id}-wax`;
  const m2 = `${id}-wax2`;
  return (
    <g>
      <defs>
        <Motif id={m} motif="cercles" c1="#C8553D" c2="#1E4456" echelle={1.2} />
        <Motif id={m2} motif="feuilles" c1="#F2C14E" c2="#8C3620" echelle={1.2} />
      </defs>
      <path d="M14 86H106V104Q60 108 14 104Z" fill="#2E9C86" />
      <path d="M14 86H106V104Q60 108 14 104Z" fill={`url(#${m2})`} />
      <path d="M10 62H110V84Q60 90 10 84Z" fill="#E0A93C" />
      <path d="M10 62H110V84Q60 90 10 84Z" fill={`url(#${m})`} />
      <path d="M14 34H106Q112 34 112 42V58Q60 64 8 58V42Q8 34 14 34Z" fill="#7A3E9D" />
      <path d="M14 34H106Q112 34 112 42V58Q60 64 8 58V42Q8 34 14 34Z" fill={`url(#${m2})`} />
      <path d="M8 58Q60 64 112 58M10 84Q60 90 110 84" stroke="#0C2A3A" strokeOpacity="0.25" strokeWidth="2" fill="none" />
      <path d="M100 34v26" stroke="#5A2A78" strokeWidth="3" />
    </g>
  );
}

function Robe() {
  return (
    <g>
      <path d="M44 14Q60 22 76 14L92 22L102 40L88 46L82 38L78 54L100 104H20L42 54L38 38L32 46L18 40L28 22Z" fill="#D94F6B" />
      <path d="M44 14Q60 30 76 14" stroke="#B83A54" strokeWidth="3" fill="none" />
      <path d="M41 54H79" stroke="#F2C14E" strokeWidth="5" />
      {[[48, 70], [66, 66], [56, 84], [38, 92], [76, 88], [86, 100], [30, 100], [58, 98]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#FFE3EA" />)}
    </g>
  );
}

function Chaussure({ dx, c, c2 }) {
  return (
    <g transform={`translate(${dx} 0)`}>
      <path d="M8 98Q6 78 14 70L30 66Q36 76 48 76Q62 78 70 88Q74 96 72 100H8Z" fill={c} />
      <path d="M14 70L30 66Q34 72 40 74L18 80Z" fill={c2} />
      <path d="M6 98H74Q74 104 68 104H10Q6 104 6 98Z" fill="#2A1E16" />
      <path d="M36 80l6 -4M42 82l6 -4" stroke="#F4EEDF" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

function Chaussures() {
  return (
    <g>
      <Chaussure dx={40} c="#7A4A26" c2="#5A3418" />
      <Chaussure dx={4} c="#8C5A32" c2="#6A3E1E" />
    </g>
  );
}

// Le chapeau de paille des champs.
function Chapeau() {
  return (
    <g>
      <ellipse cx="60" cy="84" rx="54" ry="16" fill="#D9B26A" />
      <ellipse cx="60" cy="80" rx="46" ry="11" fill="#E6C27E" />
      <path d="M32 80Q32 38 60 38Q88 38 88 80Q60 88 32 80Z" fill="#E6C27E" />
      <path d="M33 70Q60 78 87 70V78Q60 86 33 78Z" fill="#C85A37" />
      <path d="M40 54q20 -6 40 0M38 62q22 -5 44 0M20 88q40 10 80 0" stroke="#C9A05A" strokeWidth="1.8" fill="none" />
    </g>
  );
}

// Le reveil, rond, a deux cloches.
function Horloge() {
  const marques = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const r1 = i % 3 ? 27 : 24;
    return <path key={i} d={`M${60 + r1 * Math.sin(a)} ${60 - r1 * Math.cos(a)}L${60 + 30 * Math.sin(a)} ${60 - 30 * Math.cos(a)}`} stroke={ENCRE} strokeWidth={i % 3 ? 2 : 3.4} strokeLinecap="round" />;
  });
  return (
    <g>
      <path d="M36 92L28 106M84 92L92 106" stroke="#8C1F1F" strokeWidth="6" strokeLinecap="round" />
      <circle cx="34" cy="26" r="12" fill="#C8102E" />
      <circle cx="86" cy="26" r="12" fill="#C8102E" />
      <path d="M50 18h20" stroke="#8C1F1F" strokeWidth="5" strokeLinecap="round" />
      <circle cx="60" cy="60" r="42" fill="#D72F2A" />
      <circle cx="60" cy="60" r="34" fill="#FFFDF8" />
      {marques}
      <path d="M60 60L48 46M60 60L60 34" stroke={ENCRE} strokeWidth="4" strokeLinecap="round" />
      <path d="M60 60L76 72" stroke="#C8553D" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="60" cy="60" r="3.5" fill={ENCRE} />
    </g>
  );
}

function Calendrier() {
  const cases = [];
  for (let l = 0; l < 4; l += 1) for (let c = 0; c < 5; c += 1) cases.push([24 + c * 15, 50 + l * 13]);
  return (
    <g>
      <rect x="14" y="20" width="92" height="88" rx="6" fill="#FFFDF8" />
      <rect x="14" y="20" width="92" height="24" rx="6" fill="#C85A37" />
      <rect x="14" y="36" width="92" height="8" fill="#C85A37" />
      {[34, 60, 86].map((x) => <rect key={x} x={x - 3} y="12" width="6" height="16" rx="3" fill="#4C5560" />)}
      <path d="M30 32h60" stroke="#F7D9C8" strokeWidth="4" strokeLinecap="round" />
      {cases.map(([x, y], i) => <rect key={i} x={x} y={y} width="11" height="9" rx="1.5" fill={i === 13 ? '#E0A93C' : '#E3DCCB'} />)}
      <circle cx="84.5" cy="80.5" r="10" fill="none" stroke="#C8102E" strokeWidth="2.6" />
    </g>
  );
}

function Ballon({ id = 'ballon' }) {
  const pent = (cx, cy, r, rot = 0) => {
    const pts = Array.from({ length: 5 }, (_, i) => {
      const a = ((i * 72 + rot - 90) * Math.PI) / 180;
      return `${Math.round((cx + r * Math.cos(a)) * 10) / 10} ${Math.round((cy + r * Math.sin(a)) * 10) / 10}`;
    });
    return `M${pts.join('L')}Z`;
  };
  return (
    <g>
      <clipPath id={`${id}-c`}>
        <circle cx="60" cy="68" r="38" />
      </clipPath>
      <circle cx="60" cy="68" r="40" fill="#B8C0C8" />
      <circle cx="60" cy="68" r="38" fill="#FBFBF7" />
      <g clipPath={`url(#${id}-c)`}>
      <path d={pent(60, 66, 12)} fill="#22272E" />
      <g stroke="#9AA3AB" strokeWidth="1.6">
        {[0, 72, 144, 216, 288].map((a) => {
          const t = ((a - 90) * Math.PI) / 180;
          return <path key={a} d={`M${60 + 12 * Math.cos(t)} ${66 + 12 * Math.sin(t)}L${60 + 26 * Math.cos(t)} ${66 + 26 * Math.sin(t)}`} />;
        })}
      </g>
      {[54, 126, 198, 270, 342].map((a) => {
        const t = (a * Math.PI) / 180;
        return <path key={a} d={pent(60 + 33 * Math.cos(t), 68 + 33 * Math.sin(t), 9, a + 90)} fill="#22272E" />;
      })}
      <path d="M60 30a38 38 0 0 1 0 76a26 38 0 0 0 0 -76z" fill="#0C2A3A" opacity="0.09" />
      </g>
      <circle cx="46" cy="48" r="6" fill="#fff" opacity="0.7" />
    </g>
  );
}

export const VETEMENTS = {
  chemise: { dessin: Chemise, taille: 40 },
  pantalon: { dessin: Pantalon, taille: 44 },
  pagne: { dessin: Pagne, taille: 36 },
  robe: { dessin: Robe, taille: 46 },
  chaussures: { dessin: Chaussures, taille: 24 },
  chapeau: { dessin: Chapeau, taille: 30 },
};

export const TEMPS = {
  horloge: { dessin: Horloge, taille: 26 },
  calendrier: { dessin: Calendrier, taille: 30, ombre: false },
};

export const JEUX = {
  ballon: { dessin: Ballon, taille: 26 },
};
