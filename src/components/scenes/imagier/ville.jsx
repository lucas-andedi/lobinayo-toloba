// Toloba. Imagier : la VILLE et les TRANSPORTS (taxi-bus jaune et bleu de
// Kinshasa, moto, pirogue, baleiniere, marche, batiments, billets de francs
// congolais). Vehicules de profil, tournes vers la droite. Cadre 120 x 120.

/* eslint-disable react/no-unknown-property */

const ENCRE = '#0C2A3A';
const VITRE = '#9FD0E8';

function Roue({ x, y = 94, r = 11 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#22272E" />
      <circle cx={x} cy={y} r={r * 0.48} fill="#B8BEC6" />
      <circle cx={x} cy={y} r={r * 0.16} fill="#22272E" />
    </g>
  );
}

// Le « 207 » de Kinshasa : minibus jaune, bande bleue, porte coulissante.
function TaxiBus() {
  return (
    <g>
      <rect x="20" y="30" width="62" height="4" rx="1" fill="#5A4A3A" />
      <path d="M26 30v-4M44 30v-4M62 30v-4M78 30v-4" stroke="#5A4A3A" strokeWidth="2" />
      <path d="M8 40Q8 34 14 34H86Q96 34 102 46L112 62Q114 66 114 72V92H8Z" fill="#F2C230" />
      <path d="M8 66H114V76H8Z" fill="#1E5AA8" />
      <path d="M90 40H86V60H110L102 46Q98 40 90 40Z" fill={VITRE} />
      {[14, 34, 54].map((x) => <rect key={x} x={x} y="40" width="17" height="20" rx="2" fill={VITRE} />)}
      <path d="M74 38V92" stroke="#C9A020" strokeWidth="1.6" />
      <rect x="8" y="88" width="106" height="6" rx="2" fill="#3A3F46" />
      <rect x="106" y="76" width="8" height="5" rx="1" fill="#FFF4C2" />
      <rect x="8" y="78" width="5" height="5" fill="#D72F2A" />
      <Roue x={28} />
      <Roue x={94} />
    </g>
  );
}

function Voiture() {
  return (
    <g>
      <path d="M8 74Q8 64 18 62L32 60L46 44Q50 40 58 40H80Q88 40 92 46L100 60Q112 62 112 72V88H8Z" fill="#C8553D" />
      <path d="M38 60L50 47Q52 45 56 45H66V60ZM70 45H80Q84 45 86 48L94 60H70Z" fill={VITRE} />
      <path d="M68 60V86M66 70h-6" stroke="#9E3E26" strokeWidth="1.6" />
      <rect x="8" y="84" width="104" height="6" rx="2" fill="#3A3F46" />
      <rect x="104" y="68" width="8" height="5" rx="1.5" fill="#FFF4C2" />
      <rect x="8" y="68" width="5" height="5" fill="#E85D3A" />
      <Roue x={32} y={90} />
      <Roue x={90} y={90} />
    </g>
  );
}

// La moto des taxis-motos (wewa).
function Moto() {
  return (
    <g>
      <Roue x={26} y={88} r={16} />
      <Roue x={94} y={88} r={16} />
      <path d="M94 88L82 50" stroke="#8A9098" strokeWidth="4" strokeLinecap="round" />
      <path d="M78 46h12" stroke={ENCRE} strokeWidth="5" strokeLinecap="round" />
      <path d="M30 70Q34 60 48 60H70L84 58L80 74L58 84H40Z" fill="#C8102E" />
      <path d="M34 62Q36 52 50 54H66Q70 58 66 62H34Z" fill="#22272E" />
      <rect x="46" y="74" width="18" height="12" rx="3" fill="#6A7078" />
      <path d="M26 88L44 80" stroke="#8A9098" strokeWidth="4" />
      <path d="M16 74q8 -8 20 -4" stroke="#8C1020" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="90" cy="56" r="4.5" fill="#FFF4C2" />
    </g>
  );
}

function Velo() {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="28" cy="84" r="20" stroke="#22272E" strokeWidth="5" />
      <circle cx="92" cy="84" r="20" stroke="#22272E" strokeWidth="5" />
      <path d="M28 84L46 52H80L92 84M46 52L60 84H28M60 84L80 52" stroke="#2E9C86" strokeWidth="5" />
      <path d="M44 52l-4 -10M34 42h14" stroke="#22272E" strokeWidth="5" />
      <path d="M80 52l-4 -16l12 -2" stroke="#22272E" strokeWidth="4" />
      <circle cx="60" cy="84" r="5" fill="#8A9098" stroke="none" />
      <path d="M28 84l-1 0M92 84l-1 0" stroke="#B8BEC6" strokeWidth="6" />
    </g>
  );
}

