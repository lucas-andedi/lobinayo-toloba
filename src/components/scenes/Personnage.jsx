// Toloba. Le PERSONNAGE en pied d'une scene : un Congolais de tout age,
// habille selon le contrat (tenue, peau, coiffure), dans une des treize poses.
//
// Repere local : les pieds en (0, 0), la tete vers le haut (y negatif). Le
// corps est vu de face ; le regard (gauche, droite, face) tourne les traits du
// visage, la visiere et les pieds. Les bras sont calcules a partir de la
// position voulue de la main (deux segments, coude plie), ce qui permet a la
// scene de faire se rejoindre deux mains (serre-main).
//
// Aucune cle inconnue ne plante : age adulte, tenue chemise, peau brun,
// coiffure courts, pose debout par defaut.

/* eslint-disable react/no-unknown-property */

import { gabaritDe, tenueDe, teteDe, DefsTenue, Tete, Main, Chaussure, assombrir, eclaircir } from './corps';
import { Objet, infoObjet } from './imagier';
import { r1 } from './outils';

export const POSES = ['debout', 'salue', 'serre-main', 'parle', 'ecoute', 'assis', 'porte', 'montre', 'mange', 'court', 'ecrit', 'allonge', 'rit'];

const EXPRESSIONS = { salue: 'grand', 'serre-main': 'grand', parle: 'parle', rit: 'rit', mange: 'mange', ecoute: 'attentif', ecrit: 'ecrit' };

/** Ce qu'on porte sur la tete ; le reste se porte devant soi, a deux mains. */
const SUR_LA_TETE = new Set(['bassine', 'seau', 'bidon', 'marmite', 'banane-plantain', 'manioc', 'chikwangue', 'ananas', 'poisson-sale']);

const sensDe = (regard) => (regard === 'gauche' ? -1 : regard === 'droite' ? 1 : 0);

/** Deux segments (bras, avant-bras) de l'epaule S vers la main T. */
function ik(S, T, L1, L2, c, pref) {
  let [dx, dy] = [T[0] - S[0], T[1] - S[1]];
  let d = Math.hypot(dx, dy);
  const max = (L1 + L2) * 0.995;
  let H = T;
  if (d > max) {
    H = [S[0] + (dx * max) / d, S[1] + (dy * max) / d];
    d = max;
  }
  d = Math.max(d, Math.abs(L1 - L2) + 0.5);
  const a = Math.atan2(dy, dx);
  const b = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const e1 = [S[0] + L1 * Math.cos(a + b), S[1] + L1 * Math.sin(a + b)];
  const e2 = [S[0] + L1 * Math.cos(a - b), S[1] + L1 * Math.sin(a - b)];
  const note = (e) => (pref === 'bas' ? e[1] : c * e[0]);
  return { S, E: note(e1) >= note(e2) ? e1 : e2, H };
}

const pt = (p) => `${r1(p[0])} ${r1(p[1])}`;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Le point a la fraction f d'un bras (le long epaule-coude-main). */
function long(bras, f) {
  const l1 = Math.hypot(bras.E[0] - bras.S[0], bras.E[1] - bras.S[1]);
  const l2 = Math.hypot(bras.H[0] - bras.E[0], bras.H[1] - bras.E[1]);
  const x = f * (l1 + l2);
  return x <= l1 ? { pts: [bras.S, lerp(bras.S, bras.E, x / (l1 || 1))] } : { pts: [bras.S, bras.E, lerp(bras.E, bras.H, (x - l1) / (l2 || 1))] };
}

function Bras({ bras, G, t, c, id }) {
  const d = `M${pt(bras.S)}L${pt(bras.E)}L${pt(bras.H)}`;
  const m = t.manche;
  const f = m === 'longue' ? 0.88 : m === 'large' ? 0.72 : m === 'bouffante' ? 0.3 : 0.42;
  const w = r1(m === 'large' ? G.b * 2 : G.b + 2.4);
  const ds = `M${long(bras, f).pts.map(pt).join('L')}`;
  const wax = t.haut.wax;
  const couleur = t.haut.couleur;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={c.peau} strokeWidth={G.b} />
      <path d={ds} stroke={couleur} strokeWidth={w} />
      {wax ? <path d={ds} stroke={`url(#${id}w)`} strokeWidth={w} /> : null}
      {m === 'bouffante' ? <circle cx={r1(bras.S[0])} cy={r1(bras.S[1] + 2)} r={r1(G.b * 0.95)} fill={couleur} /> : null}
      {m === 'bouffante' && wax ? <circle cx={r1(bras.S[0])} cy={r1(bras.S[1] + 2)} r={r1(G.b * 0.95)} fill={`url(#${id}w)`} /> : null}
    </g>
  );
}

