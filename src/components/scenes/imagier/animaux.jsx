// Toloba. Imagier : les ANIMAUX de la parcelle, du village et du fleuve,
// vus de profil, tournes vers la droite. Cadre 120 x 120, pose sur y 106.

/* eslint-disable react/no-unknown-property */

const ENCRE = '#0C2A3A';

function Oeil({ x, y, r = 3 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={ENCRE} />
      <circle cx={x + r * 0.35} cy={y - r * 0.35} r={r * 0.38} fill="#fff" />
    </g>
  );
}

/** Des pattes droites : [x, haut] pour chaque patte. */
const pattes = (xs, haut, l, c, sabot) =>
  xs.map((x, i) => (
    <g key={i}>
      <rect x={x} y={haut} width={l} height={106 - haut} rx={l / 2.5} fill={c} />
      {sabot ? <rect x={x - 0.5} y="101" width={l + 1} height="5" rx="1.5" fill={sabot} /> : null}
    </g>
  ));

// Le chien de village, un basenji fauve a poitrail blanc et queue enroulee.
function Chien() {
  return (
    <g>
      {pattes([30, 74], 70, 9, '#A8682E')}
      <path d="M26 54q-14 -2 -12 -16q2 -8 10 -4q-6 4 -2 10q2 4 8 4z" fill="#C98F4E" />
      <ellipse cx="54" cy="62" rx="32" ry="16" fill="#C98F4E" />
      {pattes([40, 82], 70, 9, '#C98F4E')}
      <path d="M40 106h9M82 106h9" stroke="#F4EEDF" strokeWidth="4" strokeLinecap="round" />
      <path d="M72 58q4 -18 12 -26l14 2q10 4 10 14q0 6 -8 8l-12 2q-4 8 -8 14z" fill="#C98F4E" />
      <path d="M76 66q8 -10 10 -18q4 8 0 16q-4 8 -10 12z" fill="#F4EEDF" />
      <path d="M84 34l-2 -18l12 14z" fill="#A8682E" />
      <path d="M90 32l4 -18l6 18z" fill="#C98F4E" />
      <circle cx="107" cy="48" r="3.5" fill={ENCRE} />
      <Oeil x={94} y={41} r={2.8} />
      <path d="M99 54q4 2 8 0" stroke={ENCRE} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Chat() {
  return (
    <g>
      <path d="M36 102q-26 0 -22 -18q2 -8 10 -6q-6 6 -2 12q4 6 16 4z" fill="#D9883A" />
      <path d="M40 106Q30 72 50 58Q60 52 70 58Q86 72 78 106Z" fill="#E59A48" />
      <path d="M50 70q8 4 18 0M46 82q12 5 26 0M46 94q12 5 28 0" stroke="#C06F28" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M58 106V84M70 106V84" stroke="#F4EEDF" strokeWidth="7" strokeLinecap="round" />
      <circle cx="68" cy="42" r="20" fill="#E59A48" />
      <path d="M52 32l-2 -20l16 10zM78 24l10 -12l2 20z" fill="#E59A48" />
      <path d="M54 28l-1 -10l7 6zM80 24l6 -6l1 9z" fill="#F2B8A0" />
      <ellipse cx="72" cy="50" rx="10" ry="7" fill="#F4EEDF" />
      <circle cx="62" cy="40" r="3.6" fill="#7DB34A" />
      <circle cx="78" cy="40" r="3.6" fill="#7DB34A" />
      <path d="M62 37.5v5M78 37.5v5" stroke={ENCRE} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M70 47l2 2l2 -2z" fill="#D9707A" />
      <path d="M58 50h-10M58 53l-9 3M86 50h10M86 53l9 3" stroke="#8A6A50" strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

function Poule() {
  return (
    <g>
      <path d="M58 88v16M70 88v16M52 106h10M64 106h12" stroke="#E0A93C" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M38 52q-20 -10 -24 -30q14 4 22 16q-2 -18 6 -26q6 14 4 30z" fill="#3A2A20" />
      <path d="M30 56Q30 92 62 92Q90 92 90 62Q90 44 80 38Q72 56 52 52Q40 50 30 56Z" fill="#B5502A" />
      <path d="M44 66q14 18 34 6q-6 14 -20 14q-12 0 -14 -20z" fill="#8C3620" />
      <circle cx="82" cy="36" r="14" fill="#B5502A" />
      <path d="M74 24q2 -10 6 -4q2 -8 6 -2q4 -6 6 2q2 6 -4 8h-12z" fill="#D72F2A" />
      <path d="M95 34l10 4l-10 4z" fill="#E0A93C" />
      <path d="M92 44q4 6 0 10q-4 -2 -3 -8z" fill="#D72F2A" />
      <Oeil x={86} y={33} r={2.4} />
    </g>
  );
}

function Chevre() {
  return (
    <g>
      {pattes([28, 72], 66, 7, '#5A4232', '#2A1E16')}
      <path d="M22 50l-6 -10l8 4z" fill="#F4EEDF" />
      <path d="M22 56q0 -10 14 -10h36q12 0 12 12q0 14 -14 14H36q-14 0 -14 -16z" fill="#F4EEDF" />
      <path d="M46 48q10 -2 20 2q-2 10 -14 12q-8 0 -10 -6z" fill="#7A5236" />
      {pattes([36, 80], 66, 7, '#F4EEDF', '#2A1E16')}
      <path d="M76 54q2 -16 12 -24q8 -4 14 2l6 12q2 6 -4 8l-10 2q-6 2 -8 8z" fill="#F4EEDF" />
      <path d="M90 30q-2 -12 -10 -16q8 0 12 10z" fill="#9C8466" />
      <path d="M86 34q-14 4 -14 14q8 -4 14 -6z" fill="#D8CDB8" />
      <path d="M96 52q2 8 -2 14q-4 -6 -2 -14z" fill="#B8AA92" />
      <Oeil x={96} y={36} r={2.4} />
      <circle cx="106" cy="45" r="1.6" fill={ENCRE} />
    </g>
  );
}

function Cochon() {
  return (
    <g>
      {pattes([28, 70], 74, 10, '#D98A8A', '#8C4A4A')}
      <path d="M18 60q-10 -2 -8 -10q4 4 6 0q2 -4 -2 -6" stroke="#E8A0A0" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="56" cy="66" rx="40" ry="24" fill="#E8A0A0" />
      <path d="M26 74q30 18 60 0q-6 14 -30 14t-30 -14z" fill="#D98A8A" />
      {pattes([38, 80], 76, 10, '#E8A0A0', '#8C4A4A')}
      <circle cx="90" cy="58" r="18" fill="#E8A0A0" />
      <path d="M80 44l2 -16l12 10z" fill="#D98A8A" />
      <rect x="100" y="54" width="12" height="16" rx="5" fill="#F2B6B6" />
      <circle cx="107" cy="59" r="1.6" fill="#8C4A4A" />
      <circle cx="107" cy="65" r="1.6" fill="#8C4A4A" />
      <Oeil x={94} y={52} r={2.4} />
    </g>
  );
}

// La vache a longues cornes en lyre, comme celles du Kivu et de l'Ituri.
function Vache() {
  return (
    <g>
      {pattes([22, 68], 68, 9, '#E9E2D2', '#3A2A20')}
      <path d="M14 56q-6 10 -4 26" stroke="#E9E2D2" strokeWidth="3" fill="none" />
      <path d="M8 82l4 6l4 -6z" fill="#3A2A20" />
      <rect x="12" y="42" width="72" height="34" rx="16" fill="#F7F2E6" />
      <path d="M30 42q8 10 2 22q-8 6 -16 -2q-4 -14 14 -20zM58 46q14 -4 18 8q-2 14 -16 10q-8 -8 -2 -18z" fill="#8C4A2A" />
      <path d="M44 76q6 6 12 0z" fill="#F2B6B6" />
      {pattes([32, 76], 68, 9, '#F7F2E6', '#3A2A20')}
      <path d="M78 50q6 -14 18 -14q8 0 10 10l4 16q2 8 -6 10q-10 2 -16 -4z" fill="#F7F2E6" />
      <path d="M90 36q-12 -8 -14 -24q8 10 18 16M98 34q12 -6 14 -22q-8 10 -18 14" fill="#E8D8B0" />
      <path d="M84 40l-10 -2l8 8z" fill="#8C4A2A" />
      <ellipse cx="104" cy="66" rx="8" ry="6" fill="#E8A0A0" />
      <circle cx="101" cy="66" r="1.4" fill="#8C4A4A" />
      <circle cx="107" cy="66" r="1.4" fill="#8C4A4A" />
      <Oeil x={95} y={46} r={2.6} />
    </g>
  );
}

// Le tisserin jaune, l'oiseau des palmiers, sur sa branche.
function Oiseau() {
  return (
    <g>
      <path d="M8 92Q60 82 112 90" stroke="#7A4A26" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M92 86q8 -6 14 -2q-4 6 -14 2z" fill="#4E8A3A" />
      <path d="M58 84v8M66 84v8" stroke="#C98F4E" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 66l-24 18l26 -6z" fill="#B8962C" />
      <ellipse cx="60" cy="64" rx="26" ry="22" fill="#F2C230" />
      <path d="M40 60q14 -4 26 8q-10 10 -24 4q-6 -6 -2 -12z" fill="#C9A020" />
      <circle cx="80" cy="42" r="16" fill="#F2C230" />
      <path d="M72 34q10 -6 20 2q2 10 -6 16q-10 2 -14 -6z" fill="#2A1E16" />
      <path d="M94 40l14 4l-14 6z" fill="#3A2A20" />
      <circle cx="84" cy="40" r="3" fill="#C8553D" />
      <circle cx="84" cy="40" r="1.3" fill={ENCRE} />
    </g>
  );
}

// La mamba verte, enroulee, la tete levee.
function Serpent() {
  return (
    <g>
      <ellipse cx="54" cy="94" rx="40" ry="12" fill="#4E9A3A" />
      <ellipse cx="54" cy="90" rx="28" ry="8" fill="#6DBA4A" />
      <path d="M70 90Q86 84 84 62Q82 44 90 34" stroke="#5DAA42" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M72 88Q82 82 80 62" stroke="#A8D878" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="96" cy="30" rx="14" ry="9" fill="#5DAA42" transform="rotate(-10 96 30)" />
      <path d="M108 32l8 2l-6 1l6 3l-8 -2" stroke="#D72F2A" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <Oeil x={99} y={27} r={2.4} />
      {[24, 40, 56, 72].map((x) => <path key={x} d={`M${x} 98q4 -4 8 0`} stroke="#3E7C2E" strokeWidth="2" fill="none" />)}
    </g>
  );
}

function Singe() {
  return (
    <g>
      <path d="M40 96q-30 2 -28 -24q2 -18 16 -16q8 2 6 10q-4 -6 -10 -2q-6 6 -2 16q4 10 18 8" stroke="#7A4A26" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M36 106q-4 -40 22 -44q28 2 26 44z" fill="#8C5A32" />
      <ellipse cx="60" cy="88" rx="14" ry="14" fill="#C9A07A" />
      <path d="M44 72q-8 14 -2 30M78 72q10 10 6 30" stroke="#8C5A32" strokeWidth="9" fill="none" strokeLinecap="round" />
      <circle cx="62" cy="40" r="24" fill="#8C5A32" />
      <circle cx="38" cy="40" r="8" fill="#8C5A32" />
      <circle cx="86" cy="40" r="8" fill="#8C5A32" />
      <circle cx="38" cy="40" r="4.5" fill="#C9A07A" />
      <circle cx="86" cy="40" r="4.5" fill="#C9A07A" />
      <path d="M46 40q0 -12 16 -12q16 0 16 12q4 18 -16 20q-20 -2 -16 -20z" fill="#D8B48E" />
      <Oeil x={55} y={38} r={2.6} />
      <Oeil x={69} y={38} r={2.6} />
      <path d="M56 50q6 5 12 0" stroke="#5A3A22" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="60" cy="45" r="1" fill="#5A3A22" />
      <circle cx="64" cy="45" r="1" fill="#5A3A22" />
    </g>
  );
}

function Crocodile() {
  return (
    <g>
      <path d="M4 92Q30 86 40 78L40 98Q20 98 4 92Z" fill="#5E7A34" />
      <path d="M30 78Q60 62 86 72L112 76Q116 80 112 84L86 90Q60 100 30 98Z" fill="#6E8C3C" />
      <path d="M86 84L112 84Q114 90 108 92L86 94Z" fill="#5E7A34" />
      <path d="M88 84h22" stroke="#F4EEDF" strokeWidth="2" strokeDasharray="2 2" />
      <path d="M36 96Q60 104 84 94" stroke="#C9C47A" strokeWidth="5" fill="none" strokeLinecap="round" />
      {[34, 44, 54, 64, 74].map((x) => <path key={x} d={`M${x} ${x < 50 ? 77 : 72}l4 -6l4 6z`} fill="#4E6A2C" />)}
      {[46, 78].map((x) => <path key={x} d={`M${x} 94l-4 12h10l-2 -10z`} fill="#5E7A34" />)}
      <circle cx="90" cy="70" r="5" fill="#6E8C3C" />
      <circle cx="90" cy="69" r="2.6" fill="#E0C23C" />
      <circle cx="90.6" cy="69" r="1.2" fill={ENCRE} />
    </g>
  );
}

// Le moustique, rayé noir et blanc : celui qui donne le paludisme.
function Moustique() {
  return (
    <g>
      <ellipse cx="46" cy="40" rx="26" ry="10" fill="#BFE3F2" opacity="0.75" transform="rotate(-30 46 40)" />
      <ellipse cx="66" cy="36" rx="22" ry="9" fill="#D5EEF7" opacity="0.75" transform="rotate(-60 66 36)" />
      <g stroke="#3A3A3A" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M54 62l-14 20l-10 22M62 62l-4 22l-8 20M70 60l10 20l14 22M58 60l-20 8l-24 -4M66 60l20 0l20 -10M60 62l2 26l6 16" />
      </g>
      <path d="M22 70Q40 56 60 58L64 64Q42 76 22 70Z" fill="#2A2A2A" />
      {[30, 38, 46, 54].map((x) => <path key={x} d={`M${x} ${64 - (x - 30) * 0.12}v8`} stroke="#F4F4F4" strokeWidth="2.4" />)}
      <ellipse cx="68" cy="58" rx="9" ry="7" fill="#3A3A3A" />
      <circle cx="80" cy="54" r="6" fill="#2A2A2A" />
      <path d="M85 56l22 14" stroke="#2A2A2A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M82 49l10 -10M80 48l4 -12" stroke="#2A2A2A" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="82" cy="52" r="2" fill="#C8553D" />
    </g>
  );
}

export const ANIMAUX = {
  chien: { dessin: Chien, taille: 46, sol: 60 },
  chat: { dessin: Chat, taille: 34, sol: 40 },
  poule: { dessin: Poule, taille: 30, sol: 34 },
  chevre: { dessin: Chevre, taille: 50, sol: 70 },
  cochon: { dessin: Cochon, taille: 50, sol: 70 },
  vache: { dessin: Vache, taille: 80, sol: 130 },
  oiseau: { dessin: Oiseau, taille: 20, sol: 26, ombre: false },
  serpent: { dessin: Serpent, taille: 40, sol: 70 },
  singe: { dessin: Singe, taille: 40, sol: 60 },
  crocodile: { dessin: Crocodile, taille: 80, sol: 160 },
  moustique: { dessin: Moustique, taille: 14, sol: 16, ombre: false },
};
