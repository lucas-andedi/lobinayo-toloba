// Toloba. Imagier : la MAISON (23 cles), de la parcelle en briques au
// mbabula de la cour. Cadre 120 x 120, objet centre en x 60, pose sur y 106.
// Aplats francs, une ombre et un reflet, jamais de contour noir.

/* eslint-disable react/no-unknown-property */

const BOIS = '#A0632F';
const BOIS_FONCE = '#7A4A26';
const BOIS_CLAIR = '#C98F4E';
const ALU = '#B9C2C8';
const ALU_FONCE = '#8E989F';

/** La maison de parcelle : briques cuites, toit de tole ondulee, porte en tole. */
function Maison() {
  return (
    <g>
      <rect x="18" y="50" width="84" height="56" fill="#C8643A" />
      {[57, 64, 71, 78, 85, 92, 99].map((y, i) => (
        <g key={y} stroke="#A44E2A" strokeWidth="1.2">
          <path d={`M18 ${y}h84`} />
          {[0, 1, 2, 3, 4, 5, 6].filter((c) => 22 + c * 13 + (i % 2 ? 6 : 0) < 100).map((c) => (
            <path key={c} d={`M${22 + c * 13 + (i % 2 ? 6 : 0)} ${y - 7}v7`} />
          ))}
        </g>
      ))}
      <rect x="18" y="50" width="84" height="6" fill="#A44E2A" opacity="0.6" />
      <path d="M8 54L22 24H98L112 54Z" fill="#AEB8BE" />
      {[16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96, 104].map((x) => (
        <path key={x} d={`M${x} 54L${24 + (x - 8) * 0.74} 24`} stroke="#8A969D" strokeWidth="2" />
      ))}
      <path d="M8 54H112" stroke="#7D888F" strokeWidth="3" />
      <path d="M30 40l10-4 2 6-10 4zM84 30l8-2 1 5-8 2z" fill="#B8642A" opacity="0.55" />
      <rect x="49" y="70" width="22" height="36" fill="#2E6F9E" />
      {[78, 86, 94].map((y) => <path key={y} d={`M50 ${y}h20`} stroke="#245A82" strokeWidth="2" />)}
      <circle cx="66" cy="89" r="1.8" fill="#E0A93C" />
      {[26, 78].map((x) => (
        <g key={x}>
          <rect x={x - 2} y="64" width="20" height="20" fill="#F4F1E8" />
          <rect x={x} y="66" width="16" height="16" fill="#1E4456" />
          <path d={`M${x + 4} 66v16M${x + 8} 66v16M${x + 12} 66v16`} stroke="#9AA6AD" strokeWidth="1.6" />
        </g>
      ))}
      <rect x="44" y="104" width="32" height="3" fill="#8C8072" />
    </g>
  );
}

/** La porte en tole peinte, dans son cadre. */
function Porte() {
  return (
    <g>
      <rect x="28" y="10" width="64" height="96" fill={BOIS_FONCE} />
      <rect x="34" y="16" width="52" height="90" fill="#2E6F9E" />
      <rect x="64" y="16" width="22" height="90" fill="#245A82" opacity="0.5" />
      <rect x="40" y="24" width="40" height="30" rx="2" fill="none" stroke="#5B95C4" strokeWidth="3" />
      <rect x="40" y="64" width="40" height="34" rx="2" fill="none" stroke="#5B95C4" strokeWidth="3" />
      <rect x="74" y="56" width="8" height="5" rx="2" fill="#E0A93C" />
      <circle cx="78" cy="64" r="1.6" fill="#0C2A3A" />
      <rect x="22" y="104" width="76" height="4" fill="#8C8072" />
    </g>
  );
}

/** La fenetre aux volets ouverts. */
function Fenetre() {
  const volet = (x) => (
    <g key={x}>
      <rect x={x} y="24" width="22" height="60" fill="#2E9C86" />
      {[32, 40, 48, 56, 64, 72].map((y) => <path key={y} d={`M${x + 3} ${y}h16`} stroke="#1F7A68" strokeWidth="2.5" />)}
    </g>
  );
  return (
    <g>
      {volet(14)}
      {volet(84)}
      <rect x="36" y="22" width="48" height="64" fill="#F4F1E8" />
      <rect x="40" y="26" width="40" height="56" fill="#9FD3EC" />
      <path d="M40 26h40v22c-14-6-28 6-40 0z" fill="#C4E6F5" />
      <path d="M60 26v56M40 54h40" stroke="#F4F1E8" strokeWidth="4" />
      <path d="M44 32l10-4M68 60l8-3" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <rect x="30" y="86" width="60" height="7" rx="1" fill="#D9D0BE" />
    </g>
  );
}

