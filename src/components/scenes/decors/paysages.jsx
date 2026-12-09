// Toloba. Les PAYSAGES : ce qu'on voit au loin, derriere le decor. Ils
// disent la ville de la lecon : le fleuve de Kinshasa, les collines et le
// lac de Bukavu, le volcan au-dessus de Goma, la terre rouge du Kasai, la
// savane, les immeubles du centre-ville.
//
// Dessines dans un cadre de 800 de large, l'horizon en y 255. Les decors
// d'interieur les montrent par la fenetre (meme dessin, reduit).

/* eslint-disable react/no-unknown-property */

export const PAYSAGES = ['fleuve', 'collines-lac', 'volcan', 'terre-rouge', 'savane', 'immeubles', 'aucun'];

/** Assombrit un peu le lointain la nuit, le dore le soir. */
const teinte = (m, jour, soir, nuit) => (m.nuit ? nuit : m.soir ? soir : jour);

/** Une rangee d'arbres lointains (petites bosses). */
function Rideau({ y, c, de = 0, a = 800, pas = 26, h = 10 }) {
  let d = `M${de} ${y + 6}`;
  for (let x = de; x < a; x += pas) d += `q${pas / 4} ${-h - ((x * 7) % 5)} ${pas / 2} 0q${pas / 4} ${-h * 0.7} ${pas / 2} 0`;
  return <path d={`${d}V${y + 44}H${de}Z`} fill={c} />;
}

