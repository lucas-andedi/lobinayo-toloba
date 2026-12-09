// Toloba. Les BULLES de parole : texte de 20 unites (lisible sur telephone),
// retour a la ligne automatique, pointe vers la tete de celui qui parle. La
// mise en place evite que deux bulles se chevauchent.

/* eslint-disable react/no-unknown-property */

import { ENCRE } from './outils';

const TAILLE = 20;
const INTERLIGNE = 25;
const MARGE_X = 16;
const MARGE_Y = 11;
const LARGEUR_MAX = 230;

/** Largeur approchee d'un texte en Lexend demi-gras (sans mesurer le DOM). */
export function largeurTexte(s) {
  let l = 0;
  for (const ch of s) {
    if (" il.,;:!'’|ìíîï".includes(ch)) l += 0.3;
    else if ('fjrtI()-'.includes(ch)) l += 0.42;
    else if ('mwMW'.includes(ch)) l += 0.86;
    else if (ch >= 'A' && ch <= 'Z') l += 0.68;
    else l += 0.58;
  }
  return l * TAILLE;
}

/** Coupe le texte en lignes d'au plus LARGEUR_MAX. */
export function couper(texte) {
  const mots = String(texte).trim().split(/\s+/);
  const lignes = [];
  let cour = '';
  for (const m of mots) {
    const essai = cour ? `${cour} ${m}` : m;
    if (cour && largeurTexte(essai) > LARGEUR_MAX) {
      lignes.push(cour);
      cour = m;
    } else cour = essai;
  }
  if (cour) lignes.push(cour);
  return lignes;
}

const chevauche = (a, b, m = 6) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m;

/**
 * Place les bulles. `orateurs` : [{ texte, tete: [x, y] (centre), haut (y du
 * sommet de la tete), r (rayon de la tete), sens }] ; `tetes` : toutes les
 * tetes de la scene (memes champs), que les bulles ne doivent pas cacher.
 * On essaie des positions de plus en plus eloignees de la tete de celui qui
 * parle, et on garde la plus proche qui ne gene ni une bulle ni un visage.
 */
export function placerBulles(orateurs, tetes = orateurs) {
  const obstacles = tetes.map((t) => ({ x: t.tete[0] - t.r - 2, y: t.haut, w: 2 * t.r + 4, h: t.tete[1] + t.r - t.haut }));
  const posees = [];
  for (const o of orateurs) {
    const lignes = couper(o.texte);
    const w = Math.max(...lignes.map(largeurTexte)) + 2 * MARGE_X;
    const h = lignes.length * INTERLIGNE + 2 * MARGE_Y - 4;
    const cx = o.tete[0] + (o.sens || 0) * 20;
    const yIdeal = o.haut - 22 - h;
    let meilleure = null;
    for (let dy = 0; dy <= 260; dy += 8) {
      for (const sens of [0, 1, -1]) {
        for (let dx = 0; dx <= 240; dx += 12) {
          if (sens === 0 && dx > 0) break;
          const x = Math.min(Math.max(cx - w / 2 + sens * dx, 6), 794 - w);
          const y = Math.max(yIdeal - dy, 4);
          const b = { x, y, w, h };
          const libre = !posees.some((p) => chevauche(p, b)) && !obstacles.some((t) => chevauche(t, b, 2));
          const cout = Math.abs(y - yIdeal) * 1.2 + Math.abs(x + w / 2 - cx);
          if (libre && (!meilleure || cout < meilleure.cout)) meilleure = { ...b, cout };
        }
      }
      if (meilleure && meilleure.cout <= dy * 1.2 + 1) break;
    }
    // Rien de libre (scene tres chargee) : au-dessus de la tete, au plus haut.
    const b = meilleure ?? { x: Math.min(Math.max(cx - w / 2, 6), 794 - w), y: Math.max(yIdeal, 4), w, h };
    posees.push({ x: b.x, y: b.y, w, h, lignes, o });
  }
  return posees;
}

/** Le chemin d'une bulle : un rectangle arrondi et sa pointe, d'un seul trait. */
function chemin(b, pointe) {
  const { x, y, w, h } = b;
  const r = 16;
  const [px, py] = pointe;
  const bx = Math.min(Math.max(px, x + r + 12), x + w - r - 12);
  const [b1, b2] = [bx - 10, bx + 10];
  return `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${b2}L${px} ${py}L${b1} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
}

const arr = (v) => Math.round(v * 10) / 10;

export function Bulles({ orateurs, tetes }) {
  const bulles = placerBulles(orateurs, tetes);
  return (
    <g>
      {bulles.map((b, i) => {
        const { o } = b;
        const cx = b.x + b.w / 2;
        // La pointe s'arrete au-dessus de la tete, cote bulle.
        const dx = Math.max(-o.r * 0.7, Math.min(o.r * 0.7, (cx - o.tete[0]) * 0.4));
        const pointe = [arr(o.tete[0] + dx), arr(Math.max(o.haut - 4, b.y + b.h + 12))];
        return (
          <g key={i}>
            <path d={chemin({ x: arr(b.x), y: arr(b.y), w: arr(b.w), h: arr(b.h) }, pointe)} fill="#FFFDF8" stroke={ENCRE} strokeWidth="2.5" strokeLinejoin="round" />
            <text x={arr(cx)} y={arr(b.y + MARGE_Y + TAILLE - 2)} textAnchor="middle" fontSize={TAILLE} fontWeight="600" fill={ENCRE} style={{ fontFamily: 'var(--font-display), system-ui, sans-serif' }}>
              {b.lignes.map((l, k) => (
                <tspan key={k} x={arr(cx)} dy={k ? INTERLIGNE : 0}>
                  {l}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </g>
  );
}