/** Les jambes : hanche h, genou k, cheville a, pour chaque cote c. */
function jambes(G, pose, s) {
  const hx = G.H * 0.5;
  const hy = G.hip + 6;
  if (pose === 'assis') {
    const y = hy * 0.48;
    return [-1, 1].map((c) => ({ c, h: [c * hx, y], k: [c * (hx + 3), y + 5], a: [c * (hx + 4.5), -6] }));
  }
  if (pose === 'court') {
    const v = s || 1;
    return [-1, 1].map((c) => (c === v
      ? { c, h: [c * hx, hy], k: [c * hx + v * 17, hy * 0.6], a: [c * hx + v * 9, -22] }
      : { c, h: [c * hx, hy], k: [c * hx - v * 5, hy * 0.47], a: [c * hx - v * 22, -9] }));
  }
  return [-1, 1].map((c) => ({ c, h: [c * hx, hy], k: [c * (hx + 0.5), hy * 0.5], a: [c * (hx + 1), -6] }));
}

/** Le pan qui tombe de la taille (jupe, pagne, robe, blouse, boubou). */
function pan(J, y, H, longueur) {
  const [L, R] = J;
  const ev = longueur === 'genou' ? 9 : 6;
  const ourlet = (j) => (longueur === 'genou' ? [j.k[0] + j.c * Math.max(ev, H * 0.75), j.k[1] + 9] : [j.a[0] + j.c * (ev + 1), j.a[1] - 7]);
  const pts = [[-H - 1, y], ourlet(L), ourlet(R), [H + 1, y]];
  if (longueur !== 'genou') {
    pts.splice(1, 0, [L.k[0] - ev - 2, L.k[1]]);
    pts.splice(4, 0, [R.k[0] + ev + 2, R.k[1]]);
  }
  return `M${pts.map(pt).join('L')}Z`;
}

