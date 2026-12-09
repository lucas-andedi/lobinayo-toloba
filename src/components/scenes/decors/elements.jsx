// Toloba. Les PIECES des decors, communes a plusieurs lieux : le sol, la
// maison en briques et son toit de tole ondulee, le manguier, le palmier, le
// portail, la corde a linge, le parasol, le poteau electrique, la fenetre
// (qui montre le paysage), l'ampoule.

/* eslint-disable react/no-unknown-property */

import { Ciel } from './ciel';
import { Paysage } from './paysages';

/** Les motifs des decors : briques et tole ondulee. */
export function DefsDecor({ ids }) {
  return (
    <>
      <pattern id={`${ids}b`} width="24" height="12" patternUnits="userSpaceOnUse">
        <rect width="24" height="12" fill="#B8603A" />
        <path d="M0 11.5H24M12 0V5.8M0 5.8H24M0 6V11.5M24 6V11.5" stroke="#9A4B2C" strokeWidth="1.2" />
      </pattern>
      <pattern id={`${ids}t`} width="9" height="10" patternUnits="userSpaceOnUse">
        <rect width="9" height="10" fill="#A9B2B8" />
        <rect width="3" height="10" fill="#C8CFD4" />
        <rect x="6" width="1.5" height="10" fill="#8C969E" />
      </pattern>
    </>
  );
}

/** Le ciel, le paysage et le sol d'un decor d'exterieur. */
export function Exterieur({ ctx, sol = 262, children }) {
  const { ids, m, paysage } = ctx;
  return (
    <g>
      <Ciel ids={ids} m={m} h={sol + 10} />
      <Paysage cle={paysage} m={m} y={sol - 16} />
      <Sol y={sol} c={ctx.terre} />
      {children}
    </g>
  );
}

/** Le sol de terre battue, avec quelques traces. */
export function Sol({ y, c }) {
  return (
    <g>
      <rect y={y} width="800" height={450 - y} fill={c[0]} />
      <path d={`M0 ${y + 40}Q400 ${y + 26} 800 ${y + 44}V450H0Z`} fill={c[1]} opacity="0.55" />
      <path d={`M60 ${y + 70}h40M210 ${y + 120}h60M520 ${y + 90}h50M660 ${y + 150}h40M330 ${y + 168}h36`} stroke={c[2]} strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      <g fill={c[2]} opacity="0.55">
        {[[40, 150, 4], [118, 176, 3], [286, 60, 3], [452, 170, 4], [610, 128, 3], [742, 82, 4], [770, 172, 3], [170, 40, 2.5]].map(([x, dy, r]) => (
          <ellipse key={x} cx={x} cy={y + dy} rx={r * 1.4} ry={r} />
        ))}
      </g>
      <g stroke="#7C9A48" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.75">
        {[[24, 96], [150, 150], [392, 60], [560, 176], [700, 110], [96, 30]].map(([x, dy]) => (
          <path key={x} d={`M${x} ${y + dy}l-5 -9M${x} ${y + dy}l1 -11M${x} ${y + dy}l6 -8`} />
        ))}
      </g>
    </g>
  );
}

/** Un toit de tole ondulee, en pente douce (de x a x+w, du faite y au bas y+h). */
export function Toit({ ids, x, y, w, h, deborde = 14 }) {
  return (
    <g>
      <path d={`M${x - deborde} ${y + h}L${x + 10} ${y}H${x + w - 10}L${x + w + deborde} ${y + h}Z`} fill={`url(#${ids}t)`} />
      <path d={`M${x - deborde} ${y + h}H${x + w + deborde}`} stroke="#7C868E" strokeWidth="4" />
      <path d={`M${x + 30} ${y + 4}l14 3M${x + w - 70} ${y + 8}l18 2`} stroke="#B36A3A" strokeWidth="3" opacity="0.5" strokeLinecap="round" />
    </g>
  );
}

/**
 * La maison en briques : mur de x a x+w, du haut y au bas yb, toit de tole,
 * une porte (porte = x de la porte) et des fenetres a barreaux (xs).
 */
