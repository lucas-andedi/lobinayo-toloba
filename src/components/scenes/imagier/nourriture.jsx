// Toloba. Imagier : la NOURRITURE (30 cles), ce qu'on achete au marche et ce
// qu'on mange a la maison. Cadre 120 x 120, objet centre en x 60 et pose sur
// y 106. Aplats francs, une ombre et un reflet, jamais de contour noir.

/* eslint-disable react/no-unknown-property */

const BLANC = '#FBF8F2';

/** Une assiette emaillee vue un peu de dessus ; `c` le fond, `bord` le liseré. */
function Plat({ c = BLANC, creux = '#ECE5D6', bord = '#2E6F9E', children }) {
  return (
    <g>
      <ellipse cx="60" cy="94" rx="51" ry="13" fill="#CFC6B3" />
      <ellipse cx="60" cy="91" rx="51" ry="13" fill={c} />
      <ellipse cx="60" cy="91" rx="47" ry="11" fill="none" stroke={bord} strokeWidth="2.2" />
      <ellipse cx="60" cy="92" rx="35" ry="7.5" fill={creux} />
      {children}
    </g>
  );
}

/** Des feuilles (couronne, calice) en eventail autour d'un point. */
function Calice({ x, y, angles, rx = 9, ry = 3.2, c = '#3E8E3A' }) {
  return angles.map((a) => {
    const t = (a * Math.PI) / 180;
    const cx = Math.round((x + rx * 0.8 * Math.cos(t)) * 10) / 10;
    const cy = Math.round((y + rx * 0.5 * Math.sin(t)) * 10) / 10;
    return <ellipse key={a} cx={cx} cy={cy} rx={rx} ry={ry} fill={c} transform={`rotate(${a} ${cx} ${cy})`} />;
  });
}

