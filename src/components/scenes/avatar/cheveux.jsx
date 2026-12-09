// Toloba. Les COIFFURES des personnages : les neuf cles du contrat (courts,
// ras, afro, tresses, nattes, chignon, foulard, gris, casquette).
//
// Les dessins des cheveux viennent de Lobinayo Learning (magellan/avatar/
// cheveux.jsx et cheveux-longs.jsx) ; le foulard noue a la congolaise et la
// casquette sont propres a Toloba. Meme repere que visage.jsx (tete en 60, 52).
//
// Chaque coiffure rend deux couches : « dos » (derriere la tete et le corps)
// et « dessus » (sur le front, les meches qui tombent sur les epaules).

/* eslint-disable react/no-unknown-property */

import { calotte } from './visage';

/** Des boucles posees sur une ellipse (le pourtour d'un afro). */
function festons(cx, cy, rx, ry, r, de, a, pas, couleur) {
  const out = [];
  for (let d = de; d <= a + 0.01; d += pas) {
    const t = (d * Math.PI) / 180;
    out.push(<circle key={d} cx={Math.round((cx + rx * Math.cos(t)) * 10) / 10} cy={Math.round((cy + ry * Math.sin(t)) * 10) / 10} r={r} fill={couleur} />);
  }
  return out;
}

/** Des tresses qui tombent : `xs` les departs, `dx` l'ecart en bas. */
function meches(xs, y0, y1, dx, { largeur, couleur, ombre, perle }) {
  return xs.map((x) => {
    const x1 = x + dx * (x < 60 ? -1 : 1);
    const d = `M${x} ${y0}Q${x} ${(y0 + y1) / 2} ${x1} ${y1}`;
    return (
      <g key={x}>
        <path d={d} stroke={couleur} strokeWidth={largeur} strokeLinecap="round" fill="none" />
        <path d={d} stroke={ombre} strokeWidth={largeur * 0.9} strokeDasharray={`${largeur * 0.55} ${largeur * 0.75}`} strokeOpacity="0.5" fill="none" />
        {perle ? <circle cx={x1} cy={y1 + largeur * 0.4} r={largeur * 0.55} fill={perle} /> : null}
      </g>
    );
  });
}

