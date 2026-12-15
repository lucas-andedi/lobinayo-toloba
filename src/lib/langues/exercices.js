// LOBINAYO Learning. Langues du Congo : fabriquer les exercices d'une lecon et
// corriger les reponses. Fonctions pures (aucun navigateur, aucun stockage) :
// le lecteur de lecon les appelle, les tests aussi.
//
// CE QUE LE MOTEUR FABRIQUE SEUL, A PARTIR DU COURS
//
//   decouverte       un mot nouveau, son sens, sa voix, un exemple ;
//   choixTraduction  le mot dans la langue -> quatre sens en francais ;
//   choixMot         le sens en francais -> quatre mots dans la langue ;
//   ecoute           la voix seule -> quatre mots (seulement si la voix existe) ;
//   paires           cinq mots a relier a leur sens ;
//   tuiles           remettre les mots d'une phrase dans l'ordre, dans un sens
//                    ou dans l'autre ;
//   ecrire           taper le mot a partir de son sens (unite 2 et suivantes).
//
// Ce que les auteurs ont ecrit (exercices `choix` et `trou`) passe tel quel :
// c'est la grammaire et la comprehension, que rien ne s'invente.

/** Melange de Fisher-Yates, avec le hasard fourni (Math.random par defaut). */
export function melanger(t, alea = Math.random) {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i -= 1) {
    const j = Math.floor(alea() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

/** Les mots d'une phrase, sans la ponctuation (ce que montrent les tuiles). */
export function tuilesDe(texte) {
  return String(texte)
    .replace(/[.,!?;:«»"“”…()]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

/** Pour comparer : minuscules, sans accents, apostrophes et espaces unifies. */
export function normaliser(t) {
  return String(t ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    // Les voyelles ouvertes du lingala (ɛ, ɔ) se tapent souvent e et o.
    .replace(/ɛ/g, 'e')
    .replace(/ɔ/g, 'o')
    .replace(/[’`ʼ]/g, "'")
    .replace(/[.,!?;:«»"“”…()-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Distance d'edition (Levenshtein), pour pardonner une faute de frappe. */
export function distance(a, b) {
  const m = a.length;
  const n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j += 1) d[0][j] = j;
  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return d[m][n];
}

/**
 * Corrige une reponse tapee. Renvoie { juste, presque } :
 * presque = juste a une faute de frappe pres (acceptee, mais signalee).
 *
 * `acceptees` : les formes justes (des chaines). Une entree { texte, signaler: true }
 * est une forme admise qu'on signale : la forme standard est-africaine d'un mot
 * du kiswahili du programme congolais (« chakula » pour « cakula »). Elle compte
 * juste, avec « presque » (la forme du cours est alors montree), et seulement si
 * elle est tapee exactement : pas de faute de frappe pardonnee sur elle.
 */
export function corrigerTexte(reponse, acceptees) {
  const r = normaliser(reponse);
  if (!r) return { juste: false, presque: false };
  const justes = acceptees.filter((a) => typeof a === 'string');
  const signalees = acceptees.filter((a) => a && typeof a === 'object' && a.signaler).map((a) => a.texte);
  for (const a of justes) {
    const n = normaliser(a);
    if (r === n) return { juste: true, presque: false };
  }
  for (const a of signalees) {
    if (r === normaliser(a)) return { juste: true, presque: true };
  }
  for (const a of justes) {
    const n = normaliser(a);
    if (n.length >= 4 && distance(r, n) <= (n.length >= 9 ? 2 : 1)) return { juste: true, presque: true };
  }
  return { juste: false, presque: false };
}

/**
 * Le mot coupe en syllabes, pour le lire a voix haute : « ma · la · mu ».
 * Les langues bantoues ont des syllabes ouvertes (consonnes puis voyelle) :
 * on coupe donc apres chaque voyelle. Une consonne finale (rare, mots
 * empruntes) rejoint la derniere syllabe.
 */
export function syllabes(mot) {
  return String(mot)
    .split(/\s+/)
    .map((m) => {
      const s = m.match(/[^aeiouɛɔáéíóúàèìòùâêîôû]*[aeiouɛɔáéíóúàèìòùâêîôû]+/gi) ?? [m];
      const reste = m.slice(s.join('').length);
      if (reste) s[s.length - 1] += reste;
      return s.join(' · ');
    })
    .join('  ');
}

/** Les sens acceptes d'un mot du lexique. */
export function sensDe(mot) {
  return [mot.fr, ...(mot.autresFr ?? [])];
}

// Quatre options : la bonne et trois intrus, pris de preference parmi les mots
// de meme nature (un verbe parmi des verbes), sans doublon visible.
function options(bonne, candidats, lire, alea, n = 4) {
  const vu = new Set([normaliser(lire(bonne))]);
  const memeNature = melanger(candidats.filter((c) => c.id !== bonne.id && c.nature === bonne.nature), alea);
  const autres = melanger(candidats.filter((c) => c.id !== bonne.id && c.nature !== bonne.nature), alea);
  const intrus = [];
  for (const c of [...memeNature, ...autres]) {
    const k = normaliser(lire(c));
    // un intrus qui serait aussi un sens accepte du bon mot fausserait la question
    if (vu.has(k) || sensDe(bonne).some((s) => normaliser(s) === k)) continue;
    vu.add(k);
    intrus.push(c);
    if (intrus.length === n - 1) break;
  }
  const liste = melanger([bonne, ...intrus], alea);
  return { options: liste.map(lire), reponse: liste.indexOf(bonne) };
}

/**
 * Un exercice de tuiles pour une phrase.
 * sens 'versFr' : on lit la phrase dans la langue, on compose le francais ;
 * sens 'versCible' : l'inverse. Trois tuiles intruses, prises dans les autres
 * phrases deja vues (jamais un mot de la bonne reponse).
 */
export function exerciceTuiles(phrase, sens, autresPhrases, alea = Math.random) {
  const versFr = sens === 'versFr';
  const attendues = versFr ? [phrase.fr, ...(phrase.variantesFr ?? [])] : [phrase.texte, ...(phrase.variantes ?? [])];
  const bonnes = tuilesDe(attendues[0]);
  const dedans = new Set(attendues.flatMap(tuilesDe).map(normaliser));
  const reserve = melanger(
    [...new Set(autresPhrases.flatMap((p) => tuilesDe(versFr ? p.fr : p.texte)))].filter((m) => !dedans.has(normaliser(m))),
    alea,
  );
  const intrus = reserve.slice(0, Math.min(3, Math.max(2, 8 - bonnes.length)));
  return {
    type: 'tuiles',
    sens,
    phrase,
    question: versFr ? phrase.texte : phrase.fr,
    attendues,
    tuiles: melanger([...bonnes, ...intrus], alea).map((m, i) => ({ id: i, m })),
  };
}

/** Une reponse en tuiles est juste si elle redonne l'une des formes attendues. */
export function corrigerTuiles(mots, attendues) {
  const r = normaliser(mots.join(' '));
  return attendues.some((a) => normaliser(tuilesDe(a).join(' ')) === r);
}

const choixTraduction = (mot, connus, alea) => ({ type: 'choixTraduction', mot, motIds: [mot.id], ...options(mot, connus, (m) => m.fr, alea) });
const choixMot = (mot, connus, alea) => ({ type: 'choixMot', mot, motIds: [mot.id], ...options(mot, connus, (m) => m.mot, alea) });
const ecoute = (mot, connus, alea) => ({ type: 'ecoute', mot, motIds: [mot.id], ...options(mot, connus, (m) => m.mot, alea) });
// Les autres formes du mot : `variantes` (que le cours admet aussi, acceptees
// sans remarque) et `standard` (la forme est-africaine d'un mot du kiswahili du
// programme, acceptee mais signalee). Voir kiswahili/ORTHOGRAPHE.md.
const ecrire = (mot) => ({
  type: 'ecrire',
  mot,
  motIds: [mot.id],
  acceptees: [mot.mot, ...(mot.variantes ?? []), ...(mot.standard ? [{ texte: mot.standard, signaler: true }] : [])],
});

/**
 * « Choisis l'image » : le mot dans la langue, quatre dessins de l'imagier.
 * Seulement pour un mot qui a son dessin, et s'il y a au moins deux autres
 * mots dessines a mettre a cote (sinon null : on fera un autre exercice).
 */
export function exerciceImage(mot, connus, alea = Math.random) {
  if (!mot.image) return null;
  const autres = melanger(connus.filter((c) => c.image && c.id !== mot.id && c.image !== mot.image), alea);
  const vus = new Set([mot.image]);
  const intrus = [];
  for (const c of autres) {
    if (vus.has(c.image)) continue;
    vus.add(c.image);
    intrus.push(c);
    if (intrus.length === 3) break;
  }
  if (intrus.length < 2) return null;
  const liste = melanger([mot, ...intrus], alea);
  return { type: 'image', mot, motIds: [mot.id], options: liste.map((m) => ({ id: m.id, image: m.image, fr: m.fr })), reponse: liste.indexOf(mot) };
}

/** « Que dis-tu ? » : une situation, des phrases de la langue (melangees). */
export function exerciceSituation(x, alea = Math.random) {
  const ordre = melanger(x.options.map((o, i) => i), alea);
  return { type: 'situation', situation: x.situation, options: ordre.map((i) => x.options[i]), reponse: ordre.indexOf(x.reponse), explication: x.explication };
}

/**
 * La suite d'exercices d'une lecon.
 * d : { lecon, nouveaux (mots), connus (mots vus jusqu'ici), autresPhrases,
 *       audios ({texte: url}), avance (true a partir de l'unite 2) }
 */
export function construireLecon(d, alea = Math.random) {
  const { lecon, nouveaux = [], connus = [], autresPhrases = [], audios = {}, avance = false } = d;
  const aVoix = (t) => Boolean(audios[t]);
  const items = [];
  // UNE LECON TIENT EN CINQ MINUTES ENVIRON. Les exercices ecrits au-dela du
  // plafond ne sont pas perdus : on les tire au sort, une autre fois ce seront
  // d'autres (refaire une lecon n'est donc jamais tout a fait pareil).
  const plafondEcrits = lecon.type === 'grammaire' ? 6 : lecon.type === 'dialogue' ? 4 : 3;
  const tousEcrits = (lecon.exercices ?? []).map((x) => ({ ...x }));
  // Les questions d'un dialogue suivent la scene : on garde leur ordre.
  const ecrits = lecon.type === 'dialogue' ? tousEcrits.slice(0, plafondEcrits) : melanger(tousEcrits, alea).slice(0, plafondEcrits);

  // La scene d'abord : on voit ou l'on est, qui parle, et ce qu'on y dit.
  // (Une lecon de dialogue montre son dessin en tete de la scene a lire.)
  if (lecon.scene && lecon.type !== 'dialogue') items.push({ type: 'scene', scene: lecon.scene });
  if (lecon.type === 'grammaire' && lecon.fiche) items.push({ type: 'fiche', fiche: lecon.fiche });
  if (lecon.type === 'dialogue' && lecon.dialogue) items.push({ type: 'dialogue', dialogue: lecon.dialogue, scene: lecon.scene ?? null });

  // Les mots nouveaux, deux par deux : on les decouvre, puis on les verifie.
  const verifs = [choixTraduction, choixMot];
  for (let i = 0; i < nouveaux.length; i += 2) {
    const groupe = nouveaux.slice(i, i + 2);
    for (const m of groupe) items.push({ type: 'decouverte', mot: m, motIds: [m.id] });
    groupe.forEach((m, k) => {
      const img = (i / 2 + k) % 2 === 0 ? exerciceImage(m, connus, alea) : null;
      if (img) {
        items.push(img);
        return;
      }
      const fabrique = aVoix(m.mot) && (i / 2 + k) % 3 === 2 ? ecoute : verifs[(i / 2 + k) % 2];
      items.push(fabrique(m, connus, alea));
    });
  }
  if (nouveaux.length >= 3) {
    const choisis = melanger(nouveaux, alea).slice(0, 5);
    items.push({ type: 'paires', motIds: choisis.map((m) => m.id), paires: choisis.map((m) => ({ id: m.id, cible: m.mot, fr: m.fr })) });
  }

  // Les phrases, en alternant les deux sens, et les exercices ecrits glisses entre elles.
  const phrases = melanger(lecon.phrases ?? [], alea).slice(0, lecon.type === 'vocabulaire' ? 4 : 3);
  const dialogueCourt = lecon.type === 'dialogue'
    ? melanger((lecon.dialogue?.repliques ?? []).filter((r) => tuilesDe(r.texte).length >= 2 && tuilesDe(r.texte).length <= 7), alea).slice(0, 2)
    : [];
  const aTuiler = [...phrases, ...dialogueCourt.map((r) => ({ texte: r.texte, fr: r.fr }))];
  const reserve = [...autresPhrases, ...aTuiler];
  const pratique = aTuiler.map((p, i) => exerciceTuiles(p, i % 2 === 0 ? 'versFr' : 'versCible', reserve.filter((x) => x !== p), alea));

  // Les situations « Que dis-tu ? » : trois au plus, tirees au sort.
  const situations = melanger(lecon.situations ?? [], alea).slice(0, 3).map((x) => exerciceSituation(x, alea));
  for (const [k, x] of situations.entries()) pratique.splice(Math.min(pratique.length, 1 + k * 2), 0, x);

  if (lecon.type === 'dialogue') {
    // D'abord comprendre la scene, ensuite manipuler ses phrases.
    items.push(...ecrits, ...pratique);
  } else {
    const n = Math.max(pratique.length, ecrits.length);
    for (let i = 0; i < n; i += 1) {
      if (ecrits[i]) items.push(ecrits[i]);
      if (pratique[i]) items.push(pratique[i]);
    }
    for (const x of ecrits.slice(n)) items.push(x);
  }

  // A partir de la deuxieme unite : taper un ou deux mots de memoire.
  if (avance && nouveaux.length && lecon.type === 'vocabulaire') {
    for (const m of melanger(nouveaux, alea).slice(0, 1)) items.push(ecrire(m));
  }
  return items.map((x, i) => ({ ...x, cle: `${i}-${x.type}` }));
}

/**
 * Une seance de revision : chaque mot du jour, sous une forme tiree au sort,
 * puis une partie de paires si assez de mots.
 */
export function construireRevision(mots, connus, audios = {}, alea = Math.random) {
  const formes = [choixTraduction, choixMot, ecrire];
  const items = melanger(mots, alea).map((m, i) => {
    if (audios[m.mot] && i % 4 === 3) return ecoute(m, connus, alea);
    return formes[i % formes.length](m, connus, alea);
  });
  if (mots.length >= 4) {
    const choisis = melanger(mots, alea).slice(0, 5);
    items.splice(Math.min(4, items.length), 0, { type: 'paires', motIds: choisis.map((m) => m.id), paires: choisis.map((m) => ({ id: m.id, cible: m.mot, fr: m.fr })) });
  }
  return items.map((x, i) => ({ ...x, cle: `${i}-${x.type}` }));
}

/** Les exercices qui se notent (une decouverte, une fiche ou un dialogue lu ne se notent pas). */
export const estNote = (item) => !['decouverte', 'fiche', 'dialogue', 'scene'].includes(item.type);

/** Les points d'une lecon : 10, plus 5 pour un sans-faute du premier coup. */
export function pointsDeLecon(notes, fautes) {
  if (!notes) return 10;
  return 10 + (fautes === 0 ? 5 : 0);
}