function Tomate() {
  return (
    <g>
      <circle cx="88" cy="88" r="18" fill="#B8331F" />
      <circle cx="82" cy="81" r="4" fill="#fff" opacity="0.25" />
      <ellipse cx="54" cy="72" rx="40" ry="34" fill="#DE4A2F" />
      <path d="M90 66c4 22-14 40-38 40-14 0-26-6-32-16 10 8 26 10 40 6 18-6 30-18 30-30z" fill="#B8331F" />
      <ellipse cx="36" cy="60" rx="10" ry="7" fill="#fff" opacity="0.3" transform="rotate(-30 36 60)" />
      <Calice x={54} y={40} angles={[-170, -120, -60, -10, 40, 140]} rx={10} ry={3.4} />
      <path d="M54 40l2-10" stroke="#2F6B2C" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

function Oignon() {
  return (
    <g>
      <path d="M60 22c4 14 34 24 34 52 0 20-15 32-34 32S26 94 26 74c0-28 30-38 34-52z" fill="#A8395A" />
      <path d="M60 30c-2 16-18 26-18 46 0 16 8 26 18 28-22 0-30-14-30-30 0-22 24-32 30-44z" fill="#C9557A" />
      <path d="M60 32c6 14 24 22 24 44 0 14-8 24-20 28" stroke="#7E2443" strokeWidth="2" fill="none" />
      <path d="M60 34v68" stroke="#7E2443" strokeWidth="1.6" opacity="0.5" />
      <path d="M58 22l2-10 3 10" fill="#C7A16A" />
      <path d="M52 105l-3 4M60 106v4M68 105l3 4" stroke="#C7A16A" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="44" cy="66" rx="4" ry="9" fill="#fff" opacity="0.22" />
    </g>
  );
}

function Piment() {
  const p = (tr, c, o) => (
    <g transform={tr}>
      <path d="M30 40c18-2 44 6 58 30 6 10 10 22 4 26-8-12-22-22-36-28-14-6-28-8-30-18 0-6 2-9 4-10z" fill={c} />
      <path d="M34 46c16 2 34 10 46 26" stroke="#fff" strokeOpacity="0.3" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M30 40c-6-2-8 4-6 8l6 2" fill="#3E8E3A" />
      <path d="M26 44c-6-6-6-14 0-18" stroke="#3E8E3A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {o}
    </g>
  );
  return (
    <g transform="translate(6 8) scale(0.9)">
      {p('translate(10 22) rotate(-10 60 60)', '#B8261C')}
      {p('translate(-4 2)', '#E0362A')}
      {p('translate(6 -16) rotate(8 60 60)', '#E8802E')}
    </g>
  );
}

function Manioc() {
  const racine = (tr, k) => (
    <g key={k} transform={tr}>
      <path d="M14 62c20-14 60-16 88-6 6 2 6 8 0 10-28 10-66 10-88 2-4-2-4-4 0-6z" fill="#8A5530" />
      <path d="M22 60c20-6 48-8 72-4M28 68c18 2 40 2 60-2" stroke="#6B3E20" strokeWidth="1.6" fill="none" />
      <ellipse cx="104" cy="61" rx="5" ry="6.5" fill="#F4ECD8" />
      <ellipse cx="104" cy="61" rx="2" ry="3" fill="#E8DAB8" />
    </g>
  );
  return (
    <g>
      {racine('translate(-4 18) rotate(-12 60 60)', 'a')}
      {racine('translate(2 34) rotate(4 60 60)', 'b')}
      {racine('translate(-2 2) rotate(-26 60 60)', 'c')}
    </g>
  );
}

function Chikwangue() {
  return (
    <g transform="translate(5 6) scale(0.92)">
      <path d="M12 74c4-14 30-22 48-22s44 8 48 22c-4 16-30 24-48 24S16 90 12 74z" fill="#7C8F3A" />
      <path d="M12 74c10 6 30 10 48 10s38-4 48-10c-4 16-30 24-48 24S16 90 12 74z" fill="#5E7128" />
      <path d="M20 70c12-8 26-11 40-11M26 82c10 4 22 5 34 5" stroke="#A9B65A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M60 52c4 0 8-6 6-12-4 2-6 6-6 12zM12 74l-4-3 1 6zM108 74l4-3-1 6z" fill="#5E7128" />
      {[30, 46, 62, 78, 92].map((x, i) => (
        <path key={x} d={`M${x} ${57 - (i === 2 ? 2 : 0)}c-2 10-2 26 0 38`} stroke="#C9A46A" strokeWidth="3" fill="none" />
      ))}
    </g>
  );
}

function Fufu() {
  return (
    <Plat c="#3E7CB1" creux="#346A98" bord="#F2C14E">
      <path d="M28 92c0-28 14-44 32-44s32 16 32 44c-10 6-54 6-64 0z" fill="#F6EFDC" />
      <path d="M72 52c12 6 20 20 20 40-6 4-16 5-24 5 8-8 10-26 4-45z" fill="#E2D6B6" />
      <ellipse cx="48" cy="64" rx="7" ry="10" fill="#fff" opacity="0.7" />
    </Plat>
  );
}

function Pondu() {
  return (
    <Plat>
      <path d="M22 90c2-14 18-24 38-24s36 10 38 24c-12 7-64 7-76 0z" fill="#3F6B24" />
      {[[36, 80], [50, 74], [64, 77], [78, 80], [44, 86], [70, 86], [58, 83], [86, 87], [30, 87]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#5C8E34" />
      ))}
      <path d="M40 72c6-2 10-2 14 0" stroke="#86B04A" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="66" cy="72" r="2" fill="#D9442E" />
    </Plat>
  );
}

function Riz() {
  return (
    <Plat c="#E0A93C" creux="#C98F26" bord="#FBF8F2">
      <path d="M24 92c2-24 18-38 36-38s34 14 36 38c-12 6-60 6-72 0z" fill="#FBF8F2" />
      <path d="M74 58c12 8 20 18 22 34-6 2-14 3-22 3 6-10 6-24 0-37z" fill="#E6DECD" />
      {[[40, 70], [52, 62], [62, 68], [46, 82], [58, 78], [70, 76], [36, 86], [64, 88], [78, 84], [54, 90]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y}l${i % 2 ? 4 : -4} 2`} stroke="#D9CFB8" strokeWidth="2" strokeLinecap="round" />
      ))}
    </Plat>
  );
}

function Haricots() {
  const grains = [[36, 62], [48, 58], [60, 56], [72, 58], [84, 62], [42, 68], [54, 66], [66, 66], [78, 68], [30, 66], [90, 67]];
  return (
    <g>
      <path d="M14 62h92c0 26-20 44-46 44S14 88 14 62z" fill="#F4F1E8" />
      <path d="M80 62h26c0 26-20 44-46 44 22-8 20-28 20-44z" fill="#DCD4C2" />
      <path d="M16 74h88" stroke="#2E9C86" strokeWidth="4" />
      <ellipse cx="60" cy="62" rx="46" ry="11" fill="#7A2E1C" />
      {grains.map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="6.5" ry="4" fill={i % 3 ? '#A8432A' : '#8C3620'} transform={`rotate(${(i * 37) % 60 - 30} ${x} ${y})`} />
          <ellipse cx={x - 1.5} cy={y - 1} rx="2" ry="1" fill="#fff" opacity="0.35" />
        </g>
      ))}
    </g>
  );
}

/** Un poisson vu de profil, tete a gauche ; `c` le dos, `v` le ventre. */
function Poisson() {
  return (
    <g transform="translate(0 10)">
      <path d="M40 44q16-18 34-4l-6 8z" fill="#4F7A8C" />
      <path d="M10 64C22 42 56 38 82 52L108 36Q100 64 108 92L82 76C56 90 22 86 10 64Z" fill="#8DB3C2" />
      <path d="M10 64C22 42 56 38 82 52L84 60C58 50 30 52 10 64Z" fill="#5E8A9C" />
      <path d="M12 66c18 14 48 16 70 8l-2-6c-22 8-48 6-68-2z" fill="#DCE8EB" />
      <path d="M100 44q-4 20 0 40" stroke="#5E8A9C" strokeWidth="3" fill="none" />
      <path d="M32 52q-6 12 0 24" stroke="#4F7A8C" strokeWidth="2.5" fill="none" />
      {[46, 58, 70].map((x) => (
        <path key={x} d={`M${x} 58q4 4 0 8M${x + 6} 62q4 4 0 8`} stroke="#6E98A9" strokeWidth="1.6" fill="none" />
      ))}
      <circle cx="22" cy="60" r="4.5" fill={BLANC} />
      <circle cx="21" cy="60" r="2.4" fill="#0C2A3A" />
      <path d="M50 76q6 10 16 8l-4-8z" fill="#4F7A8C" />
    </g>
  );
}

function PoissonSale() {
  const p = (tr, c, d, k) => (
    <g key={k} transform={tr}>
      <path d="M12 60C26 44 60 42 84 54L108 42Q102 62 108 82L84 70C60 80 26 76 12 60Z" fill={c} />
      <path d="M12 60C26 44 60 42 84 54L84 58C60 50 30 50 12 60Z" fill={d} />
      {[36, 48, 60, 72].map((x) => (
        <path key={x} d={`M${x} 52q3 8 0 16`} stroke={d} strokeWidth="2" fill="none" />
      ))}
      <circle cx="22" cy="58" r="3" fill="#3A2A1A" />
      {[[40, 62], [56, 58], [66, 66], [30, 66], [76, 60], [50, 68]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="3" height="3" fill="#fff" opacity="0.85" transform={`rotate(45 ${x} ${y})`} />
      ))}
    </g>
  );
  return (
    <g transform="translate(7 4) scale(0.88)">
      {p('translate(4 30) rotate(14 60 60)', '#9C6A36', '#7A4E24', 'a')}
      {p('translate(-2 20) rotate(-12 60 60)', '#D9BE86', '#B08C52', 'b')}
    </g>
  );
}

function Viande() {
  return (
    <g>
      <ellipse cx="60" cy="94" rx="48" ry="12" fill="#A8743E" />
      <ellipse cx="60" cy="91" rx="48" ry="12" fill="#C98F4E" />
      <path d="M18 64c2-20 24-32 48-32 22 0 40 12 38 30-2 22-24 34-50 32-22-2-38-12-36-30z" fill="#F2D2C0" />
      <path d="M24 66c2-16 20-26 42-26 18 0 32 10 32 22-2 18-20 28-42 26-18-2-32-8-32-22z" fill="#C8433A" />
      <path d="M40 58c10-6 22-4 30 2M52 74c10 2 20 0 28-6M34 72c4 4 10 6 14 6" stroke="#E57A70" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="74" cy="62" r="7" fill="#F4ECD8" />
      <circle cx="74" cy="62" r="3" fill="#E2D2B4" />
    </g>
  );
}

function Poulet() {
  return (
    <Plat>
      <path d="M78 66l16-8c4-2 8 2 6 6l-14 12z" fill="#B8642A" />
      <circle cx="99" cy="58" r="4" fill={BLANC} />
      <circle cx="103" cy="60" r="3.4" fill={BLANC} />
      <path d="M22 80c0-20 16-34 38-34s36 12 36 30c0 10-6 14-36 14S22 92 22 80z" fill="#C9772E" />
      <path d="M30 70c6-12 18-18 30-18" stroke="#E7A350" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M58 88c22 0 34-2 38-10 0 10-6 14-36 14-14 0-24-1-30-4z" fill="#9E5520" />
      <path d="M36 72l-14-6c-4-2-7 3-4 6l12 10z" fill="#B8642A" />
      <circle cx="16" cy="64" r="4" fill={BLANC} />
      <circle cx="16" cy="70" r="3.4" fill={BLANC} />
      <path d="M44 86c2-6 8-8 14-6" stroke="#9E5520" strokeWidth="2" fill="none" />
      <circle cx="50" cy="94" r="2.4" fill="#3E8E3A" />
      <circle cx="70" cy="95" r="2.4" fill="#3E8E3A" />
    </Plat>
  );
}

function Oeuf() {
  return (
    <g>
      <ellipse cx="80" cy="76" rx="22" ry="29" fill="#F4F1E8" />
      <path d="M94 60c6 8 8 20 6 28-4 12-12 17-20 17 14-8 18-26 14-45z" fill="#DCD6C8" />
      <ellipse cx="46" cy="78" rx="25" ry="31" fill="#E2B888" transform="rotate(-8 46 78)" />
      <path d="M62 56c8 10 10 26 4 36-6 10-16 14-24 14 20-8 26-30 20-50z" fill="#C99A68" />
      <ellipse cx="38" cy="64" rx="6" ry="10" fill="#fff" opacity="0.35" transform="rotate(-14 38 64)" />
    </g>
  );
}

function Pain() {
  return (
    <g transform="rotate(-22 60 66)">
      <rect x="8" y="58" width="104" height="30" rx="15" fill="#B87430" />
      <rect x="8" y="52" width="104" height="30" rx="15" fill="#D99A4E" />
      <path d="M18 58h84" stroke="#ECBE7A" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
      {[30, 50, 70, 90].map((x) => (
        <path key={x} d={`M${x - 6} 72l12-12`} stroke="#F4D49A" strokeWidth="4.5" strokeLinecap="round" />
      ))}
    </g>
  );
}

/** Une main de bananes : `c` la peau, `d` l'ombre, `long` l'allonge. */
function Main3({ c, d, bout, taches }) {
  const b = (tr, k) => (
    <g key={k} transform={tr}>
      <path d="M14 46c6 34 44 52 84 30 6-4 8-8 6-12-34 20-66 12-82-20-2-4-8-2-8 2z" fill={c} />
      <path d="M22 50c10 22 40 34 76 20 6-2 6 2 4 4-34 20-70 8-80-24z" fill={d} />
      <path d="M14 46c-2-2-4-2-4 0l2 4z" fill={bout} />
      <path d="M104 64l6-6 2 4-6 4z" fill="#5A4022" />
      {taches ? taches.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill="#6B4A22" opacity="0.6" />) : null}
    </g>
  );
  return (
    <g>
      {b('translate(0 30) rotate(-6 60 60)', 'a')}
      {b('translate(2 16)', 'b')}
      {b('translate(4 2) rotate(6 60 60)', 'c')}
      <path d="M98 64l9-15" stroke="#6B5A2E" strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

const Banane = () => <Main3 c="#F2C230" d="#D9A41E" bout="#5A4022" />;
const BananePlantain = () => <Main3 c="#8DB33A" d="#6E9128" bout="#3A2A16" taches={[[50, 66], [70, 70], [36, 58]]} />;

function Mangue() {
  return (
    <g>
      <path d="M26 74c-4-26 18-44 42-42 22 2 36 20 32 42-4 22-24 34-44 32-16-2-28-14-30-32z" fill="#F2B33D" />
      <path d="M60 34c18-2 36 12 40 32-8-10-18-14-28-12-6-6-10-14-12-20z" fill="#E2603A" />
      <path d="M30 86c6 12 18 20 30 20 18 0 32-12 38-28-10 14-26 20-40 18-12-2-22-6-28-10z" fill="#D9932A" />
      <path d="M62 32c-2-6 0-10 4-12" stroke="#5A4022" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M66 22c10-10 26-10 34-4-10 10-24 10-34 4z" fill="#3E8E3A" />
      <path d="M68 22c10-4 20-4 28-3" stroke="#2F6B2C" strokeWidth="1.5" fill="none" />
      <ellipse cx="42" cy="58" rx="6" ry="10" fill="#fff" opacity="0.3" transform="rotate(30 42 58)" />
    </g>
  );
}

function Orange() {
  return (
    <g>
      <circle cx="52" cy="66" r="38" fill="#F29A2E" />
      <path d="M86 52c6 26-10 52-36 52-14 0-26-6-32-16 26 16 64 0 68-36z" fill="#D9791C" />
      <ellipse cx="36" cy="50" rx="8" ry="11" fill="#fff" opacity="0.3" transform="rotate(30 36 50)" />
      {[[40, 70], [56, 52], [62, 78], [46, 88], [70, 62]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" fill="#D9791C" />
      ))}
      <path d="M52 28c2-6 6-8 10-8" stroke="#5A4022" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M58 24c8-12 24-12 30-6-8 10-22 12-30 6z" fill="#3E8E3A" />
      <circle cx="88" cy="88" r="18" fill="#F29A2E" />
      <circle cx="88" cy="88" r="14.5" fill="#FCC96B" />
      {[0, 45, 90, 135].map((a) => (
        <path key={a} d="M88 74v28" stroke="#F7E3B0" strokeWidth="1.6" transform={`rotate(${a} 88 88)`} />
      ))}
      <circle cx="88" cy="88" r="2.4" fill="#F7E3B0" />
    </g>
  );
}

function Avocat() {
  const forme = 'M60 16c-12 0-16 14-20 26-6 16-18 24-18 42 0 14 16 22 38 22s38-8 38-22c0-18-12-26-18-42-4-12-8-26-20-26z';
  return (
    <g transform="translate(6 8) scale(0.9)">
      <path d={forme} fill="#2F5A24" transform="translate(-20 -4) rotate(-12 60 60) scale(0.9)" />
      <path d={forme} fill="#3F6B2A" transform="translate(14 2) rotate(10 60 60)" />
      <path d={forme} fill="#D5E28C" transform="translate(14 2) rotate(10 60 60) translate(60 62) scale(0.86) translate(-60 -62)" />
      <path d={forme} fill="#EEF0B0" transform="translate(14 2) rotate(10 60 60) translate(60 70) scale(0.6) translate(-60 -70)" />
      <circle cx="72" cy="78" r="13" fill="#8C5430" />
      <circle cx="68" cy="74" r="4" fill="#B0764A" />
    </g>
  );
}

function Arachide() {
  const gousse = (x, y, a, k) => (
    <g key={k} transform={`rotate(${a} ${x} ${y})`}>
      <ellipse cx={x - 12} cy={y} rx="14" ry="11" fill="#D8B07A" />
      <ellipse cx={x + 12} cy={y} rx="13" ry="10" fill="#D8B07A" />
      <rect x={x - 6} y={y - 7} width="12" height="14" fill="#D8B07A" />
      <path d={`M${x - 22} ${y - 4}h44M${x - 22} ${y + 4}h44M${x - 14} ${y - 10}v20M${x - 4} ${y - 8}v16M${x + 6} ${y - 8}v16M${x + 16} ${y - 9}v18`} stroke="#B88D56" strokeWidth="1.4" />
      <ellipse cx={x - 14} cy={y - 4} rx="5" ry="3" fill="#fff" opacity="0.25" />
    </g>
  );
  return (
    <g>
      {gousse(44, 56, -20, 'a')}
      {gousse(70, 76, 12, 'b')}
      {gousse(38, 90, 4, 'c')}
      {[[88, 52, 20], [98, 64, -10], [100, 96, 30]].map(([x, y, a]) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx="7" ry="5" fill="#B5643C" transform={`rotate(${a} ${x} ${y})`} />
          <ellipse cx={x - 2} cy={y - 1.5} rx="2.5" ry="1.4" fill="#fff" opacity="0.3" />
        </g>
      ))}
    </g>
  );
}

function Ananas() {
  const cases = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
    const x = 42 + c * 12 + (r % 2 ? 6 : 0);
    const y = 60 + r * 9;
    if (x < 86) cases.push([x, y]);
  }
  return (
    <g>
      {[[-40, 18], [-18, 10], [0, 6], [18, 10], [40, 18], [-30, 26], [30, 26]].map(([a, h], i) => (
        <path key={i} d={`M56 54Q58 ${30 - h} 60 ${14 + h * 0.3}Q62 ${30 - h} 64 54Z`} fill={i % 2 ? '#2F6B2C' : '#4C9A3E'} transform={`rotate(${a} 60 54)`} />
      ))}
      <ellipse cx="60" cy="78" rx="27" ry="28" fill="#E9A23B" />
      <path d="M80 60c8 16 6 36-8 44-6 2-10 2-12 2 18-8 24-28 20-46z" fill="#C98320" />
      {cases.map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x - 4} ${y}l4-3.5 4 3.5-4 3.5z`} fill="#B86F1C" />
      ))}
      <ellipse cx="46" cy="66" rx="4" ry="9" fill="#fff" opacity="0.2" />
    </g>
  );
}

