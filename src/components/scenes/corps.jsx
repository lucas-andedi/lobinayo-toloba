// Toloba. Les PIECES communes des personnages : gabarits par age, tenues,
// tete (visage + coiffure), mains, chaussures. Servent au personnage en pied
// (Personnage.jsx) et aux portraits en buste de l'imagier (imagier/personnes).

/* eslint-disable react/no-unknown-property */

import { carnationDe, couleursCheveux, CHEVEUX_NOIRS, CHEVEUX_GRIS } from './avatar/apparence';
import { Visage, geometrieDe } from './avatar/visage';
import { coiffure } from './avatar/cheveux';
import { Motif, MOTIFS } from './avatar/motifs';
import { hacher, choisir, assombrir, eclaircir, r1 as r } from './outils';

/**
 * Les gabarits, pieds en (0, 0), y vers le haut negatif. h : taille ; k :
 * agrandissement de la tete (repere Magellan) ; sh : ligne des epaules ;
 * hip : la taille (ceinture) ; E/H : demi-largeurs epaules/hanches ;
 * L1/L2 : bras et avant-bras ; j/b : epaisseur des jambes et des bras.
 */
const GABARITS = {
  enfant: { h: 150, k: 1.55, sh: -111, hip: -66, E: 13.5, H: 11.5, L1: 26, L2: 25, j: 9.5, b: 8, main: 4.7 },
  ado: { h: 190, k: 1.6, sh: -150, hip: -93, E: 16.5, H: 13.5, L1: 31, L2: 31, j: 11, b: 9.2, main: 5.1 },
  adulte: { h: 220, k: 1.7, sh: -175, hip: -110, E: 19.5, H: 15.5, L1: 36, L2: 35, j: 12.5, b: 10.3, main: 5.6 },
  aine: { h: 212, k: 1.7, sh: -168, hip: -105, E: 19, H: 16, L1: 35, L2: 34, j: 12.5, b: 10.3, main: 5.6 },
};

export const AGES = Object.keys(GABARITS);

export function gabaritDe(p) {
  const base = GABARITS[p?.age] || GABARITS.adulte;
  const f = p?.genre === 'f';
  const graine = hacher(p?.nom);
  const adulte = p?.age === 'adulte' || p?.age === 'aine';
  // Quelques adultes plus forts : les silhouettes varient d'une scene a l'autre.
  const fort = adulte && graine % 3 === 0 ? 2.5 : 0;
  return {
    ...base,
    E: base.E + (f ? -1.5 : 0.5) + fort,
    H: base.H + (f ? 2 : 0) + fort * 1.2,
    hc: -base.h + 11.5 * base.k, // centre de la tete
  };
}

/* ------------------------------------------------------------------ */
/* Les tenues                                                          */
/* ------------------------------------------------------------------ */

export const WAX = [
  ['#E0A93C', '#C8553D', '#0C2A3A'],
  ['#2E9C86', '#F2C14E', '#8C3620'],
  ['#7A3E9D', '#F4A259', '#FFF4D6'],
  ['#C8553D', '#F6E7C1', '#1E4456'],
  ['#1E5AA8', '#F2B544', '#E85D3A'],
  ['#0F7C6C', '#E85D3A', '#FCE4A8'],
  ['#D94F6B', '#FFD166', '#2A1E5C'],
  ['#F2B544', '#2E7D4F', '#C8553D'],
];
const CHEMISES = ['#8EC5E8', '#F4F1E8', '#E8B355', '#5BB6A4', '#D97B55', '#B8C9E8', '#F2D7A6'];
const TSHIRTS = ['#C85A37', '#2E9C86', '#E0A93C', '#3E7CB1', '#7A4E9D', '#D94F6B', '#4FA36B'];
const PANTALONS = ['#2F3B4C', '#5A4A3A', '#3B4F6B', '#6B5B45', '#22303C'];
const ROBES = ['#D94F6B', '#E0A93C', '#2E9C86', '#7A4E9D', '#C85A37', '#3E7CB1'];
const COSTUMES = ['#22303C', '#3B3F52', '#4A3A2E', '#1E4456'];
const BOUBOUS = ['#2A6F97', '#8C3620', '#F4F1E8', '#0F7C6C', '#6B3FA0', '#E0A93C'];
const CASQUETTES = ['#C8553D', '#1E5AA8', '#2E9C86', '#E0A93C', '#22303C'];
export const MARINE = '#1F2F55';

