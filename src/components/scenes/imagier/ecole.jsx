// Toloba. Imagier : l'ECOLE (cahier, livre, stylo, craie, tableau noir,
// cartable, le batiment de l'ecole). Cadre 120 x 120, pose sur y 106.

/* eslint-disable react/no-unknown-property */

const ENCRE = '#0C2A3A';

function Cahier() {
  return (
    <g>
      <rect x="27" y="16" width="70" height="88" rx="4" fill="#2F6FA8" />
      <rect x="27" y="16" width="12" height="88" rx="4" fill="#245886" />
      {[26, 38, 50, 62, 74, 86, 98].map((y) => <circle key={y} cx="33" cy={y - 2} r="2" fill="#E8EEF4" />)}
      <rect x="48" y="36" width="40" height="26" rx="3" fill="#FFFDF8" />
      <path d="M53 45h30M53 53h22" stroke="#9CB6CC" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M93 22v76" stroke="#5B92C4" strokeWidth="3" />
    </g>
  );
}

function Livre() {
  return (
    <g>
      <path d="M8 40Q34 30 60 40Q86 30 112 40V100Q86 92 60 102Q34 92 8 100Z" fill="#C85A37" />
      <path d="M12 34Q36 26 58 36V96Q36 88 12 94Z" fill="#FFFDF8" />
      <path d="M108 34Q84 26 62 36V96Q84 88 108 94Z" fill="#F4EEDF" />
      <path d="M58 36Q60 38 62 36V96Q60 98 58 96Z" fill="#E2D6BC" />
      <g stroke="#B9B2A2" strokeWidth="2.2" strokeLinecap="round">
        {[46, 55, 64, 73].map((y) => <path key={y} d={`M20 ${y - 4}Q34 ${y - 9} 50 ${y - 4}M70 ${y - 4}Q86 ${y - 9} 100 ${y - 4}`} fill="none" />)}
      </g>
      <rect x="70" y="72" width="26" height="14" rx="2" fill="#E0A93C" opacity="0.8" />
    </g>
  );
}

function Stylo() {
  return (
    <g transform="rotate(-40 60 62)">
      <path d="M10 62l12 -6h8v12h-8z" fill="#E8DCC4" />
      <path d="M10 62l5 -2.5v5z" fill={ENCRE} />
      <rect x="30" y="55" width="62" height="14" rx="3" fill="#EEF2F5" />
      <rect x="30" y="65" width="62" height="4" fill="#C9D3DB" />
      <path d="M34 62h54" stroke="#1E5AA8" strokeWidth="2.2" />
      <rect x="88" y="53" width="24" height="18" rx="5" fill="#1E5AA8" />
      <rect x="92" y="47" width="16" height="6" rx="2" fill="#174A8C" />
    </g>
  );
}

function Craie() {
  const baton = (y, c, c2, r) => (
    <g key={y} transform={`rotate(${r} 60 ${y})`}>
      <rect x="20" y={y - 8} width="80" height="16" rx="8" fill={c} />
      <rect x="20" y={y + 2} width="80" height="6" rx="3" fill={c2} />
      <ellipse cx="96" cy={y} rx="4" ry="8" fill={c2} />
    </g>
  );
  return (
    <g>
      {baton(96, '#F7F4EC', '#DCD6C8', -4)}
      {baton(76, '#F6E27A', '#D9C24E', 6)}
      {baton(58, '#F4F1E8', '#D6D0C2', -8)}
      <circle cx="30" cy="104" r="2.4" fill="#E9E4D8" />
      <circle cx="38" cy="106" r="1.6" fill="#E9E4D8" />
    </g>
  );
}

function TableauNoir() {
  return (
    <g>
      <path d="M30 88L22 106M90 88L98 106" stroke="#7A4A26" strokeWidth="5" strokeLinecap="round" />
      <rect x="10" y="14" width="100" height="74" rx="4" fill="#9C6234" />
      <rect x="16" y="20" width="88" height="62" rx="2" fill="#2F4A3E" />
      <path d="M24 34q6 -8 12 0t12 0M24 50h22M54 32l10 14l10 -14M24 66h40" stroke="#F4F1E8" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.9" />
      <circle cx="90" cy="62" r="8" fill="none" stroke="#F6E27A" strokeWidth="3" />
      <rect x="14" y="86" width="92" height="6" rx="2" fill="#7A4A26" />
      <rect x="70" y="82" width="12" height="4" rx="2" fill="#F4F1E8" />
    </g>
  );
}

function Cartable() {
  return (
    <g>
      <path d="M46 30q0 -14 14 -14t14 14" stroke="#7E3A22" strokeWidth="6" fill="none" strokeLinecap="round" />
      <rect x="18" y="30" width="84" height="76" rx="10" fill="#C85A37" />
      <rect x="18" y="80" width="84" height="26" rx="8" fill="#AE4527" />
      <path d="M18 40q0 -10 10 -10h64q10 0 10 10v28q-42 10 -84 0z" fill="#D97B55" />
      <rect x="40" y="58" width="10" height="20" rx="2" fill="#7E3A22" />
      <rect x="70" y="58" width="10" height="20" rx="2" fill="#7E3A22" />
      <rect x="39" y="68" width="12" height="8" rx="1.5" fill="#E0A93C" />
      <rect x="69" y="68" width="12" height="8" rx="1.5" fill="#E0A93C" />
    </g>
  );
}

function Ecole() {
  return (
    <g>
      <path d="M22 106V18" stroke="#8A8F96" strokeWidth="2.4" />
      <path d="M23 19h24v16H23z" fill="#3BA4E0" />
      <path d="M23 35L47 19v4L27 35z" fill="#C8102E" />
      <path d="M28.5 21.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" fill="#F7D116" />
      <path d="M30 56L60 42L112 56Z" fill="#9AA3AB" />
      <path d="M30 56h82v4H30z" fill="#7F8890" />
      <rect x="34" y="60" width="74" height="46" fill="#F4F1E8" />
      <rect x="34" y="84" width="74" height="22" fill="#3E7CB1" />
      {[42, 66, 90].map((x) => <rect key={x} x={x} y="68" width="12" height="12" rx="1" fill="#2F4A5E" />)}
      {[42, 66, 90].map((x) => <path key={x} d={`M${x + 6} 68v12M${x} 74h12`} stroke="#F4F1E8" strokeWidth="1.2" />)}
      <rect x="62" y="88" width="16" height="18" fill="#7A4A26" />
      <rect x="30" y="104" width="82" height="3" fill="#C9B48A" />
    </g>
  );
}

export const ECOLE = {
  cahier: { dessin: Cahier, taille: 24 },
  livre: { dessin: Livre, taille: 26 },
  stylo: { dessin: Stylo, taille: 14 },
  craie: { dessin: Craie, taille: 10 },
  'tableau-noir': { dessin: TableauNoir, taille: 60, sol: 120 },
  cartable: { dessin: Cartable, taille: 36, sol: 40, prise: 'anse' },
  ecole: { dessin: Ecole, taille: 60, sol: 200 },
};
