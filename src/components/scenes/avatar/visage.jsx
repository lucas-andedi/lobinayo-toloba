// Toloba. Le VISAGE des personnages, repris de Lobinayo Learning
// (magellan/avatar/visage.jsx) et complete pour les scenes : le regard (les
// traits glissent vers la gauche ou la droite), les expressions (parler,
// rire, manger, dormir), les rides et la moustache d'un aine, les cils et les
// boucles d'oreilles.
//
// Repere : celui de l'avatar Magellan, la tete centree en (60, 52), une
// douzaine d'unites de rayon. Le personnage l'agrandit d'un facteur `k`.

/* eslint-disable react/no-unknown-property */

export const GEOMETRIES = {
  rond: { cy: 52, rx: 11.5, ry: 11.5 },
  ovale: { cy: 51.6, rx: 10.6, ry: 12.5 },
};

export const geometrieDe = (v) => GEOMETRIES[v] || GEOMETRIES.rond;

/** Le contour de la tete, en chemin SVG. */
export function contour(g) {
  const { cy, rx, ry } = g;
  const [l, r] = [60 - rx, 60 + rx];
  return `M${l} ${cy}A${rx} ${ry} 0 1 0 ${r} ${cy}A${rx} ${ry} 0 1 0 ${l} ${cy}Z`;
}

/**
 * La calotte : le dessus du crane, avec la ligne du front a `ligne` et les
 * pattes jusqu'a `bas`. `m` : epaisseur des cheveux autour du crane.
 */
export function calotte(g, { m = 1, ligne = g.cy - 6.8, bas = g.cy + 1.5 } = {}) {
  const { cy, rx, ry } = g;
  const [l, r] = [60 - rx, 60 + rx];
  return (
    `M${l - m} ${cy}A${rx + m} ${ry + m} 0 0 1 ${r + m} ${cy}L${r + m - 0.3} ${bas}L${r - 1.3} ${bas}` +
    `C${r - 1.6} ${cy - 4} 65.5 ${ligne} 60 ${ligne}C54.5 ${ligne} ${l + 1.6} ${cy - 4} ${l + 1.3} ${bas}L${l - m + 0.3} ${bas}Z`
  );
}

const BLANC = '#FBF8F2';
const PRUNELLE = '#24150E';

function Oeil({ x, y, px, py, ferme, rieur, cil, c }) {
  if (rieur) return <path d={`M${x - 1.8} ${y + 0.5}q1.8 -2.4 3.6 0`} stroke={PRUNELLE} strokeWidth="0.95" fill="none" strokeLinecap="round" />;
  if (ferme) return <path d={`M${x - 1.8} ${y}q1.8 1.5 3.6 0`} stroke={PRUNELLE} strokeWidth="0.85" fill="none" strokeLinecap="round" />;
  return (
    <>
      <ellipse cx={x} cy={y} rx="1.85" ry="1.6" fill={BLANC} />
      <ellipse cx={x + px} cy={y + 0.05 + py} rx="1.25" ry="1.45" fill={PRUNELLE} />
      <circle cx={x + px + 0.4} cy={y - 0.45 + py} r="0.42" fill="#fff" />
      <path d={`M${x - 2} ${y - 0.7}q2 -1.6 4 0`} stroke={c.ombre} strokeWidth="0.55" fill="none" />
      {cil ? <path d={`M${x + cil * 1.7} ${y - 0.9}l${cil * 0.9} -0.8`} stroke={PRUNELLE} strokeWidth="0.55" strokeLinecap="round" /> : null}
    </>
  );
}

/**
 * Le visage. `c` : { peau, ombre, levres, cheveux } ; `dx` : le regard (-1,
 * 0 ou 1) ; `expr` : doux, grand, parle, rit, mange, dort, attentif.
 */
