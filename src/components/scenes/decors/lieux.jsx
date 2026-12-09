// Toloba. Les decors des LIEUX : le centre de sante, l'eglise, le bureau,
// la salle de classe et la cour de l'ecole.

/* eslint-disable react/no-unknown-property */

import { Exterieur, Toit, Banc, Manguier, Palmier, Fenetre, Piece, Ampoule, Figurant } from './elements';

const ecrire = (x, y, t, taille, c = '#FFFDF8', poids = 800) => (
  <text x={x} y={y} textAnchor="middle" fontSize={taille} fontWeight={poids} fill={c} letterSpacing="1" style={{ fontFamily: 'system-ui, sans-serif' }}>
    {t}
  </text>
);

/** Le drapeau de la RD Congo : bleu ciel, etoile jaune, echarpe rouge bordee de jaune. */
export function Drapeau({ x, y, w = 72 }) {
  const h = w * 0.75;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#3BA4E0" />
      <path d={`M${x} ${y + h * 0.82}L${x + w * 0.86} ${y}H${x + w}V${y + h * 0.18}L${x + w * 0.14} ${y + h}H${x}Z`} fill="#F7D116" />
      <path d={`M${x} ${y + h * 0.92}L${x + w * 0.93} ${y}H${x + w}V${y + h * 0.08}L${x + w * 0.07} ${y + h}H${x}Z`} fill="#CE1021" />
      <path transform={`translate(${x + w * 0.2} ${y + h * 0.27}) scale(${w / 72})`} d="M0 -9l2.6 6.3 6.6.5-5 4.3 1.6 6.5L0 5.1l-5.8 3.5 1.6-6.5-5-4.3 6.6-.5z" fill="#F7D116" />
    </g>
  );
}

/** Le centre de sante : batiment blanc a croix, banc d'attente, infirmiere. */
function CentreSante({ ctx }) {
  return (
    <Exterieur ctx={ctx}>
      <Manguier x={730} y={292} s={0.8} />
      <rect x="60" y="140" width="520" height="160" fill="#F7F5EF" />
      <rect x="60" y="250" width="520" height="50" fill="#5B9BC9" />
      <Toit ids={ctx.ids} x={60} y={100} w={520} h={42} />
      <rect x="180" y="152" width="280" height="34" rx="4" fill="#1E5AA8" />
      {ecrire(320, 175, 'CENTRE DE SANTÉ', 17)}
      <g>
        <circle cx="120" cy="210" r="28" fill="#fff" stroke="#C8102E" strokeWidth="3" />
        <path d="M112 190h16v12h12v16h-12v12h-16v-12h-12v-16h12z" fill="#C8102E" />
      </g>
      <rect x="290" y="204" width="60" height="96" fill="#2E6F9E" />
      <rect x="296" y="210" width="48" height="40" fill="#BFE3F2" />
      {[400, 490].map((x) => (
        <g key={x}>
          <rect x={x} y="204" width="56" height="40" fill="#BFE3F2" />
          <path d={`M${x + 28} 204v40M${x} 224h56`} stroke="#F7F5EF" strokeWidth="3" />
        </g>
      ))}
      <Banc x={14} y={296} w={120} />
      <Figurant x={690} y={300} s={0.56} peau="#653B23" haut="#FBFBF7" bas="#FBFBF7" f />
      <Figurant x={58} y={290} s={0.56} peau="#4F2D1D" haut="#2E9C86" coiffe="#2E9C86" assis />
      <circle cx="320" cy="198" r="4" fill="#F4EFD8" />
    </Exterieur>
  );
}