export function Maison({ ids, x, y, w, yb, porte, fenetres = [], crepi = null, lampe }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={yb - y} fill={crepi ?? `url(#${ids}b)`} />
      <rect x={x} y={yb - 12} width={w} height="12" fill="#8C8478" />
      <Toit ids={ids} x={x} y={y - 46} w={w} h={48} />
      {porte != null ? (
        <g>
          <rect x={porte} y={yb - 86} width="44" height="86" fill="#2E6F9E" />
          <path d={`M${porte + 6} ${yb - 80}h32v34h-32zM${porte + 6} ${yb - 40}h32v34h-32z`} fill="none" stroke="#24577D" strokeWidth="3" />
          <circle cx={porte + 37} cy={yb - 44} r="2.5" fill="#E0A93C" />
        </g>
      ) : null}
      {fenetres.map((fx) => (
        <g key={fx}>
          <rect x={fx} y={y + 26} width="52" height="44" fill="#2B3A44" />
          <path d={`M${fx + 10} ${y + 26}v44M${fx + 21} ${y + 26}v44M${fx + 32} ${y + 26}v44M${fx + 43} ${y + 26}v44`} stroke="#5C6870" strokeWidth="2.5" />
          <rect x={fx - 4} y={y + 70} width="60" height="5" fill="#D9CDB8" />
        </g>
      ))}
      {lampe ? (
        <g>
          <path d={`M${lampe[0]} ${lampe[1] - 10}v6`} stroke="#3B3B3B" strokeWidth="2" />
          <circle cx={lampe[0]} cy={lampe[1]} r="5" fill="#F4EFD8" />
        </g>
      ) : null}
    </g>
  );
}

/** Le manguier : un tronc court, une couronne epaisse, quelques mangues. */
export function Manguier({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-12 0q4 -40 -2 -80l10 -6 14 6q-8 40 0 80z" fill="#6B4528" />
      <path d="M-4 -70q-20 -16 -34 -18M6 -74q16 -14 30 -14" stroke="#6B4528" strokeWidth="8" strokeLinecap="round" />
      <g fill="#2F6B3A">
        <circle cx="-56" cy="-110" r="42" />
        <circle cx="50" cy="-112" r="46" />
        <circle cx="0" cy="-150" r="56" />
        <circle cx="-14" cy="-96" r="40" />
        <circle cx="24" cy="-96" r="38" />
      </g>
      <g fill="#3E8A47">
        <circle cx="-26" cy="-160" r="32" />
        <circle cx="30" cy="-150" r="30" />
        <circle cx="-60" cy="-122" r="24" />
      </g>
      <g fill="#E8A33C">
        <ellipse cx="-34" cy="-86" rx="6" ry="8" />
        <ellipse cx="22" cy="-80" rx="6" ry="8" />
        <ellipse cx="58" cy="-96" rx="6" ry="8" />
      </g>
    </g>
  );
}

/** Le palmier (a huile), haut et fin. */
export function Palmier({ x, y, s = 1 }) {
  const palme = (a) => <path key={a} d="M0 0q30 -14 62 6q-32 -4 -62 -6z" transform={`rotate(${a})`} fill={a % 2 ? '#3E8A47' : '#2F6B3A'} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-5 0q-6 -80 6 -170h8q-10 90 -2 170z" fill="#7A5A3A" />
      <path d="M-6 -30h10M-4 -70h10M-1 -110h9M2 -150h8" stroke="#5E4429" strokeWidth="3" />
      <g transform="translate(4 -170)">{[-170, -140, -110, -70, -40, -10, 15, 165].map(palme)}</g>
    </g>
  );
}

/** Un portail en tole peinte (de x a x+w, du haut y au sol yb). */
export function Portail({ x, y, w, yb, c = '#2E8B7A' }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={yb - y} fill={c} />
      <path d={`M${x + w / 2} ${y}V${yb}`} stroke="#1E5E52" strokeWidth="3" />
      {[0.2, 0.4, 0.6, 0.8].map((t) => (
        <path key={t} d={`M${x} ${y + (yb - y) * t}h${w}`} stroke="#3FA592" strokeWidth="2" />
      ))}
      <rect x={x - 6} y={y - 6} width="8" height={yb - y + 6} fill="#9C968C" />
      <rect x={x + w - 2} y={y - 6} width="8" height={yb - y + 6} fill="#9C968C" />
    </g>
  );
}

