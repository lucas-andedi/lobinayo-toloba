// Toloba. La SCENE qui ouvre une lecon, dessinee a partir de l'objet `scene`
// du contrat (src/lib/langues/SCENES.md) : le decor, le moment, le paysage au
// loin, les personnages de gauche a droite, leurs bulles, les objets poses.
//
// Rendu cote serveur, sans etat. Une cle inconnue ne plante jamais : decor
// « parcelle », moment « matin », paysage « aucun », personnage par defaut.

/* eslint-disable react/no-unknown-property */

import { useId } from 'react';

import { DECORS } from './decors';
import { DefsCiel, momentDe } from './decors/ciel';
import { DefsDecor } from './decors/elements';
import { PAYSAGES } from './decors/paysages';
import { Personnage, geometrie } from './Personnage';
import { Bulles } from './Bulle';
import { Objet, infoObjet } from './imagier';

/** La ligne des pieds des personnages, et leur agrandissement dans la scene. */
export const SOL = 420;
export const ECHELLE = 1.15;

/** La couleur du sol : terre ocre, terre rouge du Kasai, sable de la rive. */
const TERRES = {
  ocre: ['#DDBF8E', '#D2AF78', '#B89462'],
  rouge: ['#CF7A46', '#C06A3C', '#9A4E2C'],
  sable: ['#E6D0A2', '#DCC28E', '#C2A472'],
  herbe: ['#B9C27A', '#A9B36A', '#8C9650'],
};

function terreDe(decor, paysage) {
  if (paysage === 'terre-rouge') return TERRES.rouge;
  if (decor === 'fleuve') return TERRES.sable;
  if (decor === 'champ' || decor === 'terrain-foot') return paysage === 'savane' ? TERRES.herbe : TERRES.ocre;
  return TERRES.ocre;
}

const sensDe = (regard) => (regard === 'gauche' ? -1 : regard === 'droite' ? 1 : 0);

/**
 * Place les personnages : x de chacun, sens du regard, et pour ceux qui se
 * serrent la main, le point ou leurs mains se rejoignent.
 */
export function placer(persos) {
  const n = persos.length;
  const geos = persos.map((p) => geometrie(p));
  const sens = persos.map((p, i) => {
    if (p.pose === 'serre-main' && n > 1) {
      const droite = i + 1 < n && (persos[i + 1].pose === 'serre-main' || i === 0);
      return droite ? 1 : -1;
    }
    if (p.regard) return sensDe(p.regard);
    // Sans regard donne : vers le groupe.
    return n === 1 ? 0 : i < (n - 1) / 2 ? 1 : -1;
  });
  const paire = (i) => persos[i].pose === 'serre-main' && persos[i + 1]?.pose === 'serre-main' && sens[i] === 1 && sens[i + 1] === -1;
  const ecarts = [];
  for (let i = 0; i + 1 < n; i += 1) {
    if (paire(i)) ecarts.push((geos[i].portee + geos[i + 1].portee) * 0.86 * ECHELLE);
    else ecarts.push(Math.max(160, (geos[i].largeur + geos[i + 1].largeur) * ECHELLE + 80));
  }
  let total = ecarts.reduce((s, e) => s + e, 0);
  const max = 600;
  if (total > max) {
    const souple = ecarts.reduce((s, e, i) => s + (paire(i) ? 0 : e), 0);
    const k = Math.max(0.55, (max - (total - souple)) / souple);
    ecarts.forEach((e, i) => {
      if (!paire(i)) ecarts[i] = e * k;
    });
    total = ecarts.reduce((s, e) => s + e, 0);
  }
  const xs = [400 - total / 2];
  ecarts.forEach((e) => xs.push(xs[xs.length - 1] + e));
  const cibles = persos.map(() => null);
  for (let i = 0; i + 1 < n; i += 1) {
    if (!paire(i)) continue;
    const [a, b] = [geos[i], geos[i + 1]];
    const mx = (xs[i] + xs[i + 1]) / 2;
    const my = ((a.epaule + 0.5 * (a.G.L1 + a.G.L2)) + (b.epaule + 0.5 * (b.G.L1 + b.G.L2))) / 2;
    cibles[i] = [(mx - xs[i]) / ECHELLE, my];
    cibles[i + 1] = [(mx - xs[i + 1]) / ECHELLE, my];
  }
  return persos.map((p, i) => ({ p, x: xs[i], sens: sens[i], cible: cibles[i], geo: geos[i] }));
}

/** Place les objets poses : les grands au second plan, les petits devant. */
function placerObjets(objets, places) {
  const pris = places.map(({ x, geo }) => [x - geo.largeur * ECHELLE - 6, x + geo.largeur * ECHELLE + 6]);
  const libres = [];
  const bornes = [20, ...pris.flat().sort((a, b) => a - b), 780];
  for (let i = 0; i < bornes.length; i += 2) if (bornes[i + 1] - bornes[i] > 10) libres.push([bornes[i], bornes[i + 1]]);
  const out = [];
  objets.forEach((cle, k) => {
    const info = infoObjet(cle);
    if (info.sol >= 120) {
      // Au second plan, derriere les personnages, a gauche puis a droite.
      const taille = Math.min(info.sol * 0.8, 230);
      out.push({ cle, x: k % 2 ? 790 - taille / 2 : 10 + taille / 2, y: SOL - 70, taille, fond: true });
      return;
    }
    const taille = Math.max(34, Math.min(info.sol * 1.1, 96));
    libres.sort((a, b) => b[1] - b[0] - (a[1] - a[0]));
    const g = libres[0];
    if (g && g[1] - g[0] >= taille * 0.7) {
      const x = (g[0] + g[1]) / 2;
      out.push({ cle, x, y: SOL + 14, taille });
      libres[0] = [g[0], x - taille / 2];
      libres.push([x + taille / 2, g[1]]);
    } else out.push({ cle, x: k % 2 ? 760 : 40, y: SOL + 24, taille: taille * 0.8 });
  });
  return out;
}