export function Visage({ g, c, dx = 0, expr = 'doux', aine = false, f = false, barbe = false, lunettes = false, boucles = false }) {
  const { cy, rx } = g;
  const d = dx * 1.7;
  const y = cy + 1;
  const b = cy + 5.6;
  const X = (v) => v + d;
  const yeuxFermes = expr === 'dort';
  const rieur = expr === 'rit';
  const sourcil = expr === 'rit' || expr === 'parle' || expr === 'grand' ? -0.6 : 0;
  const py = expr === 'ecrit' ? 0.5 : 0;
  return (
    <>
      <ellipse cx={60 - rx + 0.3 + d * 0.25} cy={y + 0.6} rx="1.9" ry="2.7" fill={c.peau} />
      <ellipse cx={60 + rx - 0.3 + d * 0.25} cy={y + 0.6} rx="1.9" ry="2.7" fill={c.peau} />
      {boucles ? (
        <g fill="#E0A93C">
          <circle cx={60 - rx + 0.2} cy={y + 4} r="1.1" />
          <circle cx={60 + rx - 0.2} cy={y + 4} r="1.1" />
        </g>
      ) : null}
      <path d={contour(g)} fill={c.peau} />
      {/* L'ombre sous le menton et le reflet du front, pour le volume. */}
      <path d={`M${60 - rx + 1.5} ${cy + 4}Q60 ${cy + g.ry + 2} ${60 + rx - 1.5} ${cy + 4}Q60 ${cy + g.ry - 1} ${60 - rx + 1.5} ${cy + 4}Z`} fill={c.ombre} opacity="0.35" />
      <ellipse cx={X(57)} cy={cy - 6} rx="3.2" ry="1.4" fill="#fff" opacity="0.08" />

      <ellipse cx={X(53.6)} cy={y + 3.8} rx="2" ry="1.3" fill="#E0756A" opacity={rieur ? 0.32 : 0.2} />
      <ellipse cx={X(66.4)} cy={y + 3.8} rx="2" ry="1.3" fill="#E0756A" opacity={rieur ? 0.32 : 0.2} />

      {barbe ? (
        <path
          d={`M${60 - rx + 0.5} ${cy + 2}A${rx - 0.5} ${g.ry - 0.4} 0 0 0 ${60 + rx - 0.5} ${cy + 2}Q${X(65)} ${cy + 10} ${X(60)} ${cy + 8.6}Q${X(55)} ${cy + 10} ${60 - rx + 0.5} ${cy + 2}Z`}
          fill={c.cheveux}
          opacity="0.5"
        />
      ) : null}

      <path d={`M${X(54)} ${y - 3.3 + sourcil}q1.9 -1.1 3.8 -.1M${X(62.2)} ${y - 3.4 + sourcil}q1.9 -1 3.8 .1`} stroke={aine ? '#8F8A82' : c.cheveux} strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <Oeil x={X(56)} y={y} px={dx * 0.45} py={py} ferme={yeuxFermes} rieur={rieur} cil={f ? -1 : 0} c={c} />
      <Oeil x={X(64)} y={y} px={dx * 0.45} py={py} ferme={yeuxFermes} rieur={rieur} cil={f ? 1 : 0} c={c} />
      {aine ? <path d={`M${X(51.4)} ${y - 0.4}l-1 -.5M${X(51.4)} ${y + 0.8}l-1 .4M${X(68.6)} ${y - 0.4}l1 -.5M${X(68.6)} ${y + 0.8}l1 .4M${X(56.5)} ${cy - 7.2}q3.5 -.8 7 0`} stroke={c.ombre} strokeWidth="0.5" fill="none" strokeLinecap="round" /> : null}

      <path d={`M${X(59)} ${y + 2.4}q${1 + dx * 0.3} 1.3 2 0`} stroke={c.ombre} strokeWidth="0.9" fill="none" strokeLinecap="round" />
      {aine && !f ? <path d={`M${X(56.6)} ${b - 1.2}q3.4 -1.8 6.8 0q-3.4 .7 -6.8 0z`} fill="#D8D4CC" /> : null}
      <Bouche x={X(60)} b={b} expr={expr} c={c} />
      {lunettes ? (
        <g stroke="#2A2522" strokeWidth="0.75" fill="#fff" fillOpacity="0.12">
          <circle cx={X(56)} cy={y} r="2.9" />
          <circle cx={X(64)} cy={y} r="2.9" />
          <path d={`M${X(58.9)} ${y - 0.3}q1.1 -.8 2.2 0`} fill="none" />
        </g>
      ) : null}
    </>
  );
}

function Bouche({ x, b, expr, c }) {
  switch (expr) {
    case 'grand':
      return (
        <>
          <path d={`M${x - 3.7} ${b - 0.6}h7.4q-.5 4.2 -3.7 4.2t-3.7 -4.2z`} fill="#5B2320" />
          <path d={`M${x - 3.1} ${b - 0.4}h6.2q-.4 1.3 -3.1 1.3t-3.1 -1.3z`} fill={BLANC} />
        </>
      );
    case 'rit':
      return (
        <>
          <path d={`M${x - 4.2} ${b - 1}h8.4q-.4 5.4 -4.2 5.4t-4.2 -5.4z`} fill="#5B2320" />
          <path d={`M${x - 3.6} ${b - 0.8}h7.2q-.4 1.5 -3.6 1.5t-3.6 -1.5z`} fill={BLANC} />
          <path d={`M${x - 2.2} ${b + 3}q2.2 -1.4 4.4 0q-2.2 1.3 -4.4 0z`} fill="#C9615A" />
        </>
      );
    case 'parle':
      return (
        <>
          <ellipse cx={x} cy={b + 0.6} rx="2.3" ry="1.9" fill="#5B2320" />
          <path d={`M${x - 1.4} ${b + 1.8}q1.4 -.9 2.8 0`} fill="#C9615A" />
        </>
      );
    case 'mange':
      return (
        <>
          <path d={`M${x - 2.6} ${b + 0.4}q2.6 1.2 5.2 0`} stroke={c.levres} strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <circle cx={x + 5.3} cy={b - 0.6} r="2.2" fill={c.clair} opacity="0.8" />
        </>
      );
    case 'dort':
    case 'attentif':
      return <path d={`M${x - 2.4} ${b + 0.4}q2.4 1.1 4.8 0`} stroke={c.levres} strokeWidth="1.2" fill="none" strokeLinecap="round" />;
    default:
      return <path d={`M${x - 3.4} ${b}q3.4 2.6 6.8 0`} stroke={c.levres} strokeWidth="1.3" fill="none" strokeLinecap="round" />;
  }
}