/** Le mur de cloture en blocs de ciment, de x1 a x2. */
export function Cloture({ x1, x2, y, yb }) {
  return (
    <g>
      <rect x={x1} y={y} width={x2 - x1} height={yb - y} fill="#CFC4B0" />
      <rect x={x1} y={y - 5} width={x2 - x1} height="7" fill="#B9AD98" />
      <path d={`M${x1} ${(y + yb) / 2}H${x2}`} stroke="#B9AD98" strokeWidth="2" />
    </g>
  );
}

/** La corde a linge et les pagnes qui sechent. */
export function CordeLinge({ x1, x2, y }) {
  const linges = [['#E0A93C', 34, 46], ['#2E9C86', 28, 56], ['#C85A37', 40, 40], ['#7A3E9D', 30, 50], ['#F4F1E8', 26, 34]];
  let x = x1 + 14;
  return (
    <g>
      <path d={`M${x1} ${y - 70}V${y + 90}M${x2} ${y - 70}V${y + 90}`} stroke="#6B4528" strokeWidth="5" />
      <path d={`M${x1} ${y}Q${(x1 + x2) / 2} ${y + 14} ${x2} ${y}`} stroke="#3B3B3B" strokeWidth="1.5" fill="none" />
      {linges.map(([c, w, h], i) => {
        const lx = x;
        x += w + 8;
        if (x > x2 - 6) return null;
        const yy = y + 6 + Math.sin(((lx - x1) / (x2 - x1)) * Math.PI) * 6;
        return (
          <g key={i}>
            <rect x={lx} y={yy} width={w} height={h} fill={c} />
            <path d={`M${lx} ${yy + h * 0.3}h${w}M${lx} ${yy + h * 0.65}h${w}`} stroke="#fff" strokeOpacity="0.4" strokeWidth="3" />
          </g>
        );
      })}
    </g>
  );
}

/** Un parasol de marche a pans de couleurs. */
export function Parasol({ x, y, r = 70, c1 = '#E0A93C', c2 = '#C85A37', pied = 110 }) {
  const pans = [-0.75, -0.25, 0.25, 0.75];
  return (
    <g>
      <path d={`M${x} ${y}v${pied}`} stroke="#5A4A3A" strokeWidth="4" />
      {pans.map((t, i) => (
        <path key={t} d={`M${x} ${y - 22}L${x + r * (t - 0.25)} ${y}Q${x + r * t} ${y + 6} ${x + r * (t + 0.25)} ${y}Z`} fill={i % 2 ? c2 : c1} />
      ))}
      <circle cx={x} cy={y - 23} r="3" fill="#5A4A3A" />
    </g>
  );
}

/** Un poteau electrique en bois et ses fils. */
export function Poteau({ x, y, h = 190 }) {
  return (
    <g>
      <path d={`M${x} ${y}V${y - h}M${x - 18} ${y - h + 12}h36`} stroke="#6B5640" strokeWidth="6" />
      <path d={`M-20 ${y - h + 30}Q${x / 2} ${y - h + 48} ${x - 16} ${y - h + 12}M${x + 16} ${y - h + 12}Q${(x + 820) / 2} ${y - h + 40} 820 ${y - h + 24}`} stroke="#2B2B2B" strokeWidth="1.4" fill="none" />
    </g>
  );
}

/** Une fenetre d'interieur, qui montre le ciel et le paysage du moment. */
export function Fenetre({ ctx, x, y, w, h, rideaux = '#C85A37' }) {
  return (
    <g>
      <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx="3" fill="#F4F1E8" />
      <svg x={x} y={y} width={w} height={h} viewBox="0 120 800 300" preserveAspectRatio="xMidYMax slice">
        <Ciel ids={ctx.ids} m={ctx.m} h={420} />
        <Paysage cle={ctx.paysage} m={ctx.m} y={300} />
        <rect y="296" width="800" height="130" fill={ctx.terre[0]} />
      </svg>
      <path d={`M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`} stroke="#F4F1E8" strokeWidth="5" />
      {rideaux ? (
        <g fill={rideaux}>
          <path d={`M${x - 14} ${y - 14}h${w * 0.3}q-8 ${h * 0.5} 6 ${h + 20}h-${w * 0.3 + 6}z`} />
          <path d={`M${x + w + 14} ${y - 14}h-${w * 0.3}q8 ${h * 0.5} -6 ${h + 20}h${w * 0.3 + 6}z`} />
        </g>
      ) : null}
    </g>
  );
}