/**
 * Scene vivante (facultatif, rendu client) : `onPersonnage(i)` rend chaque personnage touchable,
 * `parle` (indice) l'anime pendant qu'il parle, `bulles` (tableau par indice) remplace les bulles du contrat.
 */
export function Scene({ scene, className, titre, parle = null, onPersonnage = null, bulles = null }) {
  const sid = `s${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const sc = scene || {};
  const decor = DECORS[sc.decor] || DECORS.parcelle;
  const m0 = momentDe(sc.moment);
  // Dans une piece eclairee, la nuit est plus douce et plus chaude.
  const m = decor.interieur && m0.nuit ? { ...m0, voile: ['#1B1F45', 0.2], voilePerso: ['#1B1F45', 0.1] } : m0;
  const paysage = PAYSAGES.includes(sc.paysage) ? sc.paysage : 'aucun';
  const ctx = { ids: sid, m, paysage, terre: terreDe(sc.decor, paysage) };
  const persos = (Array.isArray(sc.personnages) ? sc.personnages : []).filter(Boolean).slice(0, 4);
  const places = placer(persos);
  const objets = placerObjets((Array.isArray(sc.objets) ? sc.objets : []).slice(0, 4), places);
  const Fond = decor.Fond;
  const nuit = !!m.nuit;
  const tetes = places.map(({ p, x, sens, geo }, i) => ({
    p,
    texte: bulles ? (bulles[i] ? String(bulles[i]).slice(0, 60) : null) : p.bulle ? String(p.bulle).slice(0, 60) : null,
    tete: p.pose === 'allonge' ? [x + geo.bouche[0] * ECHELLE, SOL + geo.bouche[1] * ECHELLE] : [x, SOL + (geo.G.hc + (geo.dz || 0)) * ECHELLE],
    haut: SOL + geo.haut * ECHELLE,
    r: 11.5 * geo.G.k * ECHELLE,
    sens,
  }));
  const orateurs = tetes.filter((t) => t.texte);
  const label = titre ?? sc.recit ?? 'Scène';
  return (
    <svg viewBox="0 0 800 450" className={className} role="img" aria-label={label} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <DefsCiel ids={sid} m={m} />
        <DefsDecor ids={sid} />
      </defs>
      <Fond ctx={ctx} />
      {objets.filter((o) => o.fond).map((o, i) => <Objet key={i} cle={o.cle} x={o.x} y={o.y} taille={o.taille} ancre="base" id={`${sid}f${i}`} />)}
      {m.voile ? <rect width="800" height="450" fill={m.voile[0]} opacity={m.voile[1]} /> : null}
      {nuit ? (decor.fenetres || []).map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#FFD27A" opacity="0.85" />) : null}

      {places.map(({ x, geo }, i) => (
        <ellipse key={i} cx={x + m.ombre} cy={SOL + 3} rx={geo.largeur * ECHELLE * (persos[i].pose === 'allonge' ? 1 : 0.85)} ry="7" fill="#1a0c06" opacity={nuit ? 0.14 : 0.18} />
      ))}
      {places.map(({ p, x, sens, cible, geo }, i) => {
        const dessin = <Personnage key={i} p={p} x={x} y={SOL} id={`${sid}p${i}`} sens={sens} cible={cible} echelle={ECHELLE} />;
        if (!onPersonnage) return dessin;
        const l = geo.largeur * ECHELLE + 8;
        const h = SOL + geo.haut * ECHELLE - 12;
        return (
          <g
            key={i}
            role="button"
            tabIndex={0}
            aria-label={`Écouter ${p.nom || 'ce personnage'}`}
            onClick={() => onPersonnage(i)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPersonnage(i); } }}
            className={`perso-touche ${parle === i ? 'perso-parle' : ''}`}
            style={{ cursor: 'pointer', outline: 'none' }}
          >
            {parle === i ? <ellipse cx={x} cy={SOL + 4} rx={l + 10} ry="12" fill="#F2C14E" opacity="0.55" className="perso-halo" /> : null}
            <g className="perso-corps">{dessin}</g>
            <rect x={x - l} y={h} width={2 * l} height={SOL - h + 10} fill="transparent" />
          </g>
        );
      })}
      {objets.filter((o) => !o.fond).map((o, i) => <Objet key={i} cle={o.cle} x={o.x} y={o.y} taille={o.taille} ancre="base" id={`${sid}o${i}`} />)}
      {m.voilePerso ? <rect width="800" height="450" fill={m.voilePerso[0]} opacity={m.voilePerso[1]} /> : null}

      {nuit ? (
        <g>
          {(decor.lampes || []).map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="170" fill={`url(#${sid}l)`} />
              <circle cx={x} cy={y} r="6" fill="#FFF3C4" />
            </g>
          ))}
          {!decor.interieur ? (
            <g>
              <circle cx={m.astre.x} cy={m.astre.y} r={m.astre.r} fill={m.astre.c} />
              <circle cx={m.astre.x + 8} cy={m.astre.y - 5} r={m.astre.r * 0.85} fill={m.ciel[0]} />
            </g>
          ) : null}
        </g>
      ) : null}
      {decor.Devant ? <decor.Devant ctx={ctx} /> : null}
      <Bulles orateurs={orateurs} tetes={tetes} />
    </svg>
  );
}

export default Scene;
