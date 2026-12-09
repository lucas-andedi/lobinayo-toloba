// Toloba. Imagier : la NATURE (soleil, lune, pluie, nuage, manguier, fleur
// d'hibiscus, riviere, montagne, feu de bois, palmier a huile). Cadre 120 x 120.

/* eslint-disable react/no-unknown-property */

const rayons = (n, r1, r2, cx, cy) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i * 2 * Math.PI) / n;
    const b = a + Math.PI / n;
    const c = a - Math.PI / n;
    const p = (r, t) => `${Math.round((cx + r * Math.cos(t)) * 10) / 10} ${Math.round((cy + r * Math.sin(t)) * 10) / 10}`;
    return `M${p(r1, b)}L${p(r2, a)}L${p(r1, c)}Z`;
  }).join('');

function Soleil() {
  return (
    <g>
      <path d={rayons(12, 30, 50, 60, 60)} fill="#F29A2E" />
      <circle cx="60" cy="60" r="32" fill="#F7C531" />
      <circle cx="60" cy="60" r="24" fill="#FBDB5C" />
      <circle cx="51" cy="51" r="6" fill="#FFF4C2" opacity="0.8" />
    </g>
  );
}

function Lune() {
  return (
    <g>
      <circle cx="60" cy="60" r="50" fill="#1E3550" />
      <path d="M70 18A42 42 0 1 0 98 82A34 34 0 1 1 70 18Z" fill="#F6E7A8" />
      <circle cx="44" cy="66" r="5" fill="#E8D488" />
      <circle cx="56" cy="88" r="3.5" fill="#E8D488" />
      {[[88, 34, 3], [98, 56, 2], [76, 50, 2]].map(([x, y, r]) => <path key={x} d={`M${x} ${y - r * 2}L${x + r * 0.6} ${y - r * 0.6}L${x + r * 2} ${y}L${x + r * 0.6} ${y + r * 0.6}L${x} ${y + r * 2}L${x - r * 0.6} ${y + r * 0.6}L${x - r * 2} ${y}L${x - r * 0.6} ${y - r * 0.6}Z`} fill="#FFF4C2" />)}
    </g>
  );
}

const nuage = (c1, c2, dy = 0) => (
  <g transform={`translate(0 ${dy})`}>
    <path d="M22 70Q8 70 10 56Q12 44 26 46Q28 26 48 26Q62 26 68 38Q74 30 86 32Q102 36 100 52Q112 54 110 64Q108 72 98 72H24Z" fill={c1} />
    <path d="M14 64Q20 72 30 72H98Q106 72 109 66Q104 70 96 66Q60 74 22 64Z" fill={c2} />
    <circle cx="46" cy="40" r="7" fill="#fff" opacity="0.6" />
  </g>
);