export const TENUES = ['pagne', 'robe', 'chemise', 'tshirt', 'uniforme', 'blouse', 'costume', 'sport', 'boubou'];

/**
 * La tenue complete d'un personnage, tiree de sa cle et de son prenom (le
 * meme prenom garde la meme tenue). Cle inconnue : chemise.
 *   haut : { couleur, col, wax?, long ('taille' | 'genou' | 'cheville') }
 *   bas : { type ('pantalon' | 'short' | 'jupe' | 'longue' | 'aucun'), couleur, wax? }
 *   manche : 'courte' | 'longue' | 'large' | 'bouffante'
 */
export function tenueDe(p) {
  const g = hacher(`${p?.nom}|${p?.tenue}`);
  const f = p?.genre === 'f';
  const enfant = p?.age === 'enfant';
  const wax = choisir(WAX, g);
  const motif = choisir(MOTIFS, g, 4);
  const pantalon = choisir(PANTALONS, g, 7);
  const t = {
    wax: { fond: wax[0], c1: wax[1], c2: wax[2], motif },
    chaussures: { type: 'chaussures', couleur: '#3B2A20' },
    manche: 'courte',
  };
  switch (TENUES.includes(p?.tenue) ? p.tenue : 'chemise') {
    case 'pagne':
      if (f) {
        t.haut = { couleur: wax[0], wax: true, col: 'kaba', long: 'taille' };
        t.bas = { type: enfant ? 'jupe' : 'longue', couleur: wax[0], wax: true };
        t.manche = 'bouffante';
        t.chaussures = { type: 'sandales', couleur: '#8C3620' };
      } else {
        t.haut = { couleur: wax[0], wax: true, col: 'chemise', long: 'taille' };
        t.bas = { type: enfant ? 'short' : 'pantalon', couleur: pantalon };
      }
      break;
    case 'robe':
      if (f) {
        const c = choisir(ROBES, g, 2);
        t.haut = { couleur: c, col: 'rond', long: 'genou', motifRobe: true };
        t.bas = { type: 'aucun' };
        t.chaussures = { type: 'sandales', couleur: '#C8553D' };
      } else {
        t.haut = { couleur: choisir(BOUBOUS, g, 2), col: 'boubou', long: 'cheville' };
        t.bas = { type: 'pantalon', couleur: choisir(BOUBOUS, g, 2) };
        t.manche = 'large';
      }
      break;
    case 'tshirt': {
      t.haut = { couleur: choisir(TSHIRTS, g, 2), col: 'rond', long: 'taille' };
      if (f) t.bas = enfant || g % 2 ? { type: 'jupe', couleur: choisir(['#3F5F8A', '#22303C', '#7A3E9D'], g, 5) } : { type: 'pantalon', couleur: '#3F5F8A' };
      else t.bas = enfant ? { type: 'short', couleur: choisir(['#3F5F8A', '#6B5B45', '#22303C'], g, 5) } : { type: 'pantalon', couleur: '#3F5F8A' };
      t.chaussures = { type: 'baskets', couleur: '#F4F1E8', bande: choisir(['#C85A37', '#1E5AA8', '#2E9C86'], g, 6) };
      break;
    }
    case 'uniforme':
      t.haut = { couleur: '#F7F5EF', col: 'chemise', long: 'taille', ecusson: true };
      t.bas = { type: f ? 'jupe' : enfant ? 'short' : 'pantalon', couleur: MARINE };
      t.chaussures = { type: 'chaussures', couleur: '#1A1410' };
      break;
    case 'blouse':
      t.haut = { couleur: '#FBFBF7', col: 'blouse', long: 'genou', dessous: f ? '#9CC9E0' : '#8EC5E8' };
      t.bas = { type: 'pantalon', couleur: f ? '#3B4F6B' : pantalon };
      t.manche = 'longue';
      t.stetho = !enfant;
      t.chaussures = { type: 'chaussures', couleur: '#F4F1E8' };
      break;
    case 'costume': {
      const c = choisir(COSTUMES, g, 2);
      t.haut = { couleur: c, col: 'veste', long: 'taille', cravate: choisir(['#A3262F', '#C98F26', '#2E6F9E'], g, 5) };
      t.bas = { type: f ? 'jupe' : 'pantalon', couleur: c };
      t.manche = 'longue';
      t.chaussures = { type: 'chaussures', couleur: '#17110D' };
      break;
    }
    case 'sport':
      // Le maillot des Leopards : bleu ciel, l'echarpe rouge bordee de jaune.
      t.haut = { couleur: '#3BA4E0', col: 'maillot', long: 'taille' };
      t.bas = { type: 'short', couleur: g % 2 ? '#F4F1E8' : '#1E5AA8' };
      t.chaussures = { type: 'baskets', couleur: '#F4F1E8', bande: '#C8102E', chaussettes: '#F2C14E' };
      break;
    case 'boubou': {
      const c = choisir(BOUBOUS, g, 2);
      t.haut = { couleur: c, col: 'boubou', long: 'cheville' };
      t.bas = { type: f ? 'aucun' : 'pantalon', couleur: c };
      t.manche = 'large';
      t.chaussures = { type: 'sandales', couleur: '#5A3A22' };
      break;
    }
    default: {
      t.haut = { couleur: choisir(CHEMISES, g, 2), col: 'chemise', long: 'taille' };
      t.bas = f ? { type: 'jupe', couleur: choisir(['#22303C', '#7A3E9D', '#8C3620', '#3B4F6B'], g, 5) } : { type: enfant ? 'short' : 'pantalon', couleur: pantalon };
    }
  }
  // Une teinte imposee (l'uniforme d'un policier, dans l'imagier).
  if (p?.teinte) t.haut = { ...t.haut, couleur: p.teinte };
  return t;
}