function Mais() {
  const grains = [];
  for (let r = 0; r < 9; r++) for (let c = -1; c <= 1; c++) grains.push([60 + c * 8 + (r % 2 ? 4 : 0) - 2, 26 + r * 8]);
  return (
    <g>
      <ellipse cx="60" cy="58" rx="17" ry="42" fill="#F2C230" />
      {grains.filter(([x, y]) => Math.abs(x - 60) < 16 - Math.abs(y - 58) * 0.12).map(([x, y]) => (
        <rect key={`${x}${y}`} x={x - 3} y={y - 3} width="6.5" height="6.5" rx="2.5" fill="#E0A21E" />
      ))}
      <path d="M58 104c-20-6-34-26-30-56 10 18 18 34 32 48zM62 104c20-6 34-26 30-56-10 18-18 34-32 48z" fill="#7FA83A" />
      <path d="M58 104c-12-8-20-24-18-44 6 16 12 30 22 40zM62 104c12-8 20-24 18-44-6 16-12 30-22 40z" fill="#5C8A2A" />
      <path d="M60 104v4" stroke="#5C8A2A" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="54" cy="36" rx="3" ry="8" fill="#fff" opacity="0.35" />
    </g>
  );
}

function Sel() {
  return (
    <g>
      <path d="M58 106c4-14 14-20 26-20s22 6 26 20z" fill="#F4F1E8" />
      <path d="M84 86c12 0 22 6 26 20h-12c-2-10-8-16-14-20z" fill="#D9D3C4" />
      {[[70, 98], [82, 94], [92, 100], [78, 102], [98, 104]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="3" height="3" fill="#C9C2B2" transform={`rotate(45 ${x} ${y})`} />
      ))}
      <path d="M16 106l4-56h36l4 56z" fill="#EFF4F6" />
      <path d="M46 50h10l4 56H48z" fill="#CFDCE2" />
      <rect x="18" y="64" width="40" height="34" fill="#F7F7F2" />
      <path d="M18 76h40" stroke="#2E6F9E" strokeWidth="5" />
      <path d="M20 50c0-10 8-16 18-16s18 6 18 16z" fill="#A9B4BB" />
      <path d="M44 36c8 4 12 8 12 14h-8c0-6-2-10-4-14z" fill="#86939B" />
      {[[30, 44], [38, 40], [46, 44], [38, 47]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.6" fill="#5A666E" />
      ))}
    </g>
  );
}