/** La chaise de bois, de profil (un peu de trois quarts). */
function Chaise() {
  return (
    <g>
      <path d="M48 64v42M90 64v42" stroke={BOIS_FONCE} strokeWidth="5" strokeLinecap="round" />
      <path d="M36 14v92" stroke={BOIS_FONCE} strokeWidth="6" strokeLinecap="round" />
      <path d="M32 60h52l6 6H38z" fill={BOIS_CLAIR} />
      <rect x="32" y="66" width="56" height="8" rx="2" fill={BOIS} />
      <path d="M30 14v92M80 72v34" stroke={BOIS} strokeWidth="7" strokeLinecap="round" />
      {[22, 34, 46].map((y) => <rect key={y} x="28" y={y} width="16" height="6" rx="2" fill={BOIS_CLAIR} />)}
      <path d="M32 92h48" stroke={BOIS} strokeWidth="4" />
    </g>
  );
}

/** La table de bois, vue de trois quarts. */
function Table() {
  return (
    <g>
      <path d="M38 56v46M102 48v46" stroke={BOIS_FONCE} strokeWidth="6" strokeLinecap="round" />
      <path d="M12 56L32 40H108L88 56Z" fill={BOIS_CLAIR} />
      <path d="M30 46h60M24 51h60" stroke="#B37A3E" strokeWidth="1.5" />
      <rect x="12" y="56" width="76" height="9" fill={BOIS} />
      <path d="M88 56l20-16v9l-20 16z" fill={BOIS_FONCE} />
      <path d="M18 62v44M82 62v44" stroke={BOIS} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

/** Le lit : tete de lit, matelas, oreiller, pagne en couverture. */
function Lit() {
  return (
    <g>
      <rect x="10" y="34" width="14" height="72" rx="3" fill={BOIS} />
      <rect x="14" y="40" width="6" height="22" rx="2" fill={BOIS_CLAIR} />
      <rect x="98" y="62" width="12" height="44" rx="3" fill={BOIS} />
      <rect x="20" y="82" width="82" height="12" fill={BOIS_FONCE} />
      <rect x="20" y="64" width="80" height="20" rx="4" fill="#F4F1E8" />
      <ellipse cx="38" cy="62" rx="14" ry="7" fill="#FBF8F2" />
      <path d="M50 62h46q4 0 4 4v18H48q-4-10 2-22z" fill="#2E9C86" />
      {[[60, 70], [74, 70], [88, 70], [67, 78], [81, 78], [95, 77]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#F2C14E" />
      ))}
      <path d="M22 94v12M98 94v12" stroke={BOIS_FONCE} strokeWidth="5" />
    </g>
  );
}

/** La moustiquaire pendue au plafond, tombant sur le lit. */
function Moustiquaire() {
  return (
    <g>
      <rect x="20" y="86" width="80" height="12" rx="3" fill="#F4F1E8" />
      <rect x="18" y="96" width="84" height="6" fill={BOIS} />
      <path d="M22 102v4M98 102v4" stroke={BOIS_FONCE} strokeWidth="4" />
      <path d="M60 16C42 18 18 62 14 100H106C102 62 78 18 60 16Z" fill="#E6F0F4" opacity="0.8" />
      {[-34, -20, -7, 7, 20, 34].map((dx) => (
        <path key={dx} d={`M60 18Q${60 + dx * 0.6} 50 ${60 + dx * 1.35} 100`} stroke="#BACBD3" strokeWidth="1.4" fill="none" />
      ))}
      {[46, 66, 86].map((y, i) => (
        <path key={y} d={`M${40 - i * 8} ${y}Q60 ${y + 4} ${80 + i * 8} ${y}`} stroke="#BACBD3" strokeWidth="1.2" fill="none" />
      ))}
      <path d="M14 100H106" stroke="#D2DEE4" strokeWidth="4" />
      <circle cx="60" cy="14" r="4" fill="none" stroke="#0C2A3A" strokeWidth="2" />
      <path d="M60 4v6" stroke="#0C2A3A" strokeWidth="2" />
    </g>
  );
}

/** La marmite en aluminium, son couvercle et ses deux poignees. */
function Marmite() {
  return (
    <g>
      <path d="M14 58h12M94 58h12" stroke={ALU_FONCE} strokeWidth="6" strokeLinecap="round" />
      <path d="M22 50h76v40q0 16-16 16H38q-16 0-16-16z" fill={ALU} />
      <path d="M80 50h18v40q0 16-16 16h-6c6-4 4-12 4-20z" fill={ALU_FONCE} />
      <path d="M28 58v34" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
      <ellipse cx="60" cy="50" rx="40" ry="8" fill="#D2D9DE" />
      <path d="M24 48c4-16 20-24 36-24s32 8 36 24c-10 4-62 4-72 0z" fill="#C7CFD4" />
      <path d="M38 36c6-4 12-6 18-6" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" fill="none" />
      <rect x="52" y="16" width="16" height="9" rx="4" fill="#1E2A33" />
    </g>
  );
}

/** Le mbabula : le brasero de tole, ses pieds et ses braises. */
function Mbabula() {
  return (
    <g>
      <path d="M40 84l-8 22M80 84l8 22M60 86v20" stroke="#3B4248" strokeWidth="5" strokeLinecap="round" />
      <path d="M22 46h76l-12 40H34z" fill="#4A5258" />
      <path d="M80 46h18l-12 40h-12z" fill="#353C42" />
      <path d="M30 58h8l2 8h-8z" fill="#8C5A3A" opacity="0.7" />
      <rect x="50" y="62" width="20" height="14" rx="2" fill="#2A1A12" />
      <rect x="53" y="66" width="14" height="8" rx="1" fill="#F26B21" />
      <ellipse cx="60" cy="46" rx="38" ry="8" fill="#5E676E" />
      <ellipse cx="60" cy="45" rx="33" ry="6" fill="#2A2A2A" />
      {[[42, 42, 8], [56, 38, 9], [72, 41, 8], [50, 46, 6], [66, 46, 6], [84, 44, 5]].map(([x, y, r]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#2B2522" />
      ))}
      {[[46, 40], [60, 36], [70, 42], [54, 44], [80, 43]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="3.4" fill="#F28C28" />
      ))}
      {[[48, 30], [64, 26], [56, 20]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.6" fill="#F2C14E" />
      ))}
    </g>
  );
}