/** Le detail du haut : col, boutons, cravate, echarpe du maillot, broderie. */
function Col({ G, t, c, id }) {
  const { sh, hip } = G;
  const h = t.haut;
  const fonce = assombrir(h.couleur, 0.22);
  switch (h.col) {
    case 'chemise':
      return (
        <g>
          <path d={`M0 ${sh + 9}V${hip + 6}`} stroke={fonce} strokeWidth="1" />
          {[18, 30, 42].map((y) => (sh + y < hip ? <circle key={y} cx="1.8" cy={sh + y} r="1" fill={fonce} /> : null))}
          <path d={`M-7.5 ${sh - 1.5}L0 ${sh + 8}L-1 ${sh - 0.5}ZM7.5 ${sh - 1.5}L0 ${sh + 8}L1 ${sh - 0.5}Z`} fill={eclaircir(h.couleur, 0.35)} stroke={fonce} strokeWidth="0.6" />
          {h.ecusson ? <path d={`M${-G.E + 6} ${sh + 15}h7v5.5q-3.5 2.5 -7 0z`} fill={MARINE_ECUSSON} /> : <path d={`M${-G.E + 5} ${sh + 15}h8v8h-8z`} fill="none" stroke={fonce} strokeWidth="0.8" />}
        </g>
      );
    case 'veste':
      return (
        <g>
          <path d={`M-6.5 ${sh}L0 ${sh + 26}L6.5 ${sh}Z`} fill="#F4F1E8" />
          <path d={`M-1.8 ${sh + 2.5}h3.6l1 15l-2.8 4l-2.8 -4z`} fill={h.cravate} />
          <path d={`M-7.5 ${sh}L0 ${sh + 27}L-4 ${sh + 27}M7.5 ${sh}L0 ${sh + 27}`} stroke={assombrir(h.couleur, 0.4)} strokeWidth="1.4" fill="none" />
          <circle cx="0" cy={sh + 33} r="1.2" fill={assombrir(h.couleur, 0.5)} />
        </g>
      );
    case 'blouse':
      return (
        <g>
          <path d={`M-6 ${sh}L0 ${sh + 20}L6 ${sh}Z`} fill={h.dessous} />
          <path d={`M-8 ${sh - 0.5}L0 ${sh + 21}V${-30}M8 ${sh - 0.5}L0 ${sh + 21}`} stroke="#C9CCD1" strokeWidth="1.2" fill="none" />
          <path d={`M${G.E - 13} ${sh + 18}h8v7h-8z`} fill="none" stroke="#C9CCD1" strokeWidth="1" />
          <path d={`M${G.E - 11} ${sh + 18}v-4`} stroke="#1E5AA8" strokeWidth="1.4" />
          {t.stetho ? (
            <g fill="none" stroke="#3B4148" strokeWidth="1.6">
              <path d={`M-7 ${sh}q-3 16 4 22M7 ${sh}q3 16 -4 22M-3 ${sh + 22}q3 4 6 0`} />
              <path d={`M0 ${sh + 24}q2 8 -3 12`} />
              <circle cx="-3.6" cy={sh + 37.5} r="2.4" fill="#B8BEC6" />
            </g>
          ) : null}
        </g>
      );
    case 'kaba':
      return <path d={`M-7 ${sh}Q0 ${sh + 7} 7 ${sh}`} stroke={h.wax ? t.wax.c2 : fonce} strokeWidth="1.8" fill="none" />;
    case 'maillot':
      return (
        <g>
          <path d={`M${-G.E + 2} ${sh + 30}L${G.E - 1} ${sh + 4}L${G.E - 1} ${sh + 14}L${-G.E + 2} ${sh + 40}Z`} fill="#C8102E" stroke="#F7D116" strokeWidth="1.6" />
          <path d={`M${-G.E + 8} ${sh + 9}l1.2 2.5 2.7.3-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.3z`} fill="#F7D116" />
          <path d={`M-6.5 ${sh}Q0 ${sh + 6} 6.5 ${sh}`} stroke="#F7D116" strokeWidth="1.8" fill="none" />
        </g>
      );
    case 'boubou':
      return (
        <g fill="none" stroke="#E0B54A" strokeWidth="1.5">
          <path d={`M-6.5 ${sh}L0 ${sh + 12}L6.5 ${sh}`} />
          <path d={`M-9 ${sh + 1}L0 ${sh + 17}L9 ${sh + 1}M0 ${sh + 17}V${sh + 40}`} strokeDasharray="2 1.6" />
          <path d={`M-4 ${sh + 24}h8M-5 ${sh + 31}h10`} strokeDasharray="1.5 1.5" />
        </g>
      );
    default:
      return <path d={`M-6.5 ${sh}Q0 ${sh + 6} 6.5 ${sh}`} stroke={fonce} strokeWidth="1.8" fill="none" />;
  }
}
const MARINE_ECUSSON = '#1F2F55';

/**
 * La geometrie utile a la scene : ou est la bouche (pour la pointe de la
 * bulle), le haut de la tete, la demi-largeur, l'allonge d'un bras tendu.
 */
export function geometrie(p) {
  const G = gabaritDe(p);
  const pose = POSES.includes(p?.pose) ? p.pose : 'debout';
  if (pose === 'allonge') return { G, bouche: [-G.h / 2 + 30, -34], haut: -70, largeur: G.h / 2 + 18, portee: 0 };
  const dz = pose === 'assis' ? (G.hip + 6) * 0.48 - (G.hip + 6) : 0;
  const haut = G.hc + dz - 11.5 * G.k - (p?.coiffure === 'afro' ? 10 : p?.coiffure === 'foulard' ? 16 : 0) - (pose === 'porte' && SUR_LA_TETE.has(p?.tient) ? 40 : 0);
  return {
    G,
    dz,
    bouche: [sensDe(p?.regard) * 3, G.hc + dz + 9.5 * G.k * 0.62],
    haut: pose === 'salue' ? Math.min(haut, G.sh + dz - G.L1 - G.L2 + 4) : haut,
    largeur: G.E + 18,
    epaule: G.sh + 6 + dz,
    portee: G.E + (G.L1 + G.L2) * 0.78,
  };
}