/** Les motifs d'un personnage (pagne du corps, et pour la tete a son echelle). */
export function DefsTenue({ id, t, k, corps = true, tete = true }) {
  const w = t.wax;
  if (!corps && !tete && !t.haut?.motifRobe) return null;
  return (
    <defs>
      {corps ? <Motif id={`${id}w`} motif={w.motif} c1={w.c1} c2={w.c2} /> : null}
      {tete ? <Motif id={`${id}t`} motif={w.motif} c1={w.c1} c2={w.c2} echelle={Math.round((70 / k)) / 100} /> : null}
      {t.haut?.motifRobe ? (
        <pattern id={`${id}r`} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.6" fill="#fff" opacity="0.55" />
          <circle cx="9" cy="9" r="1.6" fill="#fff" opacity="0.55" />
        </pattern>
      ) : null}
    </defs>
  );
}

/* ------------------------------------------------------------------ */
/* La tete                                                             */
/* ------------------------------------------------------------------ */

/** Tout ce qu'il faut pour dessiner la tete d'un personnage. */
export function teteDe(p, t, id, sens = 0) {
  const c0 = carnationDe(p?.peau);
  const g = geometrieDe(hacher(p?.nom) % 2 ? 'ovale' : 'rond');
  const aine = p?.age === 'aine';
  const gris = aine || p?.coiffure === 'gris';
  const cheveux = gris ? CHEVEUX_GRIS : CHEVEUX_NOIRS;
  const ch = couleursCheveux(cheveux);
  const graine = hacher(p?.nom);
  const wax = t.wax;
  const c = {
    ...c0,
    ...ch,
    tissu: wax.fond,
    tissuOmbre: assombrir(wax.fond, 0.35),
    motif: `${id}t`,
    casquette: choisir(CASQUETTES, graine, 3),
    casquetteOmbre: assombrir(choisir(CASQUETTES, graine, 3), 0.3),
    sens,
  };
  const cle = p?.coiffure === 'gris' ? 'gris' : p?.coiffure;
  const coif = coiffure(aine && (cle === 'courts' || !cle) ? 'gris' : cle, g, c);
  const f = p?.genre === 'f';
  return {
    g,
    c,
    coif,
    aine,
    f,
    barbe: !f && p?.age === 'adulte' && graine % 4 === 1,
    lunettes: (aine && graine % 2 === 0) || ((p?.tenue === 'costume' || p?.tenue === 'blouse') && graine % 3 === 2 && p?.age !== 'enfant'),
  };
}

