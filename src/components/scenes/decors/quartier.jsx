// Toloba. Les decors du QUARTIER : la rue en terre et ses boutiques, le
// marche, l'arret du taxi-bus, le malewa (petit restaurant de rue).

/* eslint-disable react/no-unknown-property */

import { Exterieur, Toit, Parasol, Poteau, Banc, Palmier, Figurant } from './elements';
import { Objet } from '../imagier';

/** Une boutique : facade peinte, enseigne, rideau de fer ou porte ouverte. */
function Boutique({ ids, x, w, y, yb, c, enseigne, texte, ouverte = true }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={yb - y} fill={c} />
      <rect x={x} y={yb - 10} width={w} height="10" fill="#8C8478" />
      <Toit ids={ids} x={x} y={y - 30} w={w} h={32} deborde={8} />
      <rect x={x + 10} y={y + 10} width={w - 20} height="26" rx="3" fill={enseigne} />
      {texte ? (
        <text x={x + w / 2} y={y + 29} textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFDF8" letterSpacing="1" style={{ fontFamily: 'system-ui, sans-serif' }}>
          {texte}
        </text>
      ) : null}
      {ouverte ? (
        <g>
          <rect x={x + w / 2 - 30} y={yb - 74} width="60" height="64" fill="#3B2A20" />
          <path d={`M${x + w / 2 - 26} ${yb - 60}h52M${x + w / 2 - 26} ${yb - 40}h52`} stroke="#A46A3C" strokeWidth="4" />
          <g fill="#E0A93C">
            <rect x={x + w / 2 - 24} y={yb - 70} width="10" height="9" />
            <rect x={x + w / 2 - 10} y={yb - 70} width="10" height="9" fill="#C85A37" />
            <rect x={x + w / 2 + 6} y={yb - 70} width="12" height="9" fill="#2E9C86" />
            <rect x={x + w / 2 - 22} y={yb - 52} width="14" height="11" fill="#F4F1E8" />
            <rect x={x + w / 2 + 2} y={yb - 52} width="16" height="11" />
          </g>
        </g>
      ) : (
        <g>
          <rect x={x + 14} y={yb - 74} width={w - 28} height="64" fill="#9AA4AB" />
          <path d={`M${x + 14} ${yb - 64}h${w - 28}M${x + 14} ${yb - 52}h${w - 28}M${x + 14} ${yb - 40}h${w - 28}M${x + 14} ${yb - 28}h${w - 28}`} stroke="#7F8A92" strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

/** Le kiosque de credit telephonique : une cabane jaune sous son parasol. */
function Kiosque({ x, y }) {
  return (
    <g>
      <rect x={x - 34} y={y - 70} width="68" height="70" fill="#F2C14E" />
      <rect x={x - 34} y={y - 70} width="68" height="18" fill="#C8102E" />
      <text x={x} y={y - 56} textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFDF8" style={{ fontFamily: 'system-ui, sans-serif' }}>
        CRÉDIT
      </text>
      <rect x={x - 24} y={y - 44} width="48" height="24" fill="#2B3A44" />
      <rect x={x - 38} y={y - 22} width="76" height="6" fill="#B98F45" />
      <Parasol x={x} y={y - 96} r={70} c1="#C8102E" c2="#F2C14E" pied={26} />
    </g>
  );
}

/** La rue du quartier : terre rouge ou ocre, boutiques, kiosque, poteaux. */
function Rue({ ctx }) {
  const { ids } = ctx;
  return (
    <Exterieur ctx={ctx} sol={272}>
      <Boutique ids={ids} x={-10} w={190} y={160} yb={300} c="#F2D7A6" enseigne="#2E6F9E" texte="ALIMENTATION" />
      <Boutique ids={ids} x={190} w={150} y={172} yb={300} c="#BFE0D6" enseigne="#C85A37" texte="COIFFURE" ouverte={false} />
      <Boutique ids={ids} x={590} w={220} y={164} yb={300} c="#E9C2B0" enseigne="#2E9C86" texte="PHARMACIE" />
      <Poteau x={370} y={300} h={210} />
      <Kiosque x={470} y={302} />
      {/* La chaussee en terre et son caniveau. */}
      <path d="M0 312H800V330H0Z" fill="#000" opacity="0.06" />
      <Figurant x={752} y={306} s={0.56} peau="#4F2D1D" haut="#8EC5E8" />
    </Exterieur>
  );
}

/** Un etal de marche : table de bois, marchandises en tas, parasol. */
function Etal({ x, y, c1, c2, tas }) {
  return (
    <g>
      <Parasol x={x} y={y - 120} r={86} c1={c1} c2={c2} pied={120} />
      <rect x={x - 62} y={y - 34} width="124" height="10" fill="#9C6234" />
      <path d={`M${x - 54} ${y - 24}V${y}M${x + 54} ${y - 24}V${y}`} stroke="#6E4224" strokeWidth="6" />
      {[-36, 0, 36].map((dx, i) => (
        <g key={dx} fill={tas[i % tas.length]}>
          <circle cx={x + dx - 7} cy={y - 40} r="7" />
          <circle cx={x + dx + 7} cy={y - 40} r="7" />
          <circle cx={x + dx} cy={y - 50} r="7" />
        </g>
      ))}
    </g>
  );
}

/** Le marche : etals sous les parasols, bassines de marchandises. */
function Marche({ ctx }) {
  return (
    <Exterieur ctx={ctx} sol={262}>
      <rect x="0" y="150" width="800" height="118" fill="#B9AD98" opacity="0.5" />
      <path d="M0 150h800v16H0z" fill="#2E6F9E" opacity="0.8" />
      <Etal x={90} y={312} c1="#E0A93C" c2="#C85A37" tas={['#D8432E', '#F2A03D']} />
      <Etal x={300} y={302} c1="#2E9C86" c2="#F4F1E8" tas={['#3E8A47', '#F2C14E']} />
      <Etal x={520} y={306} c1="#7A3E9D" c2="#F2C14E" tas={['#E8A33C', '#D8432E']} />
      <Etal x={720} y={314} c1="#C8102E" c2="#F2C14E" tas={['#F2A03D', '#6B3F20']} />
      <Figurant x={772} y={300} s={0.56} peau="#653B23" haut="#E0A93C" bas="#C85A37" f coiffe="#C85A37" />
      <Objet cle="bassine" x={190} y={336} taille={70} ancre="base" />
    </Exterieur>
  );
}

/** L'arret du taxi-bus : la route goudronnee, le minibus jaune et bleu. */
function ArretBus({ ctx }) {
  return (
    <Exterieur ctx={ctx} sol={262}>
      <Palmier x={60} y={282} s={0.8} />
      <Boutique ids={ctx.ids} x={560} w={180} y={168} yb={270} c="#F2D7A6" enseigne="#C85A37" texte="DÉPÔT" ouverte />
      {/* La route goudronnee, ses bords et sa ligne. */}
      <rect y="282" width="800" height="70" fill="#5E6468" />
      <path d="M0 282H800M0 352H800" stroke="#C9C1B0" strokeWidth="4" />
      <path d="M0 318H800" stroke="#F4F1E8" strokeWidth="3" strokeDasharray="34 26" />
      <Objet cle="taxi-bus" x={270} y={346} taille={300} ancre="base" />
      <Figurant x={712} y={282} s={0.56} peau="#7F4B2B" haut="#D94F6B" bas="#D94F6B" f />
      <path d="M760 352V230" stroke="#6B5640" strokeWidth="5" />
      <rect x="738" y="214" width="44" height="30" rx="4" fill="#2E6F9E" />
      <rect x="746" y="222" width="28" height="14" rx="2" fill="#F2C14E" />
    </Exterieur>
  );
}

/** Le malewa : un abri de tole, la table a nappe, les marmites, l'enseigne. */
function Malewa({ ctx }) {
  const { ids } = ctx;
  return (
    <Exterieur ctx={ctx} sol={266}>
      <Toit ids={ids} x={20} y={110} w={760} h={44} deborde={20} />
      <path d="M40 320V150M300 320V150M500 320V150M760 320V150" stroke="#6B4528" strokeWidth="7" />
      <rect x="250" y="118" width="300" height="34" rx="4" fill="#C85A37" />
      <text x="400" y="142" textAnchor="middle" fontSize="20" fontWeight="800" fill="#FFFDF8" letterSpacing="3" style={{ fontFamily: 'system-ui, sans-serif' }}>
        MALEWA
      </text>
      {/* La table a nappe a carreaux et ses assiettes. */}
      <g>
        <rect x="60" y="262" width="220" height="40" fill="#F4F1E8" />
        <path d="M60 262h220v40H60z" fill="none" stroke="#C8102E" strokeWidth="2" />
        {[80, 110, 140, 170, 200, 230, 260].map((x) => (
          <path key={x} d={`M${x} 262v40`} stroke="#C8102E" strokeWidth="5" opacity="0.5" />
        ))}
        <path d="M60 276h220M60 290h220" stroke="#C8102E" strokeWidth="5" opacity="0.5" />
        <path d="M78 302v26M262 302v26" stroke="#6E4224" strokeWidth="6" />
        <Objet cle="fufu" x={110} y={264} taille={40} ancre="base" />
        <Objet cle="pondu" x={170} y={264} taille={40} ancre="base" />
        <Objet cle="verre" x={226} y={264} taille={20} ancre="base" />
      </g>
      <Banc x={70} y={332} w={200} />
      {/* La cuisine de la tenanciere, a droite. */}
      <Objet cle="mbabula" x={640} y={322} taille={56} ancre="base" />
      <Objet cle="marmite" x={640} y={276} taille={48} ancre="base" />
      <Objet cle="marmite" x={712} y={322} taille={44} ancre="base" />
      <Objet cle="bidon" x={560} y={318} taille={38} ancre="base" />
    </Exterieur>
  );
}

export const DECORS_QUARTIER = {
  rue: { Fond: Rue, lampes: [[470, 212]], fenetres: [] },
  marche: { Fond: Marche, lampes: [[300, 206], [720, 210]] },
  'arret-bus': { Fond: ArretBus, lampes: [[760, 214]] },
  malewa: { Fond: Malewa, lampes: [[400, 164], [640, 250]] },
};