/** L'assiette emaillee, vue de dessus, au liseré bleu. */
function Assiette() {
  return (
    <g>
      <ellipse cx="60" cy="84" rx="52" ry="22" fill="#CFC6B3" />
      <ellipse cx="60" cy="80" rx="52" ry="22" fill="#FBF8F2" />
      <ellipse cx="60" cy="80" rx="47" ry="19" fill="none" stroke="#2E6F9E" strokeWidth="3" />
      <ellipse cx="60" cy="82" rx="32" ry="12" fill="#ECE5D6" />
      <path d="M30 76c6-6 16-9 26-10" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Cuillere() {
  return (
    <g transform="rotate(35 60 62)">
      <rect x="56" y="48" width="8" height="60" rx="4" fill={ALU_FONCE} />
      <rect x="57" y="48" width="4" height="58" rx="2" fill={ALU} />
      <ellipse cx="60" cy="30" rx="15" ry="21" fill={ALU} />
      <ellipse cx="62" cy="31" rx="10" ry="15" fill={ALU_FONCE} />
      <ellipse cx="56" cy="24" rx="3.5" ry="7" fill="#fff" opacity="0.7" />
    </g>
  );
}

function Verre() {
  return (
    <g>
      <path d="M32 18h56l-7 82q-1 6-7 6H46q-6 0-7-6z" fill="#E2EFF4" />
      <path d="M35 48h50l-5 52q-1 4-5 4H45q-4 0-5-4z" fill="#8CCBE6" />
      <ellipse cx="60" cy="48" rx="25" ry="4" fill="#B8E0F0" />
      <path d="M72 48h13l-5 52q-1 4-5 4h-3c3-2 3-6 3-10z" fill="#6DB3D3" />
      <path d="M40 24l5 72" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <ellipse cx="60" cy="18" rx="28" ry="4" fill="none" stroke="#C9DCE4" strokeWidth="2" />
    </g>
  );
}

/** Le seau en plastique, l'anse de fil de fer, de l'eau dedans. */
function Seau() {
  return (
    <g>
      <path d="M24 44C24 10 96 10 96 44" stroke="#5A666E" strokeWidth="3" fill="none" />
      <path d="M22 44h76l-8 56q-1 6-7 6H37q-6 0-7-6z" fill="#2E9C86" />
      <path d="M78 44h20l-8 56q-1 6-7 6h-8c4-2 4-8 4-14z" fill="#1F7A68" />
      <path d="M26 58h68M28 90h62" stroke="#1F7A68" strokeWidth="3" />
      <path d="M32 62l4 36" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
      <ellipse cx="60" cy="44" rx="38" ry="8" fill="#5BB6A4" />
      <ellipse cx="60" cy="45" rx="33" ry="5.5" fill="#6FB7D6" />
      <circle cx="24" cy="44" r="3" fill="#1F7A68" />
      <circle cx="96" cy="44" r="3" fill="#1F7A68" />
    </g>
  );
}

/** Le bidon jaune de vingt litres. */
function Bidon() {
  return (
    <g>
      <path d="M30 32q0-8 8-8h12l6-8h22q8 0 8 8v74q0 8-8 8H38q-8 0-8-8z" fill="#F2C230" />
      <path d="M72 16h6q8 0 8 8v74q0 8-8 8h-8c4-2 6-6 6-12V28q0-6-4-12z" fill="#D9A41E" />
      <rect x="56" y="22" width="22" height="9" rx="4" fill="#D9A41E" />
      <rect x="60" y="25" width="14" height="4" rx="2" fill="#F7DD7A" />
      <rect x="32" y="16" width="14" height="10" rx="2" fill="#C8553D" />
      <path d="M40 48l32 40M72 48l-32 40" stroke="#D9A41E" strokeWidth="5" strokeLinecap="round" />
      <path d="M36 36v62" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
    </g>
  );
}

/** Le balai de nervures de palmier, noue d'un chiffon. */
function Balai() {
  const brins = [-22, -16, -10, -5, 0, 5, 10, 16, 22];
  return (
    <g transform="rotate(-32 60 60)">
      {brins.map((d, i) => (
        <path key={d} d={`M${58 + d * 0.08} 18Q${60 + d * 0.3} 56 ${60 + d} 98`} stroke={i % 2 ? '#A8834A' : '#C9A46A'} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      ))}
      <path d="M54 12h12v24H54z" fill="#C9A46A" />
      <rect x="51" y="26" width="18" height="10" rx="3" fill="#C8553D" />
      <path d="M52 30h16" stroke="#9E3F26" strokeWidth="2" />
    </g>
  );
}

/** La lampe tempete : reservoir, verre, flamme, anse. */
function Lampe() {
  return (
    <g>
      <path d="M44 34C44 6 76 6 76 34" stroke="#3B4248" strokeWidth="3" fill="none" />
      <path d="M42 40l6-8h24l6 8z" fill="#C8553D" />
      <rect x="40" y="38" width="40" height="5" rx="2" fill="#9E3F26" />
      <ellipse cx="60" cy="64" rx="18" ry="22" fill="#FFF3C4" />
      <ellipse cx="60" cy="64" rx="11" ry="15" fill="#FFE07A" opacity="0.7" />
      <path d="M60 52c6 8 6 14 0 18-6-4-6-10 0-18z" fill="#F28C28" />
      <path d="M60 60c2 4 2 7 0 9-2-2-2-5 0-9z" fill="#FFF3C4" />
      <path d="M44 44v40M76 44v40M60 42v4" stroke="#3B4248" strokeWidth="2.5" />
      <path d="M48 52l2 26" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <rect x="36" y="84" width="48" height="8" rx="3" fill="#9E3F26" />
      <path d="M38 92h44l-3 12q-1 2-3 2H44q-2 0-3-2z" fill="#C8553D" />
      <path d="M74 92h8l-3 12q-1 2-3 2h-4z" fill="#9E3F26" />
    </g>
  );
}

/** La television a ecran plat sur son pied. */
function Television() {
  return (
    <g>
      <path d="M52 86h16l4 14H48z" fill="#2A3640" />
      <rect x="32" y="100" width="56" height="6" rx="3" fill="#1E2A33" />
      <rect x="8" y="20" width="104" height="68" rx="5" fill="#1E2A33" />
      <rect x="14" y="26" width="92" height="56" rx="2" fill="#7CC4E8" />
      <path d="M14 66c18-14 36-14 52-4s28 8 40 0v20H14z" fill="#4FA36B" />
      <path d="M14 74c22-8 44-4 92 0v8H14z" fill="#2E7D4F" />
      <circle cx="84" cy="42" r="8" fill="#F2C14E" />
      <path d="M18 30l20 0" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <circle cx="100" cy="85" r="1.4" fill="#E0362A" />
    </g>
  );
}

/** Le telephone portable, une conversation a l'ecran. */
function Telephone() {
  return (
    <g transform="rotate(-8 60 60)">
      <rect x="34" y="12" width="52" height="94" rx="9" fill="#22303C" />
      <rect x="39" y="22" width="42" height="74" rx="3" fill="#E6F2F6" />
      <rect x="54" y="16" width="12" height="2.6" rx="1.3" fill="#4A5A66" />
      <rect x="43" y="30" width="26" height="11" rx="5" fill="#FFFFFF" />
      <rect x="51" y="46" width="26" height="11" rx="5" fill="#2E9C86" />
      <rect x="43" y="62" width="22" height="11" rx="5" fill="#FFFFFF" />
      <rect x="55" y="78" width="22" height="11" rx="5" fill="#2E9C86" />
      <rect x="54" y="99" width="12" height="3" rx="1.5" fill="#4A5A66" />
    </g>
  );
}

/** Le poste de radio a piles, son antenne et sa poignee. */
function Radio() {
  return (
    <g>
      <path d="M86 44L106 10" stroke="#8E989F" strokeWidth="3" strokeLinecap="round" />
      <circle cx="106" cy="10" r="3" fill="#8E989F" />
      <path d="M34 44V30q0-6 6-6h40q6 0 6 6v14" stroke="#1E2A33" strokeWidth="6" fill="none" />
      <rect x="12" y="42" width="96" height="62" rx="9" fill="#C8553D" />
      <rect x="12" y="88" width="96" height="16" rx="8" fill="#9E3F26" />
      <circle cx="42" cy="72" r="22" fill="#2A1E1A" />
      {[-12, -4, 4, 12].flatMap((dx) => [-12, -4, 4, 12].map((dy) => (dx * dx + dy * dy < 200 ? <circle key={`${dx}${dy}`} cx={42 + dx} cy={72 + dy} r="2.2" fill="#5A4A44" /> : null)))}
      <rect x="70" y="54" width="30" height="16" rx="2" fill="#F4E6C0" />
      {[74, 79, 84, 89, 94].map((x) => <path key={x} d={`M${x} 56v5`} stroke="#9E3F26" strokeWidth="1.2" />)}
      <path d="M86 55v14" stroke="#E0362A" strokeWidth="1.6" />
      <circle cx="76" cy="82" r="5" fill="#1E2A33" />
      <circle cx="94" cy="82" r="5" fill="#1E2A33" />
    </g>
  );
}

/** La cle de la maison. */
function Cle() {
  return (
    <g transform="rotate(-30 60 60)">
      <circle cx="30" cy="60" r="20" fill="#E0A93C" />
      <circle cx="30" cy="60" r="8" fill="#FBF8F2" />
      <path d="M26 46a14 14 0 0 1 14 4" stroke="#F7D98A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="46" y="55" width="62" height="10" rx="3" fill="#E0A93C" />
      <path d="M86 65h7v12h-7zM98 65h8v16h-8z" fill="#C98F26" />
      <path d="M50 58h52" stroke="#F7D98A" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/** Le pain de savon et sa mousse. */
function Savon() {
  return (
    <g>
      <path d="M16 76l20-14h68l-20 14z" fill="#8FD0C2" />
      <path d="M16 76h68v26H16z" fill="#5BB6A4" />
      <path d="M84 76l20-14v26l-20 14z" fill="#3E9C88" />
      <path d="M30 84h40" stroke="#8FD0C2" strokeWidth="4" strokeLinecap="round" />
      {[[40, 46, 11], [58, 36, 8], [74, 48, 9], [90, 34, 6], [28, 30, 6], [56, 58, 6]].map(([x, y, r]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r={r} fill="#EAF6FA" stroke="#B8DDE8" strokeWidth="1.5" />
          <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.25} fill="#fff" />
        </g>
      ))}
    </g>
  );
}

/** La bassine emaillee pleine de tomates, comme au marche. */
function Bassine() {
  const tomates = [[26, 50], [40, 46], [54, 44], [68, 44], [82, 46], [94, 50], [34, 38], [48, 34], [62, 32], [76, 34], [88, 40], [42, 24], [56, 22], [70, 24], [60, 12]];
  return (
    <g>
      {tomates.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y + 8} r="9" fill={i % 3 ? '#DE4A2F' : '#C93A24'} />
          <circle cx={x - 3} cy={y + 5} r="2.4" fill="#fff" opacity="0.3" />
          <path d={`M${x - 3} ${y}l3 2 3-2`} stroke="#3E8E3A" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d="M8 58h104l-14 42q-2 6-8 6H30q-6 0-8-6z" fill="#2E6F9E" />
      <path d="M88 58h24l-14 42q-2 6-8 6h-8c6-4 8-12 8-20z" fill="#245A82" />
      {[30, 52, 74].map((x) => (
        <g key={x}>
          {[0, 72, 144, 216, 288].map((a) => {
            const t = (a * Math.PI) / 180;
            return <circle key={a} cx={Math.round((x + 4.5 * Math.cos(t)) * 10) / 10} cy={Math.round((82 + 4.5 * Math.sin(t)) * 10) / 10} r="3" fill="#FBF8F2" />;
          })}
          <circle cx={x} cy="82" r="2.4" fill="#F2C14E" />
        </g>
      ))}
      <ellipse cx="60" cy="58" rx="53" ry="6" fill="#FBF8F2" />
      <path d="M8 58q52 10 104 0" stroke="#D2DEE4" strokeWidth="2" fill="none" />
    </g>
  );
}

/** Le mortier de bois et son pilon. */
function Mortier() {
  return (
    <g>
      <path d="M84 16L58 56" stroke="#B88A5A" strokeWidth="8" strokeLinecap="round" />
      <path d="M84 16L75 31" stroke="#D2A876" strokeWidth="11" strokeLinecap="round" />
      <path d="M84 16l-4 6" stroke="#E8C49A" strokeWidth="4" strokeLinecap="round" />
      <path d="M26 44h68c0 16-10 26-20 30v6c8 4 14 12 14 26H32c0-14 6-22 14-26v-6c-10-4-20-14-20-30z" fill={BOIS} />
      <path d="M78 44h16c0 16-10 26-20 30v6c8 4 14 12 14 26H76c4-12 0-20-6-26v-6c8-6 10-18 8-30z" fill={BOIS_FONCE} />
      <ellipse cx="60" cy="44" rx="34" ry="7" fill={BOIS_CLAIR} />
      <ellipse cx="60" cy="45" rx="26" ry="4.5" fill="#5A3418" />
      <path d="M46 76h28M44 84h32" stroke={BOIS_FONCE} strokeWidth="2.5" />
      <path d="M34 54c2 8 6 14 10 16" stroke="#C98F4E" strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  );
}

export const MAISON = {
  maison: { dessin: Maison, taille: 60, sol: 170 },
  porte: { dessin: Porte, taille: 60, sol: 120 },
  fenetre: { dessin: Fenetre, taille: 40, sol: 70 },
  chaise: { dessin: Chaise, taille: 50, sol: 70 },
  table: { dessin: Table, taille: 60, sol: 90 },
  lit: { dessin: Lit, taille: 80, sol: 140 },
  moustiquaire: { dessin: Moustiquaire, taille: 60, sol: 120 },
  marmite: { dessin: Marmite, taille: 40, sol: 44, prise: 'anse' },
  mbabula: { dessin: Mbabula, taille: 40, sol: 46 },
  assiette: { dessin: Assiette, taille: 30, sol: 30 },
  cuillere: { dessin: Cuillere, taille: 18, sol: 18 },
  verre: { dessin: Verre, taille: 16, sol: 20 },
  seau: { dessin: Seau, taille: 36, sol: 40, prise: 'anse' },
  bidon: { dessin: Bidon, taille: 38, sol: 42, prise: 'anse' },
  balai: { dessin: Balai, taille: 70, sol: 60, prise: 'anse' },
  lampe: { dessin: Lampe, taille: 26, sol: 30, prise: 'anse' },
  television: { dessin: Television, taille: 40, sol: 56 },
  telephone: { dessin: Telephone, taille: 16, sol: 18 },
  radio: { dessin: Radio, taille: 32, sol: 34, prise: 'anse' },
  cle: { dessin: Cle, taille: 12, sol: 14 },
  savon: { dessin: Savon, taille: 16, sol: 18 },
  bassine: { dessin: Bassine, taille: 64, sol: 60 },
  mortier: { dessin: Mortier, taille: 50, sol: 60 },
};