function Pirogue() {
  return (
    <g>
      <path d="M2 100Q60 92 118 100V106H2Z" fill="#5BA8CF" />
      <path d="M4 70Q8 92 30 94H90Q112 92 116 70Q60 80 4 70Z" fill="#8C5A32" />
      <path d="M4 70Q60 80 116 70Q112 76 106 78Q60 86 14 78Q8 76 4 70Z" fill="#5A3A22" />
      <path d="M20 86H100" stroke="#A8703E" strokeWidth="2.5" />
      <path d="M30 50L84 92" stroke="#C9A06A" strokeWidth="4" strokeLinecap="round" />
      <path d="M80 86q6 -2 12 6q-6 6 -14 -2z" fill="#C9A06A" />
      <path d="M10 102q8 -4 16 0M90 102q8 -4 16 0" stroke="#E8F4FA" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

// La baleiniere du fleuve : coque peinte, toit de toile, sacs sur le pont.
function Bateau() {
  return (
    <g>
      <path d="M2 98Q60 90 118 98V106H2Z" fill="#5BA8CF" />
      <path d="M4 68H116L106 92Q60 98 14 92Z" fill="#2E7DAF" />
      <path d="M4 68H116L114 74H6Z" fill="#F4F1E8" />
      <path d="M12 82H108" stroke="#E0A93C" strokeWidth="3" />
      <path d="M22 68V44M88 68V44" stroke="#7A4A26" strokeWidth="2.4" />
      <path d="M16 46Q55 34 94 46V40Q55 30 16 40Z" fill="#C85A37" />
      {[30, 44, 58].map((x, i) => <rect key={x} x={x} y={56 - (i % 2) * 4} width="13" height={12 + (i % 2) * 4} rx="3" fill={['#E8D8B0', '#C9A06A', '#D8CDB8'][i]} />)}
      <path d="M100 68V30" stroke="#5A4A3A" strokeWidth="2" />
      <path d="M101 30h14v9H101z" fill="#3BA4E0" />
      <path d="M101 39L115 30v3L104 39z" fill="#C8102E" />
      <path d="M10 102q8 -4 16 0M92 102q8 -4 16 0" stroke="#E8F4FA" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Avion() {
  return (
    <g>
      <path d="M20 38L30 38L44 58H20Z" fill="#2E9C86" />
      <path d="M50 70L74 98H86L72 70Z" fill="#B8C4CE" />
      <path d="M14 56Q14 50 24 50H96Q112 50 114 62Q112 70 98 70H26Q14 70 14 56Z" fill="#F4F6F8" />
      <path d="M14 60H114Q113 66 106 69H26Q16 68 14 60Z" fill="#D8DEE4" />
      <path d="M100 52Q108 52 112 60H98Z" fill={VITRE} />
      {[36, 46, 56, 66, 76, 86].map((x) => <circle key={x} cx={x} cy="57" r="2.4" fill="#5B8BA8" />)}
      <path d="M50 58L66 30H76L70 58Z" fill="#C9D3DB" />
      <path d="M22 50h20" stroke="#2E9C86" strokeWidth="2" />
    </g>
  );
}

function Route() {
  return (
    <g>
      <rect x="4" y="14" width="112" height="92" rx="10" fill="#8CC66A" />
      <path d="M4 34Q30 24 60 26Q90 24 116 34V14H4Z" fill="#BFE3F2" />
      <path d="M54 30H66L104 106H16Z" fill="#5E646B" />
      <path d="M54 30L16 106M66 30L104 106" stroke="#E8D9A8" strokeWidth="3" />
      {[[60, 40, 2, 6], [60, 56, 3, 10], [60, 78, 4, 16]].map(([x, y, w, h]) => <rect key={y} x={x - w / 2} y={y} width={w} height={h} fill="#F2C230" />)}
      <circle cx="24" cy="46" r="10" fill="#4E8A3A" />
      <circle cx="98" cy="50" r="12" fill="#4E8A3A" />
    </g>
  );
}

function Pont() {
  return (
    <g>
      <path d="M4 88Q60 80 116 88V106H4Z" fill="#5BA8CF" />
      <path d="M4 56H116V68H4Z" fill="#C9B89A" />
      <path d="M4 68H116V74Q102 74 98 92H84Q80 74 60 74Q40 74 36 92H22Q18 74 4 74Z" fill="#A8977A" />
      <path d="M4 56H116" stroke="#8A7A60" strokeWidth="2" />
      <path d="M8 56V42M8 46H112M112 56V42" stroke="#C85A37" strokeWidth="3" fill="none" strokeLinecap="round" />
      {[24, 40, 56, 72, 88, 104].map((x) => <path key={x} d={`M${x} 46v10`} stroke="#C85A37" strokeWidth="2" />)}
      <path d="M50 96q10 -4 20 0" stroke="#E8F4FA" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Parasol({ x, c1, c2 }) {
  return (
    <g>
      <path d={`M${x} 40V86`} stroke="#7A4A26" strokeWidth="2.4" />
      <path d={`M${x - 28} 44Q${x} 14 ${x + 28} 44Z`} fill={c1} />
      <path d={`M${x - 10} 44Q${x} 18 ${x + 10} 44Z`} fill={c2} />
      <path d={`M${x - 28} 44q4.7 4 9.3 0q4.7 4 9.3 0q4.7 4 9.3 0q4.7 4 9.3 0q4.7 4 9.3 0q4.7 4 9.3 0`} fill={c1} />
    </g>
  );
}

function Marche() {
  const tas = (x, c) => [0, 1, 2].map((i) => <circle key={i} cx={x - 6 + i * 6} cy={i === 1 ? 72 : 76} r="4" fill={c} />);
  return (
    <g>
      <Parasol x={34} c1="#C8553D" c2="#F2C230" />
      <Parasol x={86} c1="#2E9C86" c2="#F4F1E8" />
      <rect x="10" y="80" width="100" height="8" rx="2" fill="#9C6234" />
      <path d="M16 88V106M104 88V106M60 88V106" stroke="#7A4A26" strokeWidth="4" />
      <ellipse cx="34" cy="80" rx="16" ry="5" fill="#B8BEC6" />
      <ellipse cx="86" cy="80" rx="16" ry="5" fill="#E85D3A" />
      {tas(34, '#D72F2A')}
      {tas(86, '#F29A2E')}
      <path d="M54 70h12v10H54z" fill="#4E8A3A" />
      <path d="M54 70q6 -8 12 0" fill="#6DBA4A" />
    </g>
  );
}

function Hopital() {
  return (
    <g>
      <rect x="12" y="34" width="96" height="72" fill="#F7F5EF" />
      <path d="M8 34L60 18L112 34Z" fill="#9AA3AB" />
      <rect x="12" y="88" width="96" height="18" fill="#3E7CB1" />
      <rect x="50" y="40" width="20" height="20" rx="2" fill="#fff" />
      <path d="M56 42h8v6h6v8h-6v6h-8v-6h-6v-8h6z" fill="#D72F2A" transform="translate(0 -1) scale(1 0.95)" />
      {[20, 84].map((x) => <rect key={x} x={x} y="46" width="16" height="14" rx="1" fill="#5B8BA8" />)}
      {[20, 84].map((x) => <rect key={x} x={x} y="68" width="16" height="12" rx="1" fill="#5B8BA8" />)}
      <rect x="50" y="72" width="20" height="34" fill="#2F5A6E" />
      <path d="M60 72V106" stroke="#F7F5EF" strokeWidth="1.4" />
    </g>
  );
}

function Eglise() {
  return (
    <g>
      <rect x="22" y="52" width="76" height="54" fill="#F2E6CC" />
      <path d="M18 56L60 26L102 56Z" fill="#C85A37" />
      <rect x="48" y="20" width="24" height="40" fill="#F7EEDA" />
      <path d="M46 22L60 8L74 22Z" fill="#AE4527" />
      <path d="M60 -2V12M54 4h12" stroke="#E0A93C" strokeWidth="3" strokeLinecap="round" transform="translate(0 2)" />
      <path d="M54 46a6 6 0 0 1 12 0v8H54z" fill="#5B8BA8" />
      <path d="M48 106V84a12 12 0 0 1 24 0v22z" fill="#7A4A26" />
      <path d="M60 74V106" stroke="#5A3A22" strokeWidth="1.4" />
      {[30, 82].map((x) => <path key={x} d={`M${x} 82v-12a4 4 0 0 1 8 0v12z`} fill="#5B8BA8" />)}
      <rect x="40" y="102" width="40" height="4" fill="#C9B89A" />
    </g>
  );
}

// La boutique de quartier : murs peints, auvent raye, comptoir garni.
function Boutique() {
  return (
    <g>
      <rect x="14" y="34" width="92" height="72" fill="#2E9C86" />
      <rect x="14" y="20" width="92" height="16" rx="2" fill="#F2C230" />
      <path d="M26 28h40M74 28h20" stroke="#C85A37" strokeWidth="4" strokeLinecap="round" />
      <path d="M10 36H110L104 50H16Z" fill="#F4F1E8" />
      {[16, 38, 60, 82].map((x) => <path key={x} d={`M${x + 2} 36h11l-1.5 14h-9z`} fill="#C8553D" />)}
      <rect x="22" y="54" width="76" height="30" fill="#3A2A20" />
      <path d="M22 66H98" stroke="#7A4A26" strokeWidth="2" />
      {[28, 40, 52, 64, 76, 88].map((x, i) => <rect key={x} x={x} y={i % 2 ? 56 : 58} width="7" height={i % 2 ? 10 : 8} rx="1" fill={['#E85D3A', '#F4F1E8', '#3E7CB1', '#F2C230', '#6DBA4A', '#D94F6B'][i]} />)}
      {[30, 46, 62, 78].map((x, i) => <rect key={x} x={x} y="70" width="10" height="12" rx="2" fill={['#F29A2E', '#D8CDB8', '#C8553D', '#F4F1E8'][i]} />)}
      <rect x="16" y="84" width="88" height="10" fill="#9C6234" />
      <rect x="16" y="94" width="88" height="12" fill="#25806D" />
    </g>
  );
}

// Des billets de francs congolais, stylises.
function Argent() {
  const billet = (r, c, c2, dx, dy) => (
    <g transform={`translate(${dx} ${dy}) rotate(${r} 60 66)`}>
      <rect x="18" y="44" width="84" height="44" rx="4" fill={c} />
      <rect x="22" y="48" width="76" height="36" rx="2" fill="none" stroke={c2} strokeWidth="1.6" />
      <circle cx="78" cy="66" r="11" fill={c2} opacity="0.7" />
      <path d="M30 58h26M30 66h18M30 74h22" stroke={c2} strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
    </g>
  );
  return (
    <g>
      {billet(-14, '#7FB07A', '#3E7044', -4, 4)}
      {billet(-4, '#E8B866', '#9C6A20', 0, 8)}
      {billet(8, '#7FA8D8', '#2F5A8E', 4, 16)}
      <text x="72" y="90" fontSize="11" fontWeight="800" fill="#1E3E66" fontFamily="system-ui, sans-serif" transform="rotate(8 60 66)">FC</text>
      <circle cx="26" cy="96" r="9" fill="#D9A940" />
      <circle cx="26" cy="96" r="6" fill="none" stroke="#B8862C" strokeWidth="1.6" />
    </g>
  );
}

export const VILLE = {
  'taxi-bus': { dessin: TaxiBus, taille: 90, sol: 240 },
  voiture: { dessin: Voiture, taille: 80, sol: 190 },
  moto: { dessin: Moto, taille: 70, sol: 120 },
  velo: { dessin: Velo, taille: 70, sol: 110 },
  pirogue: { dessin: Pirogue, taille: 90, sol: 220 },
  bateau: { dessin: Bateau, taille: 90, sol: 260 },
  avion: { dessin: Avion, taille: 50, sol: 160, ombre: false },
  route: { dessin: Route, taille: 60, sol: 200, ombre: false },
  pont: { dessin: Pont, taille: 60, sol: 220, ombre: false },
  marche: { dessin: Marche, taille: 60, sol: 180 },
  hopital: { dessin: Hopital, taille: 60, sol: 200 },
  eglise: { dessin: Eglise, taille: 60, sol: 200 },
  boutique: { dessin: Boutique, taille: 60, sol: 170 },
  argent: { dessin: Argent, taille: 18, sol: 24 },
};
