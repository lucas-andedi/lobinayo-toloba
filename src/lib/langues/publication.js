/**
 * NE PUBLIER QUE CE DONT ON EST SUR (decision de Lucas, 28 decembre 2026).
 *
 * Tout ce qui porte « aVerifier » reste dans les fichiers, mais ne s'affiche
 * plus dans les lecons, les conversations ni la lecture : une phrase fausse,
 * vue des le premier jour, couterait plus cher en credibilite qu'une lecon de
 * moins. Les mots incertains passent au dictionnaire, marques « sens a
 * confirmer ». Quand un locuteur confirme un element (on retire son
 * « aVerifier »), il reapparait tout seul a sa place.
 *
 * Fonctions pures, sans acces aux fichiers : le site (index.js) et l'export
 * des textes a enregistrer (outils/voix/exporter-textes.mjs) voient ainsi
 * exactement le meme cours.
 */

const sur = (x) => x && !x.aVerifier;
const garder = (liste) => (Array.isArray(liste) ? liste.filter(sur) : liste);

// Une lecon trop maigre apres le tri ne merite plus son nom : on la cache.
// Le poids compte ce qu'elle a encore a enseigner.
const POIDS_MINIMUM = 4;
function poids(l) {
  return (l.nouveaux?.length ?? 0) + (l.phrases?.length ?? 0) + (l.situations?.length ?? 0) + (l.exercices?.length ?? 0) + (l.dialogue ? 4 : 0) + (l.fiche ? 4 : 0);
}

function filtrerLecon(l, motsSurs) {
  const r = { ...l };
  // Les textes douteux de la lecon, pour retirer aussi les bulles qui les citent.
  const douteux = new Set();
  const noter = (liste) => {
    for (const x of liste ?? []) if (x?.aVerifier && x.texte) douteux.add(x.texte.trim());
  };
  noter(l.phrases);
  noter(l.scene?.echange);
  noter(l.dialogue?.repliques);

  if (l.nouveaux) r.nouveaux = l.nouveaux.filter((id) => motsSurs.has(id));
  if (l.phrases) r.phrases = garder(l.phrases);
  if (l.situations) r.situations = garder(l.situations);
  if (l.exercices) r.exercices = garder(l.exercices);
  if (l.plusLoin) r.plusLoin = garder(l.plusLoin);
  // Un dialogue est une piece entiere : une replique douteuse, et on ne le joue pas.
  if (l.dialogue && (l.dialogue.aVerifier || (l.dialogue.repliques ?? []).some((x) => x.aVerifier))) delete r.dialogue;
  if (l.scene) {
    const s = { ...l.scene };
    if (s.echange) s.echange = garder(s.echange);
    if (s.personnages) s.personnages = s.personnages.map((p) => (p.bulle && douteux.has(p.bulle.trim()) ? { ...p, bulle: null } : p));
    r.scene = s;
  }
  return r;
}

function filtrerBloc(b) {
  if (!b || typeof b !== 'object') return b;
  const r = { ...b };
  for (const k of ['exemples', 'lignes', 'phrases']) if (Array.isArray(r[k])) r[k] = garder(r[k]);
  return r;
}

/**
 * Le cours publiable. Ajoute « motsEnAttente » (les mots du lexique a
 * confirmer, pour le dictionnaire) et « leconsCachees » (pour les comptes).
 */
export function coursPublie(brut) {
  const lexique = brut.lexique ?? [];
  const motsSurs = new Set(lexique.filter(sur).map((m) => m.id));
  let leconsCachees = 0;
  const unites = (brut.unites ?? [])
    .map((u) => {
      const lecons = (u.lecons ?? [])
        .filter(sur)
        .map((l) => filtrerLecon(l, motsSurs))
        .filter((l) => {
          const ok = poids(l) >= POIDS_MINIMUM && !(l.type === 'dialogue' && !l.dialogue);
          if (!ok) leconsCachees += 1;
          return ok;
        });
      leconsCachees += (u.lecons ?? []).filter((l) => !sur(l)).length;
      return { ...u, lecons };
    })
    .filter((u) => u.lecons.length);
  const grammaire = (brut.grammaire ?? []).map((g) => ({ ...g, blocs: (g.blocs ?? []).filter((b) => !b?.aVerifier).map(filtrerBloc) }));
  return {
    ...brut,
    unites,
    lexique: lexique.filter(sur),
    motsEnAttente: lexique.filter((m) => m.aVerifier),
    grammaire,
    proverbes: garder(brut.proverbes ?? []),
    proverbesEnAttente: (brut.proverbes ?? []).filter((p) => p.aVerifier).length,
    leconsCachees,
  };
}

/** Une conversation se joue entiere ou pas du tout. */
export function conversationsPubliees(liste) {
  return (liste ?? []).filter((c) => {
    if (c.aVerifier || c.fin?.aVerifier) return false;
    return !(c.tours ?? []).some((t) => t.aVerifier || (t.reponses ?? []).some((r) => r.juste && r.aVerifier));
  }).map((c) => ({
    ...c,
    // Une mauvaise reponse douteuse peut sortir sans rien casser.
    tours: (c.tours ?? []).map((t) => (t.reponses ? { ...t, reponses: t.reponses.filter((r) => r.juste || !r.aVerifier) } : t)),
  }));
}

/** Le parcours de lecture publiable : un texte suivi se lit entier ou pas du tout. */
export function lecturePubliee(l) {
  if (!l) return l;
  const etapes = (l.etapes ?? [])
    .filter(sur)
    .map((e) => {
      const r = { ...e };
      for (const k of ['mots', 'phrases', 'syllabes']) if (Array.isArray(r[k])) r[k] = garder(r[k]);
      // Une lettre reste ; seul son mot repere douteux s'efface.
      if (Array.isArray(r.lettres)) r.lettres = garder(r.lettres).map((x) => (x?.repere?.aVerifier ? { ...x, repere: null } : x));
      if (r.texte) {
        if ((r.texte.phrases ?? []).some((p) => p.aVerifier) || r.texte.aVerifier) delete r.texte;
        else if (r.texte.questions) r.texte = { ...r.texte, questions: garder(r.texte.questions) };
      }
      return r;
    });
  return { ...l, etapes };
}