/** La tete posee en (x, y) (centre), agrandie de k. `couche` : dos ou face. */
export function Tete({ tete, x, y, k, couche, dx = 0, expr = 'doux', incline = 0 }) {
  const tr = `translate(${r(x)} ${r(y)})${incline ? ` rotate(${incline})` : ''} scale(${k}) translate(-60 -52)`;
  if (couche === 'dos') return tete.coif.dos ? <g transform={tr}>{tete.coif.dos}</g> : null;
  return (
    <g transform={tr}>
      <Visage g={tete.g} c={tete.c} dx={dx} expr={expr} aine={tete.aine} f={tete.f} barbe={tete.barbe} lunettes={tete.lunettes} boucles={tete.f} />
      {tete.coif.dessus}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Mains et pieds                                                      */
/* ------------------------------------------------------------------ */

/**
 * Une main en (x, y). forme : poing, ouverte (paume vers l'avant), doigt
 * (index tendu vers `dir`, -1 ou 1).
 */
const r1h = (v) => Math.round(v * 10) / 10;

export function Main({ x, y, r, c, forme = 'poing', dir = 1, haut = false }) {
  if (forme === 'ouverte') {
    const ay = haut ? -1 : 1;
    r = Math.round(r * 13) / 10;
    x = Math.round(x * 10) / 10;
    y = Math.round(y * 10) / 10;
    const doigts = [-36, -12, 12, 36].map((a, i) => {
      const t = (a * Math.PI) / 180;
      const l = r * (i === 0 || i === 3 ? 1.35 : 1.6);
      const x0 = x + Math.sin(t) * r * 0.55;
      return `M${x0.toFixed(1)} ${(y - ay * r * 0.3).toFixed(1)}l${(Math.sin(t) * l).toFixed(1)} ${(-ay * Math.cos(t) * l).toFixed(1)}`;
    });
    return (
      <g>
        <path d={doigts.join('')} stroke={c.peau} strokeWidth={(r * 0.4).toFixed(1)} strokeLinecap="round" />
        <ellipse cx={x} cy={y} rx={Math.round(r * 9.5) / 10} ry={Math.round(r * 10.5) / 10} fill={c.peau} />
        <path d={`M${(x + dir * r * 0.6).toFixed(1)} ${(y + ay * r * 0.3).toFixed(1)}l${(dir * r * 0.9).toFixed(1)} ${(-ay * r * 0.55).toFixed(1)}`} stroke={c.peau} strokeWidth={(r * 0.5).toFixed(1)} strokeLinecap="round" />
      </g>
    );
  }
  if (forme === 'doigt') {
    return (
      <g>
        <circle cx={r1h(x)} cy={r1h(y)} r={r} fill={c.peau} />
        <path d={`M${r1h(x + dir * r * 0.5)} ${r1h(y - r * 0.3)}h${r1h(dir * r * 1.4)}`} stroke={c.peau} strokeWidth={r1h(r * 0.55)} strokeLinecap="round" />
      </g>
    );
  }
  return <circle cx={Math.round(x * 10) / 10} cy={Math.round(y * 10) / 10} r={r} fill={c.peau} />;
}

/** Une chaussure (ou une sandale) dont la cheville est en (x, y). */
export function Chaussure({ x: x0, y: y0, s, t, c, j }) {
  const w = Math.round(j * 7.5) / 10;
  const dx = Math.round(s * w * 3.5) / 10;
  const [x, y] = [Math.round(x0 * 10) / 10, Math.round(y0 * 10) / 10];
  const ch = t.chaussures;
  if (ch.type === 'sandales') {
    return (
      <g>
        <ellipse cx={r(x + dx)} cy={r(y + 2)} rx={w} ry={r(j * 0.36)} fill={c.peau} />
        <path d={`M${r(x + dx - w)} ${r(y + 4.4)}h${r(2 * w)}`} stroke={ch.couleur} strokeWidth="2.4" strokeLinecap="round" />
        <path d={`M${r(x + dx - w * 0.6)} ${r(y + 0.6)}q${r(w * 0.6)} 2.4 ${r(w * 1.2)} 0`} stroke={ch.couleur} strokeWidth="2.2" fill="none" />
      </g>
    );
  }
  return (
    <g>
      {ch.chaussettes ? <path d={`M${x} ${y - j * 1.6}V${y}`} stroke={ch.chaussettes} strokeWidth={j * 0.95} /> : null}
      <path d={`M${r(x + dx - w)} ${r(y + 4)}q0 -${r(j * 0.7)} ${w} -${r(j * 0.7)}q${w} 0 ${w} ${r(j * 0.7)}z`} fill={ch.couleur} />
      <path d={`M${r(x + dx - w - 0.4)} ${r(y + 4)}h${r(2 * w + 0.8)}`} stroke={ch.type === 'baskets' ? '#C9C4BA' : assombrir(ch.couleur, 0.4)} strokeWidth="2" strokeLinecap="round" />
      {ch.bande ? <path d={`M${r(x + dx - w * 0.5)} ${r(y + 0.8)}l${w} -1.4`} stroke={ch.bande} strokeWidth="1.6" strokeLinecap="round" /> : null}
    </g>
  );
}

export { eclaircir, assombrir };