function Pluie() {
  return (
    <g>
      {nuage('#9FB3C6', '#7F95AA', -10)}
      {[[28, 76], [48, 84], [68, 76], [88, 84], [38, 98], [58, 102], [78, 98]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}q-5 7 0 9q5 -2 0 -9z`} fill="#3E92D0" />)}
    </g>
  );
}

function Nuage() {
  return <g transform="translate(0 6)">{nuage('#C6DAEC', '#8EA9C4')}</g>;
}

// Le manguier, rond et sombre, charge de mangues.
function Arbre() {
  return (
    <g>
      <path d="M54 106L56 70L48 58M64 106L62 70L72 56" stroke="#7A4A26" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M52 106h16l-2 -40h-12z" fill="#7A4A26" />
      <circle cx="60" cy="44" r="34" fill="#2F7A3A" />
      <circle cx="32" cy="56" r="20" fill="#2F7A3A" />
      <circle cx="88" cy="56" r="20" fill="#2F7A3A" />
      <circle cx="48" cy="34" r="16" fill="#3E9448" />
      <circle cx="76" cy="40" r="14" fill="#3E9448" />
      <path d="M18 64q42 16 84 0q-6 12 -42 12t-42 -12z" fill="#24602C" />
      {[[40, 60], [70, 62], [86, 48], [56, 52], [30, 48]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="4" ry="5.5" fill="#F29A2E" />)}
    </g>
  );
}

// La fleur d'hibiscus, rouge, au coeur jaune.
function Fleur() {
  const petales = [0, 72, 144, 216, 288];
  return (
    <g>
      <path d="M60 106V56" stroke="#3E8A3A" strokeWidth="5" />
      <path d="M60 90q-24 -2 -30 -18q18 0 30 14zM60 80q22 -4 28 -18q-18 0 -28 14z" fill="#4E9A3A" />
      <g transform="translate(60 44)">
        {petales.map((a) => <ellipse key={a} cx="0" cy="-17" rx="13" ry="18" fill="#E23B4E" transform={`rotate(${a})`} />)}
        {petales.map((a) => <ellipse key={a} cx="0" cy="-8" rx="5" ry="8" fill="#B8203A" transform={`rotate(${a})`} />)}
        <path d="M0 0L10 -20" stroke="#F7C531" strokeWidth="3" strokeLinecap="round" />
        <circle cx="10" cy="-21" r="4" fill="#F7C531" />
      </g>
    </g>
  );
}

function Riviere() {
  return (
    <g>
      <rect x="4" y="14" width="112" height="92" rx="10" fill="#8CC66A" />
      <path d="M4 36Q60 26 116 36V14H4Z" fill="#BFE3F2" />
      <path d="M4 36Q60 26 116 36V40Q60 32 4 40Z" fill="#4E8A3A" />
      <path d="M56 38H66Q80 50 62 62Q40 76 70 92Q80 100 84 106H24Q20 92 40 80Q62 66 50 52Q46 44 56 38Z" fill="#3E92D0" />
      <path d="M58 46q4 4 0 8M50 70q-6 4 -2 10M60 92q8 4 10 10" stroke="#BFE3F2" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="22" cy="58" r="9" fill="#3E7C2E" />
      <circle cx="98" cy="70" r="11" fill="#3E7C2E" />
    </g>
  );
}

// La montagne aux neiges, comme le Ruwenzori, et une colline verte.
function Montagne() {
  return (
    <g>
      <path d="M2 106L48 22L94 106Z" fill="#6E7F93" />
      <path d="M48 22L94 106H60Z" fill="#56677A" />
      <path d="M48 22L62 48L54 44L48 52L42 44L34 48Z" fill="#F7F9FB" />
      <path d="M40 106Q70 52 118 74V106Z" fill="#4E9A3A" />
      <path d="M60 106Q84 70 118 84V106Z" fill="#3E8A30" />
    </g>
  );
}

function Feu() {
  return (
    <g>
      <path d="M18 104L100 86M20 86L102 104" stroke="#7A4A26" strokeWidth="10" strokeLinecap="round" />
      <path d="M60 18Q72 40 84 52Q96 70 86 86Q76 98 60 98Q40 98 32 84Q24 66 40 52Q42 66 50 66Q44 40 60 18Z" fill="#E85D3A" />
      <path d="M62 44Q76 62 76 76Q74 94 60 94Q44 92 44 78Q46 66 54 62Q56 72 62 72Q58 58 62 44Z" fill="#F29A2E" />
      <path d="M60 66Q68 76 66 84Q62 92 56 88Q50 82 56 74Q58 78 60 78Z" fill="#F7D13C" />
    </g>
  );
}

// Le palmier a huile, aux regimes de noix rouges.
function Palmier() {
  const palmes = [[-70, 50], [-35, 46], [0, 44], [35, 46], [70, 50], [-100, 40], [100, 40]];
  return (
    <g>
      <path d="M58 106Q50 70 62 34" stroke="#8C6A46" strokeWidth="11" fill="none" strokeLinecap="round" />
      {[96, 84, 72, 60, 48].map((y) => <path key={y} d={`M${y > 70 ? 52 : 54} ${y}h12`} stroke="#6E5236" strokeWidth="2.4" transform={`rotate(-8 60 ${y})`} />)}
      <g transform="translate(62 32)">
        {palmes.map(([a, l]) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d={`M0 0Q${l * 0.2} -${l * 0.7} 0 -${l}Q-${l * 0.2} -${l * 0.7} 0 0Z`} fill={Math.abs(a) > 60 ? '#2F7A3A' : '#3E9448'} transform="scale(1.6 1)" />
            <path d={`M0 0V-${l - 4}`} stroke="#24602C" strokeWidth="1.6" />
          </g>
        ))}
        {[[-7, 6], [0, 9], [7, 6]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#D84A2A" />)}
      </g>
    </g>
  );
}

export const NATURE = {
  soleil: { dessin: Soleil, taille: 40, sol: 60, ombre: false },
  lune: { dessin: Lune, taille: 40, sol: 60, ombre: false },
  pluie: { dessin: Pluie, taille: 50, sol: 90, ombre: false },
  nuage: { dessin: Nuage, taille: 50, sol: 90, ombre: false },
  arbre: { dessin: Arbre, taille: 70, sol: 180 },
  fleur: { dessin: Fleur, taille: 26, sol: 34 },
  riviere: { dessin: Riviere, taille: 60, sol: 200, ombre: false },
  montagne: { dessin: Montagne, taille: 70, sol: 200 },
  feu: { dessin: Feu, taille: 40, sol: 50 },
  palmier: { dessin: Palmier, taille: 80, sol: 200 },
};