/** L'eglise : facade, clocher, croix, marches ; des gens endimanches. */
function Eglise({ ctx }) {
  return (
    <Exterieur ctx={ctx}>
      <Palmier x={600} y={290} s={0.9} />
      <g>
        <rect x="170" y="130" width="330" height="170" fill="#F2E6CC" />
        <path d="M150 136L335 50L520 136Z" fill="#C85A37" />
        <path d="M170 136L335 66L500 136Z" fill="#F2E6CC" />
        <rect x="300" y="12" width="70" height="120" fill="#EADBBC" />
        <path d="M292 16L335 -14L378 16Z" fill="#C85A37" />
        <path d="M335 -10V-30M326 -22h18" stroke="#E0A93C" strokeWidth="4" />
        <circle cx="335" cy="98" r="16" fill="#3E7CB1" />
        <path d="M335 82v32M319 98h32" stroke="#F2C14E" strokeWidth="3" />
        <path d="M300 300V230a35 35 0 0 1 70 0V300Z" fill="#7A4A26" />
        <path d="M335 196V300" stroke="#5E3A1E" strokeWidth="3" />
        {[205, 435].map((x) => (
          <g key={x}>
            <path d={`M${x} 260V200a16 16 0 0 1 32 0V260Z`} fill="#3E7CB1" />
            <path d={`M${x} 226h32M${x + 16} 186v74`} stroke="#F2C14E" strokeWidth="2.5" />
            <path d={`M${x + 4} 244h24`} stroke="#C8553D" strokeWidth="6" />
          </g>
        ))}
        <path d="M250 300h170v8H250zM236 308h198v8H236z" fill="#CFC4B0" />
      </g>
      <Figurant x={690} y={300} s={0.56} peau="#3A2117" haut="#22303C" bas="#22303C" />
      <Figurant x={765} y={302} s={0.56} peau="#653B23" haut="#7A3E9D" bas="#7A3E9D" f coiffe="#F2C14E" />
      <Figurant x={60} y={300} s={0.42} peau="#7F4B2B" haut="#F4F1E8" bas="#F4F1E8" f />
    </Exterieur>
  );
}

/** Le bureau : la table de travail, l'ordinateur, les dossiers, l'horloge. */
function Bureau({ ctx }) {
  return (
    <g>
      <Piece mur="#DCE6EA" bas="#B8C9D1" sol={['#C9C2B4', '#B8B0A0']} plinthe="#7F8A92" />
      <Fenetre ctx={ctx} x={330} y={74} w={170} h={120} rideaux="#2E6F9E" />
      {/* Les etageres et les classeurs. */}
      <g>
        <rect x="30" y="90" width="170" height="210" fill="#9C6234" />
        <rect x="38" y="98" width="154" height="62" fill="#6E4224" />
        <rect x="38" y="168" width="154" height="62" fill="#6E4224" />
        <rect x="38" y="238" width="154" height="54" fill="#6E4224" />
        {[['#C85A37', 44], ['#2E6F9E', 62], ['#E0A93C', 80], ['#2E9C86', 98], ['#7A3E9D', 116], ['#C85A37', 134]].map(([c, x]) => (
          <rect key={x} x={x} y="104" width="15" height="56" fill={c} />
        ))}
        {[['#2E9C86', 44], ['#E0A93C', 62], ['#F4F1E8', 82], ['#2E6F9E', 100]].map(([c, x]) => (
          <rect key={x} x={x} y="178" width="15" height="52" fill={c} />
        ))}
        <path d="M120 230l40 -50h10l-40 50z" fill="#F4F1E8" />
        <rect x="46" y="256" width="60" height="36" fill="#F2D7A6" />
      </g>
      <circle cx="600" cy="100" r="22" fill="#F4F1E8" stroke="#22303C" strokeWidth="4" />
      <path d="M600 100V86M600 100l10 4" stroke="#0C2A3A" strokeWidth="2.5" strokeLinecap="round" />
      {/* La table de travail, l'ordinateur, les papiers. */}
      <g>
        <rect x="560" y="248" width="230" height="12" fill="#9C6234" />
        <rect x="570" y="260" width="70" height="74" fill="#8A5530" />
        <path d="M776 260v74" stroke="#6E4224" strokeWidth="8" />
        <rect x="660" y="178" width="96" height="64" rx="4" fill="#22303C" />
        <rect x="666" y="184" width="84" height="52" fill="#5BB6A4" />
        <path d="M672 196h40M672 206h60M672 216h30" stroke="#F4F1E8" strokeWidth="3" />
        <path d="M700 242h16v6h-16z" fill="#22303C" />
        <rect x="586" y="236" width="56" height="12" fill="#F4F1E8" />
        <rect x="590" y="228" width="50" height="8" fill="#F2D7A6" />
        <rect x="666" y="244" width="70" height="4" fill="#3B4F6B" />
      </g>
      <Ampoule x={420} y={34} />
    </g>
  );
}