function Sucre() {
  const cube = (x, y, k) => (
    <g key={k}>
      <path d={`M${x} ${y}l8-8h24l-8 8z`} fill="#FFFFFF" />
      <path d={`M${x + 24} ${y}l8-8v24l-8 8z`} fill="#BDB5A3" />
      <rect x={x} y={y} width="24" height="24" fill="#E9E3D5" />
      <circle cx={x + 7} cy={y + 8} r="1.2" fill="#CFC7B5" />
      <circle cx={x + 16} cy={y + 16} r="1.2" fill="#CFC7B5" />
    </g>
  );
  return (
    <g>
      <ellipse cx="60" cy="100" rx="50" ry="8" fill="#245A82" />
      <ellipse cx="60" cy="98" rx="50" ry="8" fill="#2E6F9E" />
      <ellipse cx="60" cy="98" rx="38" ry="5" fill="#5B95C4" />
      {cube(20, 72, 'a')}
      {cube(46, 72, 'b')}
      {cube(72, 72, 'c')}
      {cube(33, 48, 'd')}
      {cube(59, 48, 'e')}
      {cube(46, 24, 'f')}
    </g>
  );
}

function Bouteille({ corps, ombre, bouchon, etiquette, liquide, haut = 34 }) {
  return (
    <g>
      <rect x="50" y="14" width="20" height="10" rx="2" fill={bouchon} />
      <path d={`M52 24h16v${haut - 24}c14 6 18 16 18 26v44q0 8-8 8H42q-8 0-8-8V${haut + 26}c0-10 4-20 18-26z`} fill={corps} />
      {liquide ? <path d={`M35 58h50v40q0 7-7 7H42q-7 0-7-7z`} fill={liquide} /> : null}
      <path d={`M70 ${haut + 2}c10 6 15 14 15 24v44q0 7-7 7h-6c6-4 6-10 6-16V60c0-12-4-20-8-26z`} fill={ombre} opacity="0.6" />
      <rect x="35" y="64" width="50" height="22" fill={etiquette} />
      <path d="M42 46c4-4 8-6 12-6" stroke="#fff" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M40 70v34" stroke="#fff" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Huile() {
  return (
    <g>
      <Bouteille corps="#F2C14E" ombre="#C98F26" bouchon="#C8553D" etiquette="#2E9C86" liquide="#E89A1E" />
      <path d="M60 68c-6 4-8 10-6 16M60 68c6 4 8 10 6 16M60 68v16" stroke="#F2C14E" strokeWidth="2" fill="none" />
    </g>
  );
}

function Eau() {
  return (
    <g>
      <Bouteille corps="#CFEAF5" ombre="#8CC4DC" bouchon="#1E5AA8" etiquette="#1E5AA8" liquide="#A9D8EE" />
      <path d="M60 68c-6 8-6 14 0 14s6-6 0-14z" fill="#CFEAF5" />
      {[94, 100].map((y) => (
        <path key={y} d={`M36 ${y}h48`} stroke="#8CC4DC" strokeWidth="1.5" />
      ))}
    </g>
  );
}

function The() {
  return (
    <g>
      <ellipse cx="58" cy="100" rx="46" ry="8" fill="#C9C2B2" />
      <ellipse cx="58" cy="98" rx="46" ry="8" fill="#F4F1E8" />
      <path d="M86 62c14-2 20 6 18 14-2 10-12 14-22 12" stroke="#E0A93C" strokeWidth="6" fill="none" />
      <path d="M26 56h64c0 24-12 40-32 40S26 80 26 56z" fill="#E0A93C" />
      <path d="M74 56h16c0 24-12 40-32 40 14-8 16-24 16-40z" fill="#C98F26" />
      <path d="M30 70h56" stroke="#FBF8F2" strokeWidth="3" />
      <ellipse cx="58" cy="56" rx="32" ry="7" fill="#F4D49A" />
      <ellipse cx="58" cy="57" rx="27" ry="5" fill="#9A4E1C" />
      <path d="M68 56L80 74" stroke="#F4F1E8" strokeWidth="1.4" />
      <rect x="76" y="72" width="9" height="10" rx="1" fill="#C8553D" />
      {[46, 60].map((x) => (
        <path key={x} d={`M${x} 46c-6-6 6-10 0-16s4-10 0-14`} stroke="#B9C4CB" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      ))}
    </g>
  );
}

function Lait() {
  return (
    <g>
      <path d="M34 40h36l12 -12H46z" fill="#DCE6EE" />
      <path d="M70 40l12-12v68l-12 10z" fill="#BCCBD7" />
      <path d="M34 40l18-20h12L70 40z" fill="#F4F7FA" />
      <path d="M46 20l12 0 6 -6H52z" fill="#DCE6EE" />
      <rect x="34" y="40" width="36" height="66" fill="#FBFCFD" />
      <path d="M34 72c10-6 26 6 36-2v36H34z" fill="#3E7CB1" />
      <path d="M70 70c4-1 8-4 12-6v32l-12 10z" fill="#2F6290" />
      <path d="M52 50c-6 8-6 14 0 14s6-6 0-14z" fill="#3E7CB1" />
      <path d="M40 46v20" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

function Jus() {
  return (
    <g>
      <path d="M62 30l14-18" stroke="#C8553D" strokeWidth="5" strokeLinecap="round" />
      <path d="M62 30l14-18" stroke="#fff" strokeWidth="5" strokeDasharray="4 4" strokeLinecap="round" />
      <path d="M36 30h48l-6 70q-1 6-7 6H49q-6 0-7-6z" fill="#E7F2F6" />
      <path d="M38 44h44l-5 56q-1 4-5 4H48q-4 0-5-4z" fill="#F29A2E" />
      <path d="M70 44h12l-5 56q-1 4-5 4h-4c4-2 4-6 4-10z" fill="#D9791C" />
      <ellipse cx="60" cy="44" rx="22" ry="3.5" fill="#FCC96B" />
      <path d="M44 50l3 46" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.45" />
      <path d="M72 34a16 16 0 0 1 28 6z" fill="#F29A2E" transform="rotate(10 86 34)" />
      <path d="M75 34a12 12 0 0 1 22 5z" fill="#FCC96B" transform="rotate(10 86 34)" />
    </g>
  );
}

export const NOURRITURE = {
  tomate: { dessin: Tomate, taille: 14, sol: 20 },
  oignon: { dessin: Oignon, taille: 14, sol: 18 },
  piment: { dessin: Piment, taille: 16, sol: 18 },
  manioc: { dessin: Manioc, taille: 40, sol: 44 },
  chikwangue: { dessin: Chikwangue, taille: 30, sol: 32 },
  fufu: { dessin: Fufu, taille: 30, sol: 34 },
  pondu: { dessin: Pondu, taille: 30, sol: 34 },
  riz: { dessin: Riz, taille: 30, sol: 34 },
  haricots: { dessin: Haricots, taille: 26, sol: 30 },
  poisson: { dessin: Poisson, taille: 36, sol: 36 },
  'poisson-sale': { dessin: PoissonSale, taille: 36, sol: 36 },
  viande: { dessin: Viande, taille: 26, sol: 30 },
  poulet: { dessin: Poulet, taille: 32, sol: 36 },
  oeuf: { dessin: Oeuf, taille: 10, sol: 14 },
  pain: { dessin: Pain, taille: 30, sol: 30 },
  banane: { dessin: Banane, taille: 24, sol: 26 },
  'banane-plantain': { dessin: BananePlantain, taille: 40, sol: 40 },
  mangue: { dessin: Mangue, taille: 16, sol: 20 },
  orange: { dessin: Orange, taille: 16, sol: 20 },
  avocat: { dessin: Avocat, taille: 16, sol: 20 },
  arachide: { dessin: Arachide, taille: 14, sol: 18 },
  ananas: { dessin: Ananas, taille: 30, sol: 32 },
  mais: { dessin: Mais, taille: 26, sol: 28 },
  sel: { dessin: Sel, taille: 16, sol: 20 },
  sucre: { dessin: Sucre, taille: 16, sol: 20 },
  huile: { dessin: Huile, taille: 26, sol: 30 },
  eau: { dessin: Eau, taille: 24, sol: 28 },
  the: { dessin: The, taille: 18, sol: 22 },
  lait: { dessin: Lait, taille: 22, sol: 26 },
  jus: { dessin: Jus, taille: 18, sol: 22 },
};