/** Le mur et le sol d'une piece. */
export function Piece({ mur, bas, sol, yMur = 300, ySol = 330, plinthe = '#8C7A62' }) {
  return (
    <g>
      <rect width="800" height={ySol} fill={mur} />
      {bas ? <rect y={yMur} width="800" height={ySol - yMur} fill={bas} /> : null}
      <rect y={ySol} width="800" height={450 - ySol} fill={sol[0]} />
      <path d={`M0 ${ySol + 36}H800M0 ${ySol + 84}H800`} stroke={sol[1]} strokeWidth="2" />
      <rect y={ySol - 6} width="800" height="6" fill={plinthe} />
    </g>
  );
}

/** Une ampoule nue au bout de son fil. */
export function Ampoule({ x, y }) {
  return (
    <g>
      <path d={`M${x} 0V${y - 8}`} stroke="#3B3B3B" strokeWidth="1.6" />
      <rect x={x - 3} y={y - 10} width="6" height="5" fill="#5A5A5A" />
      <circle cx={x} cy={y} r="6.5" fill="#F4EFD8" />
    </g>
  );
}

/** Un banc de bois (vue de face). */
export function Banc({ x, y, w, c = '#9C6234' }) {
  return (
    <g>
      <path d={`M${x + 8} ${y}v26M${x + w - 8} ${y}v26`} stroke={assombrirBois(c)} strokeWidth="6" />
      <rect x={x} y={y - 6} width={w} height="9" rx="2" fill={c} />
    </g>
  );
}
const assombrirBois = (c) => (c === '#9C6234' ? '#6E4224' : '#5A4A3A');

/**
 * Un FIGURANT du second plan : une silhouette legere (quelques centaines
 * d'octets au lieu des quatre kilo-octets d'un personnage complet), lisible a
 * petite taille. Pieds en (x, y), adulte de 220 unites a l'echelle 1.
 * `f` : jupe ou pagne ; `tete` : foulard, cheveux ou casquette ;
 * `assis` : vu au-dessus d'un pupitre ou sur un banc.
 */
export function Figurant({ x, y, s = 0.5, peau = '#653B23', haut = '#2E9C86', bas = '#2F3B4C', f = false, tete = '#17110D', coiffe = null, assis = false, bras = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {assis ? null : (
        <>
          <path d="M-8 -104V-4M8 -104V-4" stroke={f ? peau : bas} strokeWidth="13" />
          <path d="M-16 -2h14M2 -2h14" stroke="#3B2A20" strokeWidth="7" strokeLinecap="round" />
          {f ? <path d="M-18 -112H18L24 -40H-24Z" fill={bas} /> : <rect x="-16" y="-118" width="32" height="18" rx="5" fill={bas} />}
        </>
      )}
      <path d="M-20 -168q0 -7 7 -7h26q7 0 7 7l-3 60h-34z" fill={haut} />
      <path d={`M-17 -168l-10 ${bras ? -40 : 34}l2 ${bras ? -26 : 30}M17 -168l10 34l-2 30`} stroke={peau} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M-17 -168l-8 ${bras ? -30 : 28}M17 -168l8 28`} stroke={haut} strokeWidth="12" strokeLinecap="round" />
      <rect x="-6" y="-186" width="12" height="14" fill={peau} />
      <circle cx="0" cy="-200" r="19.5" fill={peau} />
      {coiffe ? (
        <path d="M-21 -200q-2 -26 21 -27q23 1 21 27q-21 -10 -42 0zM-8 -224q8 -14 16 0z" fill={coiffe} />
      ) : (
        <path d="M-20.5 -198a20.5 20.5 0 0 1 41 0q-4 -12 -20.5 -13q-16.5 1 -20.5 13z" fill={tete} />
      )}
      <circle cx="-7" cy="-197" r="2.6" fill="#24150E" />
      <circle cx="7" cy="-197" r="2.6" fill="#24150E" />
      <path d="M-6 -189q6 5 12 0" stroke="#24150E" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}