/** Un acacia de savane, en silhouette lointaine. */
const Acacia = ({ x, y, s = 1, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M-1.5 0l1 -18h2l1 18z" />
    <path d="M-20 -18q20 -12 40 0q-6 3 -20 3t-20 -3z" />
  </g>
);

export function Paysage({ cle, m, y = 255 }) {
  switch (cle) {
    case 'fleuve': {
      const eau = teinte(m, '#7FC2DE', '#E9A27A', '#2C4A72');
      return (
        <g>
          <Rideau y={y - 26} c={teinte(m, '#5E9A73', '#9A7A6A', '#1C2F48')} pas={30} h={9} />
          <path d={`M0 ${y - 14}H800V${y + 44}H0Z`} fill={eau} />
          <path d={`M40 ${y - 6}h70M180 ${y}h120M400 ${y - 8}h90M560 ${y + 2}h140`} stroke="#fff" strokeOpacity={m.nuit ? 0.2 : 0.45} strokeWidth="2" strokeLinecap="round" />
          {/* Une pirogue au loin. */}
          <path d={`M470 ${y - 3}q22 6 44 0l-3 4h-38z`} fill={teinte(m, '#5A3A22', '#5A3A22', '#101C30')} />
          <path d={`M490 ${y - 3}l2 -10`} stroke={teinte(m, '#3B2A20', '#3B2A20', '#101C30')} strokeWidth="1.6" />
        </g>
      );
    }
    case 'collines-lac':
      return (
        <g>
          <path d={`M0 ${y - 60}C90 ${y - 110} 170 ${y - 96} 250 ${y - 70}S420 ${y - 120} 520 ${y - 84}S700 ${y - 108} 800 ${y - 70}V${y + 44}H0Z`} fill={teinte(m, '#7FAF7A', '#A08279', '#2A4060')} />
          <path d={`M0 ${y - 30}C120 ${y - 70} 230 ${y - 40} 330 ${y - 50}S560 ${y - 26} 640 ${y - 52}S760 ${y - 40} 800 ${y - 34}V${y + 44}H0Z`} fill={teinte(m, '#5D9864', '#8C6C66', '#22385A')} />
          <path d={`M60 ${y - 40}q40 -10 80 -2M380 ${y - 44}q50 -12 100 -4M600 ${y - 46}q40 -8 80 0`} stroke={teinte(m, '#4C8455', '#7A5C58', '#14243B')} strokeWidth="2" fill="none" />
          <path d={`M0 ${y - 16}H800V${y + 44}H0Z`} fill={teinte(m, '#6FB3D6', '#E1A07E', '#2A476E')} />
          <path d={`M90 ${y - 8}h80M320 ${y - 2}h110M600 ${y - 9}h70`} stroke="#fff" strokeOpacity={m.nuit ? 0.2 : 0.5} strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'volcan':
      return (
        <g>
          {/* Le Nyiragongo : un cone tronque, son panache, sa lueur la nuit
              (decale vers la gauche pour ne pas croiser le soleil ni la lune). */}
          <g transform="translate(-130 0)">
          <path d={`M330 ${y}L520 ${y - 128}Q540 ${y - 138} 560 ${y - 136}H600Q616 ${y - 138} 630 ${y - 126}L930 ${y - 40}V${y + 44}H330Z`} fill={teinte(m, '#6E6A78', '#7E5D62', '#2A3A5A')} />
          <path d={`M520 ${y - 128}Q540 ${y - 138} 560 ${y - 136}H600Q616 ${y - 138} 630 ${y - 126}L600 ${y - 116}L580 ${y - 122}L560 ${y - 114}L540 ${y - 122}Z`} fill={teinte(m, '#57525F', '#5E454A', '#141F35')} />
          {m.nuit ? <ellipse cx="578" cy={y - 136} rx="34" ry="10" fill="#FF6A2A" opacity="0.75" /> : null}
          {m.nuit ? <ellipse cx="578" cy={y - 150} rx="60" ry="26" fill="#FF7A3A" opacity="0.18" /> : null}
          <path d={`M560 ${y - 142}q-14 -20 6 -34q-10 -22 18 -30q16 -14 34 -2q22 -2 18 18q14 16 -8 24q-20 4 -32 -4q-14 14 -36 28z`} fill={m.nuit ? '#4A4F6A' : '#E9E6E2'} opacity={m.nuit ? 0.7 : 0.85} />
          </g>
          <path d={`M0 ${y - 30}C120 ${y - 60} 220 ${y - 40} 330 ${y - 36}L380 ${y + 44}H0Z`} fill={teinte(m, '#6E9A6A', '#8A6E60', '#22385A')} />
          <Rideau y={y - 18} c={teinte(m, '#4F7D57', '#6F5A50', '#13233A')} pas={34} h={8} />
        </g>
      );
    case 'terre-rouge':
      return (
        <g>
          <path d={`M0 ${y - 22}C160 ${y - 40} 300 ${y - 24} 420 ${y - 30}S680 ${y - 44} 800 ${y - 26}V${y + 44}H0Z`} fill={teinte(m, '#C9784A', '#B96A4C', '#3A2A3A')} />
          <path d={`M0 ${y - 8}C200 ${y - 18} 500 ${y - 2} 800 ${y - 12}V${y + 44}H0Z`} fill={teinte(m, '#B5613A', '#A8583E', '#33243A')} />
          <Acacia x={140} y={y - 26} s={0.9} c={teinte(m, '#5C6B3A', '#5C4A3A', '#141C2E')} />
          <Acacia x={610} y={y - 34} s={0.7} c={teinte(m, '#5C6B3A', '#5C4A3A', '#141C2E')} />
          <path d={`M330 ${y - 24}q10 -26 20 0z`} fill={teinte(m, '#A8552F', '#9A4E36', '#2A1E30')} />
        </g>
      );
    case 'savane':
      return (
        <g>
          <path d={`M0 ${y - 40}C120 ${y - 66} 260 ${y - 50} 380 ${y - 58}S640 ${y - 72} 800 ${y - 48}V${y + 44}H0Z`} fill={teinte(m, '#9DB5C4', '#B58C84', '#1E2E4C')} opacity="0.8" />
          <path d={`M0 ${y - 16}C200 ${y - 26} 500 ${y - 10} 800 ${y - 20}V${y + 44}H0Z`} fill={teinte(m, '#D8C06A', '#D69A5E', '#2C3A44')} />
          <Acacia x={210} y={y - 18} s={1.1} c={teinte(m, '#6B7A3A', '#6B5A3A', '#141C2E')} />
          <Acacia x={520} y={y - 20} s={0.8} c={teinte(m, '#6B7A3A', '#6B5A3A', '#141C2E')} />
          <path d={`M680 ${y - 18}v-30M680 ${y - 48}q-14 -2 -20 6M680 ${y - 48}q14 -2 20 6M680 ${y - 48}q-6 -10 -16 -10M680 ${y - 48}q6 -10 16 -10`} stroke={teinte(m, '#6B7A3A', '#6B5A3A', '#141C2E')} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'immeubles': {
      const c1 = teinte(m, '#A9B9C9', '#B08A8E', '#1E2C48');
      const c2 = teinte(m, '#8A9DB2', '#9A7A80', '#18243D');
      const tours = [[30, 60, 70], [100, 44, 110], [150, 70, 80], [230, 40, 130], [280, 66, 92], [360, 50, 72], [640, 60, 104], [710, 48, 76], [760, 50, 120]];
      return (
        <g>
          {tours.map(([x, w, h], i) => (
            <g key={i}>
              <rect x={x} y={y - h} width={w} height={h} fill={i % 2 ? c2 : c1} />
              <path d={`M${x + 6} ${y - h + 10}V${y - 6}M${x + w / 2} ${y - h + 10}V${y - 6}M${x + w - 6} ${y - h + 10}V${y - 6}`} stroke={m.nuit ? '#FFD58A' : '#fff'} strokeOpacity={m.nuit ? 0.55 : 0.35} strokeWidth="2.5" strokeDasharray="5 6" />
            </g>
          ))}
          {/* La tour de l'Echangeur de Limete, reconnaissable de loin. */}
          <g fill={teinte(m, '#7F92A8', '#8E6E76', '#16213A')}>
            <path d={`M520 ${y}l6 -150h8l6 150z`} />
            <path d={`M512 ${y - 150}h36l-6 -14h-24z`} />
            <rect x="528" y={y - 196} width="4" height="46" />
            <circle cx="530" cy={y - 198} r="3" fill={m.nuit ? '#FF5A4A' : undefined} />
          </g>
          <rect x="420" y={y - 54} width="80" height="54" fill={c1} />
          <rect x="560" y={y - 70} width="70" height="70" fill={c2} />
        </g>
      );
    }
    default:
      return <Rideau y={y - 16} c={teinte(m, '#8DB38A', '#9A7A6A', '#1A2C46')} pas={36} h={8} />;
  }
}
