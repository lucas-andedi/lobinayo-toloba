/**
 * ZOLA, LA MASCOTTE DE TOLOBA (Lucas, 31/12/2026).
 *
 * Un perroquet gris du Congo (Psittacus erithacus) : l'oiseau des forets du
 * pays, celui qui repete les mots. Dessine de profil, perche sur une branche :
 * le grand bec noir crochu, l'oeil clair dans son masque blanc, l'aile repliee
 * aux pointes sombres, la longue queue rouge. (De face, il ressemblait a un
 * hibou : Lucas l'a ecarte.)
 * Zola : un prenom congolais, court et facile a retenir ; en kikongo, « aimer ».
 * (Nkusu, le nom du perroquet, a ete ecarte : il veut aussi dire « lave ».)
 *
 * Dessin original, en SVG, sans etat et sans identifiant (plusieurs Zola sur
 * une page ne se genent pas) : il se rend sur le serveur comme dans le
 * navigateur. Les mouvements sont en CSS (globals.css, classes zola-*) et
 * s'arretent quand le systeme demande moins d'animations.
 *
 * humeur : 'content' (par defaut) | 'fier' | 'encourage' | 'salut' | 'parle' | 'pense' | 'dort' | 'vole'
 * branche : false pour le poser ailleurs (le bord d'une carte) ; ses pattes sont en (115, 164).
 * regard : [dx, dy] pour faire bouger les yeux (le compagnon le change de temps en temps).
 */
const C = {
  dos: '#8A949C',
  tete: '#9AA4AB',
  poitrine: '#BCC4C9',
  ecaille: '#6E7880',
  aile: '#68727A',
  aileClair: '#7D878F',
  pointe: '#363D43',
  masque: '#F3F4F5',
  iris: '#F2E3A0',
  bec: '#1F2428',
  becBas: '#3B4248',
  queue: '#D7263D',
  queueFonce: '#A81C2F',
  branche: '#7A5230',
  brancheFonce: '#5C3C22',
  feuille: '#4E9A5B',
  feuilleFonce: '#3B7C47',
  or: '#FDB421',
  patte: '#59626A',
};