const COIFFURES = {
  courts: (g, c) => ({ dessus: <path d={calotte(g)} fill={c.cheveux} /> }),

  ras: (g, c) => ({ dessus: <path d={calotte(g, { m: 0.3, ligne: g.cy - 6.4, bas: g.cy + 0.6 })} fill={c.cheveux} opacity="0.45" /> }),

  gris: (g, c) => ({
    dessus: (
      <>
        <path d={calotte(g, { m: 0.9, ligne: g.cy - 5.6, bas: g.cy + 2 })} fill={c.cheveux} />
        {/* Le front degarni d'un aine : la peau reparait au sommet. */}
        <ellipse cx="60" cy={g.cy - 7.6} rx="5.4" ry="2.6" fill={c.peau} />
      </>
    ),
  }),

  afro: (g, c) => {
    const [cx, cy, rx, ry] = [60, g.cy - 3.6, g.rx + 6.6, g.ry + 5.8];
    return {
      dos: (
        <>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={c.cheveux} />
          {festons(cx, cy, rx, ry, 3.2, 0, 336, 24, c.cheveux)}
          {festons(cx, cy, rx - 4, ry - 4, 1.1, 190, 350, 32, c.ombre)}
        </>
      ),
      dessus: <path d={calotte(g, { m: 0.8, ligne: g.cy - 6.2, bas: g.cy + 2 })} fill={c.cheveux} />,
    };
  },

  chignon: (g, c) => {
    const t = g.cy - g.ry;
    return {
      dos: (
        <>
          <circle cx="60" cy={t - 2.4} r="5.6" fill={c.cheveux} />
          <path d={`M56 ${t - 3.4}q4 -3.2 8 0M56.6 ${t - 0.8}q3.4 2 6.8 0`} stroke={c.ombre} strokeWidth="0.7" fill="none" />
        </>
      ),
      dessus: (
        <>
          <path d={calotte(g)} fill={c.cheveux} />
          <path d={`M54 ${g.cy - 6}Q56 ${t + 1} 58.6 ${t + 0.2}M66 ${g.cy - 6}Q64 ${t + 1} 61.4 ${t + 0.2}`} stroke={c.ombre} strokeWidth="0.6" fill="none" />
        </>
      ),
    };
  },

  tresses: (g, c) => {
    const { cy, rx } = g;
    const [l, r] = [60 - rx, 60 + rx];
    return {
      dos: <path d={`M${l - 1.4} ${cy}A${rx + 1.4} ${g.ry + 1.4} 0 0 1 ${r + 1.4} ${cy}L${r + 4.5} 86H${l - 4.5}Z`} fill={c.cheveux} />,
      dessus: (
        <>
          <path d={calotte(g, { ligne: cy - 7 })} fill={c.cheveux} />
          <path d={`M56 ${cy - 6.6}Q54 ${cy - 10} 53.5 ${cy - g.ry + 1}M60 ${cy - 7}V${cy - g.ry - 0.5}M64 ${cy - 6.6}Q66 ${cy - 10} 66.5 ${cy - g.ry + 1}`} stroke={c.ombre} strokeWidth="0.6" fill="none" />
          {meches([l + 0.2, l + 2.1, r - 2.1, r - 0.2], cy + 1, 84, 2.6, { largeur: 2, couleur: c.cheveux, ombre: c.ombre, perle: '#E0A93C' })}
        </>
      ),
    };
  },

  nattes: (g, c) => {
    const { cy, rx } = g;
    const natte = (cote) => {
      const x0 = 60 + cote * (rx + 0.6);
      return (
        <g key={cote}>
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={i} cx={x0 + cote * (0.35 * i + (i % 2 ? 0.5 : -0.5))} cy={cy + 4.5 + i * 3.2} rx="2.2" ry="2.3" fill={c.cheveux} stroke={c.ombre} strokeWidth="0.5" />
          ))}
          <circle cx={x0 + cote * 1.8} cy={cy + 20.6} r="1.6" fill={c.lien} />
        </g>
      );
    };
    return {
      dessus: (
        <>
          <path d={calotte(g, { bas: cy + 3 })} fill={c.cheveux} />
          <path d={`M60 ${cy - 6.6}V${cy - g.ry - 0.6}`} stroke={c.ombre} strokeWidth="0.7" />
          {natte(-1)}
          {natte(1)}
        </>
      ),
    };
  },

  // Le foulard noue a la congolaise : le tissu enserre le crane et le noeud
  // s'epanouit au-dessus du front. Il prend le pagne de la tenue (motif).
  foulard: (g, c) => {
    const { cy, rx, ry } = g;
    const t = cy - ry;
    const tissu = (d, k) => (
      <g key={k}>
        <path d={d} fill={c.tissu} />
        {c.motif ? <path d={d} fill={`url(#${c.motif})`} /> : null}
      </g>
    );
    return {
      dos: tissu(`M${60 - rx - 1.6} ${cy + 1}C${60 - rx - 3} ${t - 4} ${60 + rx + 3} ${t - 4} ${60 + rx + 1.6} ${cy + 1}Z`, 'd'),
      dessus: (
        <>
          {tissu(`M${60 - rx - 1.4} ${cy + 0.5}C${60 - rx - 1.8} ${t - 3} ${60 + rx + 1.8} ${t - 3} ${60 + rx + 1.4} ${cy + 0.5}C${60 + rx - 2} ${cy - 4.6} ${60 - rx + 2} ${cy - 4.6} ${60 - rx - 1.4} ${cy + 0.5}Z`, 'a')}
          {tissu(`M60 ${t + 1}C52 ${t - 2} 49 ${t - 9} 54.5 ${t - 10.5}C57 ${t - 11} 59 ${t - 7} 60 ${t - 4}C61 ${t - 7} 63 ${t - 11} 65.5 ${t - 10.5}C71 ${t - 9} 68 ${t - 2} 60 ${t + 1}Z`, 'n')}
          <path d={`M${60 - rx} ${cy - 2.6}C56 ${cy - 6} 64 ${cy - 6} ${60 + rx} ${cy - 2.6}M55 ${t - 9.5}Q57 ${t - 5} 60 ${t - 1.5}Q63 ${t - 5} 65 ${t - 9.5}`} stroke={c.tissuOmbre} strokeWidth="0.7" fill="none" opacity="0.7" />
        </>
      ),
    };
  },

  // La casquette, visiere tournee du cote ou le personnage regarde.
  casquette: (g, c) => {
    const { cy, rx, ry } = g;
    const t = cy - ry;
    const s = c.sens || 0;
    const visiere = s === 0
      ? `M${60 - rx - 0.5} ${cy - 4.2}Q60 ${cy - 1.2} ${60 + rx + 0.5} ${cy - 4.2}Q60 ${cy - 6.6} ${60 - rx - 0.5} ${cy - 4.2}Z`
      : `M${60 - s * 2} ${cy - 5.4}L${60 + s * (rx + 8)} ${cy - 4.4}Q${60 + s * (rx + 8.5)} ${cy - 2.6} ${60 + s * (rx + 6)} ${cy - 2.8}L${60 - s * 2} ${cy - 3.4}Z`;
    return {
      dessus: (
        <>
          <path d={calotte(g, { bas: cy + 1 })} fill={c.cheveux} />
          <path d={`M${60 - rx - 1} ${cy - 3.6}C${60 - rx - 1} ${t - 3.4} ${60 + rx + 1} ${t - 3.4} ${60 + rx + 1} ${cy - 3.6}Z`} fill={c.casquette} />
          <path d={`M60 ${t - 0.9}V${cy - 4}`} stroke={c.casquetteOmbre} strokeWidth="0.6" />
          <circle cx="60" cy={t - 0.8} r="0.9" fill={c.casquetteOmbre} />
          <path d={visiere} fill={c.casquetteOmbre} />
        </>
      ),
    };
  },
};

export const CLES_COIFFURES = Object.keys(COIFFURES);

/** Les deux couches d'une coiffure (cle inconnue : cheveux courts). */
export function coiffure(cle, g, c) {
  return (COIFFURES[cle] || COIFFURES.courts)(g, c);
}