/** Un pupitre vu de dos et ses deux eleves (au fond de la classe). */
function Pupitre({ x, y, peaux }) {
  return (
    <g>
      {peaux.map((peau, i) => (
        <Figurant key={i} x={x - 30 + i * 60} y={y + 60} s={0.5} peau={peau} haut="#F7F5EF" assis />
      ))}
      <rect x={x - 70} y={y - 26} width="140" height="10" fill="#9C6234" />
      <rect x={x - 66} y={y - 16} width="132" height="34" fill="#7A4A26" />
    </g>
  );
}

/** La salle de classe : tableau noir, bancs, eleves assis. */
function SalleClasse({ ctx }) {
  return (
    <g>
      <Piece mur="#F1E6CC" bas="#6E9BB0" sol={['#C9B99A', '#B8A684']} yMur={250} ySol={330} />
      <rect x="210" y="70" width="380" height="160" fill="#7A4A26" />
      <rect x="220" y="80" width="360" height="140" fill="#2F5A3E" />
      <g fill="#F4F1E8" opacity="0.9" fontSize="26" style={{ fontFamily: '"Comic Sans MS", "Segoe Print", cursive' }}>
        <text x="246" y="122">a  e  i  o  u</text>
        <text x="246" y="166">ba  be  bi  bo  bu</text>
        <text x="246" y="206" fontSize="22">ma  me  mi  mo  mu</text>
      </g>
      <rect x="230" y="220" width="340" height="7" fill="#9C6234" />
      <rect x="250" y="215" width="14" height="5" fill="#FFFDF8" />
      <Drapeau x={640} y={84} w={60} />
      <Fenetre ctx={ctx} x={50} y={84} w={110} h={110} rideaux={null} />
      <Pupitre x={100} y={300} peaux={['#3A2117', '#653B23']} />
      <Pupitre x={700} y={300} peaux={['#7F4B2B', '#4F2D1D']} />
      <Ampoule x={400} y={30} />
    </g>
  );
}

/** La cour de l'ecole : le batiment a veranda, le mat et le drapeau. */
function CourEcole({ ctx }) {
  return (
    <Exterieur ctx={ctx}>
      <Manguier x={60} y={292} s={0.8} />
      <g>
        <rect x="130" y="150" width="520" height="146" fill="#F7F5EF" />
        <rect x="130" y="242" width="520" height="54" fill="#3E7CB1" />
        <Toit ids={ctx.ids} x={130} y={108} w={520} h={44} />
        <rect x="270" y="160" width="240" height="30" rx="4" fill="#1E5AA8" />
        {ecrire(390, 181, 'ÉCOLE PRIMAIRE', 16)}
        {[160, 260, 360, 460, 560].map((x, i) => (
          <g key={x}>
            {i % 2 ? (
              <rect x={x + 10} y="206" width="44" height="90" fill="#7A4A26" />
            ) : (
              <g>
                <rect x={x + 4} y="206" width="56" height="40" fill="#2B3A44" />
                <path d={`M${x + 18} 206v40M${x + 32} 206v40M${x + 46} 206v40`} stroke="#6E7A82" strokeWidth="2.5" />
              </g>
            )}
          </g>
        ))}
      </g>
      <path d="M720 300V70" stroke="#9AA4AB" strokeWidth="5" />
      <Drapeau x={722} y={74} w={66} />
      <path d="M700 300h40v8h-40z" fill="#B9AD98" />
    </Exterieur>
  );
}

export const DECORS_LIEUX = {
  'centre-de-sante': { Fond: CentreSante, lampes: [[320, 198]], fenetres: [[400, 204, 56, 40], [490, 204, 56, 40]] },
  eglise: { Fond: Eglise, lampes: [[335, 186]], fenetres: [[205, 186, 32, 74], [435, 186, 32, 74]] },
  bureau: { Fond: Bureau, interieur: true, lampes: [[420, 34]] },
  'salle-de-classe': { Fond: SalleClasse, interieur: true, lampes: [[400, 30]] },
  'cour-ecole': { Fond: CourEcole, lampes: [[390, 200]], fenetres: [] },
};
