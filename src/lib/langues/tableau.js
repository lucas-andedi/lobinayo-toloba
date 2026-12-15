// LOBINAYO Toloba. Les chiffres du tableau de bord de l'apprenant (/moi).
//
// Module pur : il ne lit ni le navigateur ni le disque. Il recoit la
// progression (src/lib/langues/progression.js) et, pour chaque langue ouverte,
// la liste ordonnee de ses lecons { id, titre, unite, uniteTitre } ; il rend
// ce que la page affiche. Teste par test/langues-tableau.test.mjs.

import { aujourdhui, bilanMots, cleLecon, motsDuJour, points, serie } from './progression.js';

function decaler(jour, n) {
  const [a, m, j] = jour.split('-').map(Number);
  return aujourdhui(new Date(a, m - 1, j + n));
}

// La precision d'une lecon est gardee entre 0 et 1 (JoueurLecon) ; on l'affiche en %.
const pourcent = (v) => Math.round((v ?? 0) <= 1 ? (v ?? 0) * 100 : v);
const moyenne = (xs) => (xs.length ? Math.round(xs.reduce((s, x) => s + x, 0) / xs.length) : null);

/**
 * etat    : la progression (lire()).
 * langues : [{ cle, nom, couleur, lecons: [{ id, titre, unite, uniteTitre }],
 *             lire: [{ id, titre }] (facultatif : les etapes de « Lire et ecrire ») }]
 * jour    : AAAA-MM-JJ (aujourd'hui par defaut).
 */
export function chiffresTableau(etat, langues, jour = aujourdhui()) {
  const e = etat ?? { objectif: 30, jours: {}, lecons: {}, mots: {} };
  const p = points(e, jour);
  const s = serie(e, jour);

  const parLangue = langues.map((l) => {
    const faitesListe = l.lecons.filter((x) => e.lecons[cleLecon(l.cle, x.id)]);
    const prochaine = l.lecons.find((x) => !e.lecons[cleLecon(l.cle, x.id)]) ?? null;
    const derniereFaite = faitesListe[faitesListe.length - 1] ?? null;
    const b = bilanMots(e, l.cle);
    const precisions = Object.entries(e.lecons).filter(([k]) => k.startsWith(`${l.cle}/`)).map(([, v]) => pourcent(v.meilleure));
    // Lire et ecrire : ses etapes sont gardees comme des lecons (« lire-e01 »).
    const etapes = l.lire ?? [];
    const lireFaites = etapes.filter((x) => e.lecons[cleLecon(l.cle, `lire-${x.id}`)]).length;
    const lireProchaine = etapes.find((x) => !e.lecons[cleLecon(l.cle, `lire-${x.id}`)]) ?? null;
    const commencee = faitesListe.length > 0 || b.appris > 0;
    return {
      cle: l.cle,
      nom: l.nom,
      couleur: l.couleur,
      faites: faitesListe.length,
      total: l.lecons.length,
      pct: l.lecons.length ? Math.round((faitesListe.length / l.lecons.length) * 100) : 0,
      prochaine,
      // L'unite ou l'on en est : celle de la prochaine lecon, ou la derniere faite.
      uniteEnCours: (prochaine ?? derniereFaite)?.uniteTitre ?? null,
      appris: b.appris,
      ancres: b.ancres,
      dues: motsDuJour(e, l.cle, jour).length,
      precision: moyenne(precisions),
      commencee,
      lire: etapes.length ? { faites: lireFaites, total: etapes.length, prochaine: lireProchaine } : null,
    };
  });

  const titres = new Map(langues.flatMap((l) => [
    ...l.lecons.map((x) => [cleLecon(l.cle, x.id), { titre: x.titre, uniteTitre: x.uniteTitre, langue: l.cle, lien: `/${l.cle}/lecon/${x.id}` }]),
    ...(l.lire ?? []).map((x) => [cleLecon(l.cle, `lire-${x.id}`), { titre: x.titre, uniteTitre: 'Lire et écrire', langue: l.cle, lien: `/${l.cle}/lire/${x.id}` }]),
  ]));
  const dernieres = Object.entries(e.lecons)
    .filter(([k]) => titres.has(k))
    .map(([k, v]) => ({ cle: k, ...titres.get(k), id: k.slice(k.indexOf('/') + 1), date: v.date ?? null, meilleure: pourcent(v.meilleure), fois: v.fois ?? 1 }))
    .sort((a, b) => ((a.date ?? '') < (b.date ?? '') ? 1 : (a.date ?? '') > (b.date ?? '') ? -1 : 0))
    .slice(0, 6);

  const activite = Array.from({ length: 30 }, (_, i) => {
    const j = decaler(jour, i - 29);
    return { jour: j, points: e.jours[j] ?? 0 };
  });

  const leconsFaites = parLangue.reduce((t, l) => t + l.faites, 0);
  const leconsTotal = parLangue.reduce((t, l) => t + l.total, 0);
  const joursActifs = Object.values(e.jours).filter((x) => x > 0).length;
  const mots = parLangue.reduce((t, l) => ({ appris: t.appris + l.appris, ancres: t.ancres + l.ancres }), { appris: 0, ancres: 0 });

  return {
    vide: leconsFaites === 0 && p.total === 0 && mots.appris === 0,
    points: p.total,
    pointsJour: p.jour,
    objectif: e.objectif ?? 30,
    objectifPct: Math.min(100, Math.round((p.jour / (e.objectif || 30)) * 100)),
    serie: s,
    leconsFaites,
    leconsTotal,
    motsAppris: mots.appris,
    motsAncres: mots.ancres,
    revisionsDues: parLangue.reduce((t, l) => t + l.dues, 0),
    precision: moyenne(Object.values(e.lecons).map((v) => pourcent(v.meilleure))),
    joursActifs,
    parLangue,
    dernieres,
    activite,
  };
}
