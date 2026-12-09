// Toloba. Le CIEL et la LUMIERE des quatre moments de la journee.
//
// matin : ciel doux, horizon dore, soleil bas a l'est (a gauche) ;
// midi : ciel bleu franc, soleil haut, ombres courtes ;
// soir : ciel orange et mauve, gros soleil bas a l'ouest (a droite) ;
// nuit : bleu profond, lune et etoiles ; la scene s'assombrit et les lampes
// (ampoule, lampe tempete, reverbere) eclairent autour d'elles.

/* eslint-disable react/no-unknown-property */

export const MOMENTS = {
  matin: {
    ciel: ['#9FD3EE', '#CFE9F2', '#FCE3AE'],
    astre: { x: 120, y: 92, r: 28, c: '#FFE6A0', halo: '#FFF1C7' },
    voile: ['#FFB547', 0.05],
    voilePerso: ['#FFB547', 0.04],
    ombre: 14,
    nuages: '#FFFFFF',
  },
  midi: {
    ciel: ['#4FB0E6', '#8ACDF0', '#D4EEF8'],
    astre: { x: 660, y: 52, r: 24, c: '#FFF6CF', halo: '#FFFBE6' },
    voile: null,
    ombre: 3,
    nuages: '#FFFFFF',
  },
  soir: {
    ciel: ['#6B6FAA', '#E9876A', '#FFC777'],
    astre: { x: 650, y: 206, r: 34, c: '#FF9F4D', halo: '#FFC27A' },
    voile: ['#E2672E', 0.1],
    voilePerso: ['#E2672E', 0.08],
    ombre: -16,
    nuages: '#F8B58E',
    soir: true,
  },
  nuit: {
    ciel: ['#0A1630', '#15284D', '#2A3E66'],
    astre: { x: 650, y: 70, r: 20, c: '#F4EFD8', lune: true },
    voile: ['#0A1532', 0.32],
    voilePerso: ['#0A1532', 0.3],
    ombre: 0,
    nuages: '#3A4C72',
    nuit: true,
  },
};

export const momentDe = (cle) => MOMENTS[cle] || MOMENTS.matin;

/** Les degrades d'une scene (ciel, halo des lampes), prefixes par `ids`. */
export function DefsCiel({ ids, m }) {
  return (
    <>
      <linearGradient id={`${ids}c`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={m.ciel[0]} />
        <stop offset="0.55" stopColor={m.ciel[1]} />
        <stop offset="1" stopColor={m.ciel[2]} />
      </linearGradient>
      <radialGradient id={`${ids}l`}>
        <stop offset="0" stopColor="#FFD58A" stopOpacity="0.75" />
        <stop offset="0.35" stopColor="#FFC56A" stopOpacity="0.32" />
        <stop offset="1" stopColor="#FFB547" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${ids}a`}>
        <stop offset="0" stopColor={m.astre.halo || '#fff'} stopOpacity="0.7" />
        <stop offset="1" stopColor={m.astre.halo || '#fff'} stopOpacity="0" />
      </radialGradient>
    </>
  );
}

const ETOILES = [[60, 40], [140, 92], [210, 30], [300, 70], [380, 24], [450, 96], [520, 44], [590, 120], [720, 34], [760, 110], [250, 130], [100, 150]];

/** Un petit nuage plat. */
export function Nuage({ x, y, s = 1, c, o = 0.9 }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M-46 10a14 14 0 0 1 10 -22a20 20 0 0 1 36 -6a16 16 0 0 1 28 6a12 12 0 0 1 18 22z"
      fill={c}
      opacity={o}
    />
  );
}

/** Le ciel plein cadre (hauteur `h`), l'astre, les nuages ou les etoiles. */
export function Ciel({ ids, m, h = 300 }) {
  const a = m.astre;
  return (
    <g>
      <rect width="800" height={h} fill={`url(#${ids}c)`} />
      {m.nuit ? (
        <g fill="#FFF8DC">
          {ETOILES.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 ? 1.3 : 2} opacity={i % 2 ? 0.7 : 1} />
          ))}
        </g>
      ) : null}
      {a.lune ? (
        <g>
          <circle cx={a.x} cy={a.y} r={a.r * 2.2} fill="#F4EFD8" opacity="0.08" />
          <circle cx={a.x} cy={a.y} r={a.r} fill={a.c} />
          <circle cx={a.x + 8} cy={a.y - 5} r={a.r * 0.85} fill={m.ciel[0]} />
        </g>
      ) : (
        <g>
          <circle cx={a.x} cy={a.y} r={a.r * 3} fill={`url(#${ids}a)`} />
          <circle cx={a.x} cy={a.y} r={a.r} fill={a.c} />
        </g>
      )}
      <Nuage x={260} y={70} s={1.1} c={m.nuages} o={m.nuit ? 0.6 : 0.85} />
      <Nuage x={520} y={118} s={0.8} c={m.nuages} o={m.nuit ? 0.5 : 0.7} />
    </g>
  );
}