/**
 * Un personnage. `p` : l'objet du contrat ; (x, y) : la position de ses
 * pieds ; `id` : prefixe unique (motifs) ; `sens` force le regard (-1, 0, 1) ;
 * `cible` : ou poser la main tendue (serre-main), en coordonnees locales.
 */
export function Personnage({ p = {}, x = 0, y = 0, id = 'pp', sens, cible, echelle = 1 }) {
  const pose = POSES.includes(p.pose) ? p.pose : 'debout';
  const tr = `translate(${r1(x)} ${r1(y)})${echelle !== 1 ? ` scale(${echelle})` : ''}`;
  if (pose === 'allonge') {
    const G = gabaritDe(p);
    return (
      <g transform={tr}>
        <Couchage G={G} p={p} />
        <g transform={`translate(${G.h / 2} -26) rotate(-90)`}>
          <Corps p={p} pose="couche" s={0} id={id} />
        </g>
      </g>
    );
  }
  const s = sens ?? sensDe(p.regard);
  return (
    <g transform={tr}>
      <Corps p={p} pose={pose} s={s} id={id} cible={cible} />
    </g>
  );
}

/** La natte et l'oreiller sous un personnage allonge. */
function Couchage({ G }) {
  const l = G.h / 2;
  return (
    <g>
      <rect x={-l - 16} y="-10" width={2 * l + 30} height="10" rx="3" fill="#D9B26A" />
      <path d={`M${-l - 12} -5h${2 * l + 22}`} stroke="#B98F45" strokeWidth="1.5" strokeDasharray="5 4" />
      <ellipse cx={-l + 14} cy="-16" rx="22" ry="9" fill="#F4F1E8" />
    </g>
  );
}