/** L'aile de devant, selon l'humeur. */
function Aile({ humeur, anime }) {
  if (humeur === 'vole') {
    // grande ouverte, elle bat
    return (
      <g className={anime ? 'zola-bat' : ''} style={{ transformOrigin: '112px 96px', transformBox: 'view-box' }}>
        <path d="M100 98 C84 70 76 40 86 10 C106 30 118 60 122 94 Z" fill={C.aile} />
        <path d="M86 10 C84 28 86 44 92 58 C98 42 96 26 86 10 Z" fill={C.pointe} />
        <path d="M92 36 C100 50 108 66 112 86 M102 26 C110 44 116 62 118 84" stroke={C.aileClair} strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (humeur === 'fier' || humeur === 'salut') {
    // levee : on salue, ou on fete
    return (
      <g className={humeur === 'salut' && anime ? 'zola-aile-salut' : ''} style={{ transformOrigin: '110px 96px', transformBox: 'view-box' }}>
        <path d="M100 98 C86 70 82 42 92 14 C108 34 118 62 120 94 Z" fill={C.aile} />
        <path d="M92 14 C90 30 92 44 96 56 C100 42 100 28 92 14 Z" fill={C.pointe} />
        <path d="M96 40 C104 52 110 68 112 86 M104 30 C112 46 116 64 117 84" stroke={C.aileClair} strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (humeur === 'encourage') {
    // tendue vers l'eleve : « vas-y, tu peux »
    return (
      <g>
        <path d="M104 100 C124 92 150 96 172 108 C152 118 128 122 108 120 Z" fill={C.aile} />
        <path d="M172 108 C162 108 152 110 144 114 C154 116 164 114 172 108 Z" fill={C.pointe} />
        <path d="M118 104 C134 102 150 104 162 108" stroke={C.aileClair} strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  // repliee le long du corps
  return (
    <g>
      <path d="M96 90 C114 82 130 96 130 118 C130 140 114 158 90 170 C84 150 82 118 96 90 Z" fill={C.aile} />
      <path d="M100 100 C112 98 122 108 122 120 M98 116 C110 114 118 124 117 136 M96 132 C106 132 112 140 110 150" stroke={C.aileClair} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M90 170 C100 160 110 150 116 140 C114 154 104 166 94 178 Z" fill={C.pointe} />
    </g>
  );
}

function Oeil({ humeur, regard }) {
  if (humeur === 'fier') return <path d="M131 60 Q139 50 147 60" fill="none" stroke={C.bec} strokeWidth="3.4" strokeLinecap="round" />;
  if (humeur === 'dort') return <path d="M131 58 Q139 65 147 58" fill="none" stroke={C.bec} strokeWidth="3" strokeLinecap="round" />;
  const [dx, dy] = regard || (humeur === 'pense' ? [-1.5, -3.5] : humeur === 'encourage' ? [1, 1.5] : [1.5, 0]);
  return (
    <g className="zola-cligne">
      <circle cx="139" cy="58" r="10" fill={C.iris} />
      <circle cx={139 + dx} cy={58 + dy} r="6" fill={C.bec} />
      <circle cx={137 + dx} cy={55.5 + dy} r="2.2" fill="#FFFFFF" />
    </g>
  );
}

export function Zola({ humeur = 'content', className = '', titre, anime = true, branche = true, regard }) {
  const fier = humeur === 'fier';
  const vole = humeur === 'vole';
  const ouvert = humeur === 'parle' || humeur === 'salut' || fier;
  const tete = humeur === 'encourage' ? 'rotate(-9 128 66)' : humeur === 'pense' ? 'rotate(6 128 66)' : humeur === 'dort' ? 'translate(0 4) rotate(10 128 66)' : undefined;
  const corps = anime ? (fier ? 'zola-saute' : vole ? '' : humeur === 'dort' ? 'zola-respire-lent' : 'zola-respire') : '';
  return (
    <svg viewBox="0 0 200 200" className={className} role={titre ? 'img' : undefined} aria-label={titre} aria-hidden={titre ? undefined : true}>
      {branche && !vole && (<>
      {/* la branche, qui ne bouge pas */}
      <path d="M6 172 C60 160 130 156 196 146 L196 156 C130 166 60 172 6 182 Z" fill={C.branche} />
      <path d="M20 174 C70 166 130 160 186 152" stroke={C.brancheFonce} strokeWidth="1.6" fill="none" opacity="0.6" />
      <path d="M30 172 C22 158 26 146 40 140 C42 154 38 164 30 172 Z" fill={C.feuille} />
      <path d="M30 172 C36 160 38 150 40 140" stroke={C.feuilleFonce} strokeWidth="1.4" fill="none" />
      <path d="M44 170 C50 156 62 152 74 156 C66 166 56 170 44 170 Z" fill={C.feuilleFonce} />
      </>)}

      <g className={corps} transform={vole ? 'rotate(-12 110 110)' : undefined}>
        {/* la queue rouge, qui pend sous la branche */}
        <path d="M96 150 L66 198 Q76 202 84 196 L110 156 Z" fill={C.queueFonce} />
        <path d="M102 150 L80 200 Q92 202 98 194 L114 156 Z" fill={C.queue} />

        {/* l'aile de derriere quand il fete : les deux ailes en l'air */}
        {(fier || vole) && (
          <g className={vole && anime ? 'zola-bat-arriere' : ''} style={{ transformOrigin: '106px 92px', transformBox: 'view-box' }}>
            <path d="M104 94 C82 76 60 50 54 22 C74 32 94 54 112 84 Z" fill={C.aile} />
            <path d="M54 22 C58 38 64 50 72 60 C72 46 64 32 54 22 Z" fill={C.pointe} />
          </g>
        )}

        {/* le corps, la poitrine claire, les plumes en ecailles */}
        <path d="M140 80 C152 96 152 128 134 150 C124 160 106 162 96 152 C84 138 84 108 94 88 C102 72 122 66 140 80 Z" fill={C.dos} />
        <path d="M140 84 C149 100 148 126 133 146 C126 152 118 153 113 148 C121 130 126 104 131 86 Z" fill={C.poitrine} />
        <path d="M128 96 q4 3 8 0 M131 108 q4 3 8 0 M126 118 q4 3 8 0 M134 120 q4 3 8 -1 M124 130 q4 3 8 0 M131 132 q4 3 7 -1" stroke={C.ecaille} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />

        {/* les pattes qui serrent la branche */}
        {vole ? (
          <path d="M110 154 q4 4 10 4 M122 150 q4 4 9 3" stroke={C.patte} strokeWidth="4" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M108 154 q-2 6 -8 8 M108 154 q2 7 0 10 M124 150 q-2 6 -7 8 M124 150 q2 7 1 10" stroke={C.patte} strokeWidth="4" fill="none" strokeLinecap="round" />
        )}

        <Aile humeur={humeur} anime={anime} />

        {/* la tete, de profil */}
        <g transform={tete}>
          <circle cx="128" cy="62" r="31" fill={C.tete} />
          <path d="M106 48 q4 -3 8 0 M112 38 q4 -3 8 0 M122 34 q4 -3 8 0 M108 62 q4 3 8 0 M114 74 q4 3 8 0" stroke={C.ecaille} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.45" />
          {/* le masque blanc, peau nue autour de l'oeil, jusqu'au bec */}
          <path d="M124 54 C128 42 148 40 156 52 C160 62 156 74 146 78 C134 80 122 68 124 54 Z" fill={C.masque} />
          <ellipse cx="134" cy="76" rx="5" ry="3" fill="#F4A3A3" opacity="0.5" />
          <Oeil humeur={humeur} regard={regard} />
          {/* le bec : la mandibule du bas (qui s'ouvre pour parler), puis le grand crochet */}
          <g transform={ouvert ? 'rotate(12 148 79)' : undefined}>
            <path className={ouvert && anime ? 'zola-parle' : ''} d="M149 76 C158 75 165 80 163 87 C159 92 151 90 147 82 Z" fill={C.becBas} />
          </g>
          <path d="M148 56 C163 52 176 62 175 79 C174 88 169 93 165 90 C167 83 162 77 152 78 L147 76 C145 68 145 61 148 56 Z" fill={C.bec} />
          <path d="M151 60 C158 58 166 62 169 70" stroke="#4A535A" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </g>

        {fier && (
          <g fill={C.or} className={anime ? 'zola-etincelle' : ''}>
            <path d="M28 70 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" />
            <path d="M176 20 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4 Z" />
            <circle cx="186" cy="56" r="3" />
            <circle cx="40" cy="100" r="2.6" />
          </g>
        )}
        {humeur === 'dort' && (
          <g fill={C.ecaille} fontFamily="system-ui, sans-serif" fontWeight="700">
            <text x="160" y="34" fontSize="16">z</text>
            <text x="174" y="20" fontSize="12">z</text>
          </g>
        )}
        {humeur === 'pense' && (
          <g fill={C.poitrine}>
            <circle cx="104" cy="28" r="4" />
            <circle cx="92" cy="16" r="5.5" />
            <circle cx="76" cy="8" r="7" />
          </g>
        )}
      </g>
    </svg>
  );
}

/**
 * Zola qui parle : le perroquet et sa bulle. La bulle est un fond teinte aux
 * coins arrondis, sans bordure de cote (regle de style de Lobinayo).
 */
export function ZolaBulle({ humeur = 'parle', children, taille = 'h-20 w-20', fond = 'bg-paper', className = '', anime = true, vivant = true }) {
  return (
    <div className={`flex items-end gap-3 ${className}`}>
      <Zola humeur={humeur} className={`${taille} shrink-0`} anime={anime} />
      <div className={`relative mb-3 min-w-0 rounded-3xl ${fond} px-4 py-3 text-nuit-900 shadow-soft`} aria-live={vivant ? 'polite' : undefined}>
        <span className="sr-only">Zola : </span>
        {children}
      </div>
    </div>
  );
}