function Corps({ p, pose, s, id, cible }) {
  const G = gabaritDe(p);
  const t = tenueDe(p);
  const tete = teteDe(p, t, id, s);
  const c = tete.c;
  const a = s || 1; // le cote du bras actif
  const A = G.L1 + G.L2;
  const J = jambes(G, pose, s);
  const dz = pose === 'assis' ? J[0].h[1] - (G.hip + 6) : 0;
  const sh = G.sh;
  const S = { [-1]: [-(G.E - 4), sh + 6], 1: [G.E - 4, sh + 6] };
  const headTop = G.hc - 11.5 * G.k - (p.coiffure === 'foulard' ? 12 : p.coiffure === 'afro' ? 8 : 0);
  const info = p.tient ? infoObjet(p.tient) : null;
  const surTete = pose === 'porte' && info && SUR_LA_TETE.has(p.tient);
  const devant = pose === 'porte' && info && !surTete && p.tient !== 'bebe';
  const dos = pose === 'porte' && p.tient === 'bebe';

  // Les mains : ou elles vont, quelle forme, laquelle tient l'objet.
  const bas = (cc) => [S[cc][0] + cc * 0.16 * A, S[cc][1] + 0.96 * A];
  const cibles = { [-1]: bas(-1), 1: bas(1) };
  const formes = { [-1]: 'poing', 1: 'poing' };
  const pref = { [-1]: 'dehors', 1: 'dehors' };
  let libre = a; // la main qui tient l'objet
  let incline = 0;
  const T = devant ? info.taille : surTete ? info.taille * 1.1 : 0;
  switch (pose) {
    case 'salue':
      cibles[a] = [S[a][0] + a * 0.4 * A, S[a][1] - 0.8 * A];
      formes[a] = 'ouverte';
      libre = -a;
      break;
    case 'parle':
      cibles[a] = [S[a][0] + a * 0.6 * A, S[a][1] + 0.46 * A];
      formes[a] = 'ouverte';
      pref[a] = 'bas';
      libre = -a;
      break;
    case 'montre':
      cibles[a] = [S[a][0] + a * 0.98 * A, S[a][1] - 0.14 * A];
      formes[a] = 'doigt';
      pref[a] = 'bas';
      libre = -a;
      break;
    case 'serre-main':
      cibles[a] = cible ?? [S[a][0] + a * 0.78 * A, S[a][1] + 0.5 * A];
      pref[a] = 'bas';
      libre = -a;
      break;
    case 'ecoute':
      cibles[-1] = [-2, G.hip - 6];
      cibles[1] = [2, G.hip - 6];
      incline = a * 6;
      break;
    case 'rit':
      cibles[-1] = [-G.H + 3, G.hip - 8];
      cibles[1] = [G.H - 3, G.hip - 8];
      incline = -a * 5;
      break;
    case 'assis':
      cibles[-1] = [J[0].k[0] - 1, J[0].k[1] - dz - 3];
      cibles[1] = [J[1].k[0] + 1, J[1].k[1] - dz - 3];
      break;
    case 'mange':
      cibles[a] = [a * 4, G.hc + 9.5 * G.k];
      pref[a] = 'bas';
      libre = -a;
      break;
    case 'ecrit':
      cibles[-a] = [-a * 5, sh + 0.62 * A];
      cibles[a] = [a * 7, sh + 0.55 * A];
      pref[a] = 'bas';
      libre = 0;
      break;
    case 'court':
      cibles[a] = [S[a][0] + a * 0.42 * A, S[a][1] + 0.42 * A];
      cibles[-a] = [S[-a][0] - a * 0.32 * A, S[-a][1] + 0.66 * A];
      pref[a] = 'bas';
      break;
    case 'porte':
      if (surTete) {
        cibles[-1] = [-T * 0.36, headTop - T * 0.16];
        cibles[1] = [T * 0.36, headTop - T * 0.16];
        libre = 0;
      } else if (devant) {
        cibles[-1] = [-T * 0.34, sh + 0.52 * A];
        cibles[1] = [T * 0.34, sh + 0.52 * A];
        libre = 0;
      }
      break;
    default:
  }
  const bras = { [-1]: ik(S[-1], cibles[-1], G.L1, G.L2, -1, pref[-1]), 1: ik(S[1], cibles[1], G.L1, G.L2, 1, pref[1]) };
  const expr = pose === 'couche' ? 'dort' : EXPRESSIONS[pose] ?? (p.bulle ? 'parle' : 'doux');
  const f = p.genre === 'f';
  const E = G.E;
  const Hh = G.H + 0.5;
  const yBas = G.hip + 8;
  const mid = (sh + yBas) / 2;
  const torse = f && t.haut.long === 'taille'
    ? `M${-E} ${sh + 7}Q${-E} ${sh} ${-E + 7} ${sh}H${E - 7}Q${E} ${sh} ${E} ${sh + 7}Q${E - 3} ${mid} ${Hh} ${yBas}H${-Hh}Q${-E + 3} ${mid} ${-E} ${sh + 7}Z`
    : `M${-E} ${sh + 7}Q${-E} ${sh} ${-E + 7} ${sh}H${E - 7}Q${E} ${sh} ${E} ${sh + 7}L${Hh} ${yBas}H${-Hh}Z`;
  const h = t.haut;
  const motifHaut = h.wax ? `${id}w` : h.motifRobe ? `${id}r` : null;
  const typeBas = t.bas.type;
  const hy = J[0].h[1];

  const tenu = (main) => {
    if (!info || libre === 0 || main !== libre || pose === 'porte') return null;
    const H = bras[main].H;
    return <Objet id={`${id}o`} cle={p.tient} x={H[0]} y={H[1] + (info.prise === 'anse' ? -2 : 4)} taille={info.taille} ancre={info.prise === 'anse' ? 'anse' : 'centre'} />;
  };
  const main = (cc) => {
    const H = bras[cc].H;
    return <Main key={cc} x={H[0]} y={H[1]} r={G.main} c={c} forme={formes[cc]} dir={cc} haut={pose === 'salue'} />;
  };

  return (
    <g>
      <DefsTenue id={id} t={t} k={G.k} corps={!!(h.wax || t.bas.wax || dos)} tete={p.coiffure === 'foulard'} />
      {pose === 'assis' ? <Tabouret y={hy + 3} H={G.H} /> : null}
      <g transform={dz ? `translate(0 ${r1(dz)})` : undefined}>
        <Tete tete={tete} x={0} y={G.hc} k={G.k} couche="dos" incline={incline} />
        {dos ? <BebeDos G={G} a={a} id={id} t={t} /> : null}
      </g>

      {/* Les jambes et le bas. */}
      <g fill="none" strokeLinejoin="round">
        {J.map((j) => (
          <path key={j.c} d={`M${pt(j.h)}L${pt(j.k)}L${pt(j.a)}`} stroke={typeBas === 'pantalon' ? t.bas.couleur : c.peau} strokeWidth={typeBas === 'pantalon' ? G.j + 1.5 : G.j} strokeLinecap={typeBas === 'pantalon' ? 'butt' : 'round'} />
        ))}
        {typeBas === 'pantalon' || typeBas === 'short' ? <rect x={-G.H} y={hy - 14} width={2 * G.H} height="17" rx="5" fill={t.bas.couleur} /> : null}
        {typeBas === 'short' ? J.map((j) => <path key={j.c} d={`M${pt(j.h)}L${pt(lerp(j.h, j.k, 0.8))}`} stroke={t.bas.couleur} strokeWidth={G.j + 3.5} />) : null}
      </g>
      {J.map((j) => <Chaussure key={j.c} x={j.a[0]} y={j.a[1]} s={pose === 'court' ? s || 1 : s} t={t} c={c} j={G.j} />)}
      {typeBas === 'jupe' || typeBas === 'longue' ? (
        <>
          <path d={pan(J, hy - 8, G.H, typeBas === 'jupe' ? 'genou' : 'cheville')} fill={t.bas.couleur} stroke={t.bas.couleur} strokeWidth="2" strokeLinejoin="round" />
          {t.bas.wax ? <path d={pan(J, hy - 8, G.H, typeBas === 'jupe' ? 'genou' : 'cheville')} fill={`url(#${id}w)`} /> : null}
          {t.bas.wax ? <path d={`M${-G.H} ${hy - 4}L${G.H * 0.6} ${J[1].a[1] - 10}`} stroke={assombrir(t.bas.couleur, 0.3)} strokeWidth="1.2" fill="none" opacity="0.6" /> : null}
        </>
      ) : null}
      {h.long !== 'taille' ? (
        <>
          <path d={pan(J, hy - 22, G.H + (h.col === 'boubou' ? 1.5 : -2.5), h.long)} fill={h.couleur} stroke={h.couleur} strokeWidth="2" strokeLinejoin="round" />
          {motifHaut ? <path d={pan(J, hy - 22, G.H + (h.col === 'boubou' ? 1.5 : -2.5), h.long)} fill={`url(#${motifHaut})`} stroke={`url(#${motifHaut})`} strokeWidth="2" /> : null}
          {h.col === 'blouse' ? <path d={`M0 ${hy}V${J[0].k[1] + 6}`} stroke="#C9CCD1" strokeWidth="1.2" /> : null}
          {h.col === 'boubou' ? <path d={pan(J, hy - 8, G.H + 4, h.long)} fill="none" stroke="#E0B54A" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.7" /> : null}
        </>
      ) : null}

      <g transform={dz ? `translate(0 ${r1(dz)})` : undefined}>
        {/* Le cou, le torse, le col. */}
        <rect x={r1(-G.k * 3.6)} y={r1(G.hc + 8 * G.k)} width={r1(G.k * 7.2)} height={r1(sh - G.hc - 8 * G.k + 6)} fill={c.peau} />
        <rect x={r1(-G.k * 3.6)} y={r1(G.hc + 8 * G.k)} width={r1(G.k * 7.2)} height={r1(G.k * 4)} fill={c.ombre} opacity="0.6" />
        <path d={torse} fill={h.couleur} />
        {motifHaut ? <path d={torse} fill={`url(#${motifHaut})`} /> : null}
        {h.long === 'taille' && h.col !== 'kaba' ? <path d={`M${-E + 3} ${yBas - 4}H${E - 3}`} stroke="#000" strokeOpacity="0.07" strokeWidth="5" /> : null}
        {h.col === 'rond' && h.long === 'genou' ? <path d={`M${-G.H} ${G.hip - 4}H${G.H}`} stroke={assombrir(h.couleur, 0.25)} strokeWidth="3" /> : null}
        {h.col === 'kaba' ? (
          <>
            <path d={`M${-Hh + 1} ${G.hip - 2}H${Hh - 1}L${Hh + 6} ${G.hip + 14}Q0 ${G.hip + 19} ${-Hh - 6} ${G.hip + 14}Z`} fill={h.couleur} />
            <path d={`M${-Hh + 1} ${G.hip - 2}H${Hh - 1}L${Hh + 6} ${G.hip + 14}Q0 ${G.hip + 19} ${-Hh - 6} ${G.hip + 14}Z`} fill={`url(#${id}w)`} />
            <path d={`M${-Hh - 6} ${G.hip + 14}Q0 ${G.hip + 19} ${Hh + 6} ${G.hip + 14}M${-Hh + 1} ${G.hip - 2}H${Hh - 1}`} stroke={t.wax.c2} strokeWidth="2" fill="none" />
          </>
        ) : null}
        <Col G={G} t={t} c={c} id={id} />
        {dos ? <path d={`M${-a * (E - 2)} ${sh + 2}L${a * (G.H + 1)} ${G.hip - 2}`} stroke={t.wax.fond} strokeWidth="7" /> : null}

        {/* Les bras, l'objet tenu, les mains. */}
        <Bras bras={bras[-1]} G={G} t={t} c={c} id={id} />
        <Bras bras={bras[1]} G={G} t={t} c={c} id={id} />
        {tenu(-1)}
        {tenu(1)}
        {devant ? <Objet id={`${id}o`} cle={p.tient} x={0} y={sh + 0.5 * A} taille={T} ancre="centre" /> : null}
        {pose === 'ecrit' ? (
          <>
            <Objet cle={p.tient === 'livre' ? 'livre' : 'cahier'} x={-a * 5} y={sh + 0.56 * A} taille={G.k * 17} ancre="centre" />
            <path d={`M${a * 7} ${sh + 0.55 * A}l${-a * 7} ${-8}`} stroke="#1E5AA8" strokeWidth="2.2" strokeLinecap="round" />
          </>
        ) : null}
        {pose === 'mange' ? <circle cx={a * 4} cy={G.hc + 9.5 * G.k - 4} r={G.main * 0.8} fill="#F1E6C8" /> : null}
        {main(-1)}
        {main(1)}

        <Tete tete={tete} x={0} y={G.hc} k={G.k} couche="face" dx={s} expr={expr} incline={incline} />
        {surTete ? (
          <>
            <ellipse cx="0" cy={headTop + 1} rx={G.k * 7} ry={G.k * 2.2} fill={t.wax.fond} />
            <Objet id={`${id}o`} cle={p.tient} x={0} y={headTop + 2} taille={T} ancre="base" />
            {main(-1)}
            {main(1)}
          </>
        ) : null}
      </g>
    </g>
  );
}

/** Le petit tabouret de bois sous un personnage assis. */
function Tabouret({ y, H }) {
  const l = H + 9;
  return (
    <g>
      <path d={`M${-l + 4} ${y}L${-l + 1} 0M${l - 4} ${y}L${l - 1} 0`} stroke="#7A4A26" strokeWidth="4.5" strokeLinecap="round" />
      <rect x={-l} y={y - 3} width={2 * l} height="7" rx="2.5" fill="#9C6234" />
    </g>
  );
}

/** Le bebe porte au dos dans un pagne, a la congolaise. */
function BebeDos({ G, a, id, t }) {
  const x = -a * (G.E + 1);
  const y = G.sh + 4;
  return (
    <g>
      <ellipse cx={x - a * 2} cy={y + 24} rx="15" ry="22" fill={t.wax.fond} />
      <ellipse cx={x - a * 2} cy={y + 24} rx="15" ry="22" fill={`url(#${id}w)`} />
      <circle cx={x - a * 3} cy={y - 6} r="10" fill="#653B23" />
      <path d={`M${x - a * 3 - 9} ${y - 9}a9.5 9.5 0 0 1 19 0q-9 -4 -19 0z`} fill="#17110D" />
      <circle cx={x - a * 0.5} cy={y - 5} r="1.2" fill="#24150E" />
      <path d={`M${x - a * 1.5} ${y - 1}q1.5 1 3 0`} stroke="#3A1E12" strokeWidth="0.9" fill="none" />
    </g>
  );
}
