#!/usr/bin/env node
// LOBINAYO Learning. Verifie la FORME des cours de langues
// (src/lib/langues/<cle>/cours.json), selon src/lib/langues/CONTRAT-LANGUES.md.
//
//   node outils/verifier-langues.mjs            les quatre langues
//   node outils/verifier-langues.mjs lingala    une seule
//
// Il ne juge pas la langue : un mot faux mais bien forme passe. Il garantit
// seulement que le site et la voix pourront tout lire. Sort en code 1 s'il
// trouve une erreur ; les avertissements ne bloquent pas.

import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { NIVEAUX, VOYELLES, connuesJusqua, dechiffrable, inventaire, sansAccents } from '../src/lib/langues/lecture.js';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..');
export const LANGUES = ['lingala', 'kiswahili', 'kikongo', 'tshiluba'];
const UNITES = ['u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u07', 'u08', 'u09', 'u10'];
const TYPES = ['vocabulaire', 'vocabulaire', 'grammaire', 'dialogue'];
const NATURES = ['nom', 'verbe', 'adjectif', 'adverbe', 'pronom', 'nombre', 'interjection', 'expression', 'mot-outil'];

const texte = (v) => typeof v === 'string' && v.trim().length > 0;
// Le vocabulaire des scenes, lu dans SCENES.md : une seule source de verite.
function clesScenes() {
  const md = readFileSync(join(RACINE, 'src/lib/langues/SCENES.md'), 'utf8');
  const section = (titre) => md.split(/\n## /).find((b) => b.startsWith(titre)) ?? '';
  const ticks = (t) => [...t.matchAll(/`([a-z0-9-]+)`/g)].map((m) => m[1]);
  const decors = [...section('2.').matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map((m) => m[1]);
  const s4 = section('4.');
  const tenues = ticks(s4.split('Coiffures')[0]);
  const coiffures = ticks(s4.split('Coiffures')[1] ?? '');
  return { decors, paysages: ticks(section('3.')), tenues, coiffures, poses: ticks(section('5.')).filter((k) => !['tient'].includes(k)), imagier: ticks(section('6.')).filter((k) => !['objets', 'tient', 'image'].includes(k)) };
}
export const SCENES = existsSync(join(RACINE, 'src/lib/langues/SCENES.md')) ? clesScenes() : null;
const AGES = ['enfant', 'ado', 'adulte', 'aine'];
const PEAUX = ['ebene', 'cacao', 'brun', 'cannelle', 'noisette', 'miel'];
const MOMENTS = ['matin', 'midi', 'soir', 'nuit'];

export const motsDe = (t) => String(t).replace(/[.,!?;:«»"“”…()]/g, ' ').split(/\s+/).filter(Boolean);

export function verifier(cours) {
  const erreurs = [];
  const avert = [];
  const e = (m) => erreurs.push(m);
  const a = (m) => avert.push(m);
  let aVerifier = 0;
  const compter = (o) => { if (o && o.aVerifier) aVerifier += 1; };

  for (const k of ['langue', 'nom', 'autonyme', 'accroche', 'presentation']) if (!texte(cours[k])) e(`champ « ${k} » manquant`);
  if (!cours.prononciation || !Array.isArray(cours.prononciation.sons) || !texte(cours.prononciation.intro)) e('prononciation : intro et sons attendus');
  else cours.prononciation.sons.forEach((s, i) => { if (!texte(s.graphie) || !texte(s.comme)) e(`prononciation.sons[${i}] : graphie et comme attendus`); });

  // Lexique
  const lex = new Map();
  for (const [i, m] of (cours.lexique ?? []).entries()) {
    compter(m);
    const ou = `lexique[${i}] (${m.id ?? '?'})`;
    if (!/^[a-z0-9-]+$/.test(m.id ?? '')) e(`${ou} : id invalide`);
    if (lex.has(m.id)) e(`${ou} : id en double`);
    lex.set(m.id, m);
    if (!texte(m.mot) || !texte(m.fr)) e(`${ou} : mot et fr attendus`);
    if (!NATURES.includes(m.nature)) e(`${ou} : nature « ${m.nature} » inconnue`);
    if (m.exemple && (!texte(m.exemple.texte) || !texte(m.exemple.fr))) e(`${ou} : exemple incomplet`);
    if (m.autresFr && !Array.isArray(m.autresFr)) e(`${ou} : autresFr doit etre une liste`);
    if (m.image && SCENES && !SCENES.imagier.includes(m.image)) e(`${ou} : image « ${m.image} » absente de l'imagier`);
  }
  if (lex.size < 200) a(`lexique court : ${lex.size} mots (250 a 300 attendus pour le niveau 1)`);

  // Fiches
  const fiches = new Map();
  for (const [i, f] of (cours.grammaire ?? []).entries()) {
    const ou = `grammaire[${i}] (${f.id ?? '?'})`;
    if (!/^g-[a-z0-9-]+$/.test(f.id ?? '')) e(`${ou} : id invalide (g-…)`);
    if (fiches.has(f.id)) e(`${ou} : id en double`);
    fiches.set(f.id, f);
    if (!texte(f.titre) || !texte(f.resume)) e(`${ou} : titre et resume attendus`);
    if (!Array.isArray(f.blocs) || !f.blocs.length) e(`${ou} : blocs attendus`);
    for (const [j, b] of (f.blocs ?? []).entries()) {
      const ob = `${ou}.blocs[${j}]`;
      if (b.type === 'texte' || b.type === 'astuce') { if (!texte(b.texte)) e(`${ob} : texte vide`); }
      else if (b.type === 'tableau') {
        if (!Array.isArray(b.entetes) || !Array.isArray(b.lignes) || !b.lignes.length) e(`${ob} : entetes et lignes attendus`);
        else b.lignes.forEach((l, k) => { if (!Array.isArray(l) || l.length !== b.entetes.length) e(`${ob}.lignes[${k}] : ${b.entetes.length} cases attendues`); });
      } else if (b.type === 'exemples') {
        if (!Array.isArray(b.exemples) || !b.exemples.length) e(`${ob} : exemples attendus`);
        else b.exemples.forEach((x, k) => { compter(x); if (!texte(x.texte) || !texte(x.fr)) e(`${ob}.exemples[${k}] : texte et fr attendus`); });
      } else e(`${ob} : type « ${b.type} » inconnu`);
    }
  }
  if (fiches.size < 8) a(`${fiches.size} fiches de grammaire (8 a 12 attendues)`);

  // Exercices
  const verifierExercice = (x, ou) => {
    compter(x);
    if (x.type !== 'choix' && x.type !== 'trou') { e(`${ou} : type « ${x.type} » inconnu`); return; }
    if (!Array.isArray(x.options) || x.options.length < 2 || x.options.length > 4) e(`${ou} : 2 a 4 options`);
    else {
      if (new Set(x.options.map((o) => String(o).trim().toLowerCase())).size !== x.options.length) e(`${ou} : options en double`);
      if (!Number.isInteger(x.reponse) || x.reponse < 0 || x.reponse >= x.options.length) e(`${ou} : reponse hors des options`);
    }
    if (!texte(x.explication)) e(`${ou} : explication attendue`);
    if (x.type === 'choix' && !texte(x.consigne)) e(`${ou} : consigne attendue`);
    if (x.type === 'trou') {
      if ((String(x.phrase).match(/___/g) ?? []).length !== 1) e(`${ou} : la phrase doit avoir exactement un ___`);
      if (!texte(x.fr)) e(`${ou} : fr attendu`);
    }
  };

  // Unites
  const introduits = new Map();
  const unites = cours.unites ?? [];
  // Niveau 1 : u01 a u10, obligatoires. Puis, facultatifs et dans l'ordre :
  // niveau 2 (u11 a u20), niveau 3, les themes du programme national (u21 a u27),
  // et niveau 4, la vie de tous les jours (u28 a u35).
  const NIVEAU2 = Array.from({ length: 25 }, (_, i) => `u${i + 11}`);
  const ids = unites.map((u) => u.id);
  if (ids.slice(0, 10).join() !== UNITES.join() || ids.slice(10).join() !== NIVEAU2.slice(0, ids.length - 10).join()) {
    e(`unites : ${UNITES.join(', ')} attendues dans cet ordre, puis eventuellement u11 a u35`);
  }
  for (const u of unites) {
    if (!texte(u.titre) || !texte(u.objectif)) e(`${u.id} : titre et objectif attendus`);
    if (!u.culture || !texte(u.culture.titre) || !texte(u.culture.texte)) e(`${u.id} : culture (titre, texte) attendue`);
    for (const g of u.grammaire ?? []) if (!fiches.has(g)) e(`${u.id} : fiche « ${g} » introuvable`);
    const lecons = u.lecons ?? [];
    if (lecons.length !== 4) e(`${u.id} : 4 lecons attendues`);
    lecons.forEach((l, n) => {
      const ou = `${u.id}/${l.id}`;
      if (l.id !== `${u.id}-l${n + 1}`) e(`${ou} : id attendu ${u.id}-l${n + 1}`);
      if (l.type !== TYPES[n]) e(`${ou} : type attendu ${TYPES[n]}`);
      if (!texte(l.titre)) e(`${ou} : titre attendu`);
      for (const id of l.nouveaux ?? []) {
        if (!lex.has(id)) e(`${ou} : mot « ${id} » absent du lexique`);
        if (introduits.has(id)) e(`${ou} : « ${id} » deja introduit en ${introduits.get(id)}`);
        introduits.set(id, l.id);
      }
      if (l.type === 'vocabulaire' && ((l.nouveaux ?? []).length < 4 || (l.nouveaux ?? []).length > 10)) a(`${ou} : ${(l.nouveaux ?? []).length} mots nouveaux (6 a 8 attendus)`);
      for (const [k, p] of (l.phrases ?? []).entries()) {
        compter(p);
        const op = `${ou}.phrases[${k}]`;
        if (!texte(p.texte) || !texte(p.fr)) e(`${op} : texte et fr attendus`);
        const n2 = motsDe(p.texte).length;
        if (n2 < 2 || n2 > 8) e(`${op} : ${n2} mots (2 a 8) « ${p.texte} »`);
      }
      if (l.type !== 'dialogue' && (l.phrases ?? []).length < 3) e(`${ou} : au moins 3 phrases`);
      (l.exercices ?? []).forEach((x, k) => verifierExercice(x, `${ou}.exercices[${k}]`));
      // Version 2 : la scene, les situations, les mots en plus.
      const sc = l.scene;
      if (!sc) a(`${ou} : pas de scene (contrat §7)`);
      else if (SCENES) {
        if (!SCENES.decors.includes(sc.decor)) e(`${ou}.scene : decor « ${sc.decor} » inconnu`);
        if (!MOMENTS.includes(sc.moment)) e(`${ou}.scene : moment « ${sc.moment} » inconnu`);
        if (!SCENES.paysages.includes(sc.paysage)) e(`${ou}.scene : paysage « ${sc.paysage} » inconnu`);
        if (!texte(sc.recit)) e(`${ou}.scene : recit attendu`);
        const ps = sc.personnages ?? [];
        if (ps.length < 1 || ps.length > 4) e(`${ou}.scene : 1 a 4 personnages`);
        ps.forEach((p, k) => {
          const op = `${ou}.scene.personnages[${k}]`;
          if (!texte(p.nom)) e(`${op} : nom attendu`);
          if (!AGES.includes(p.age)) e(`${op} : age « ${p.age} » inconnu`);
          if (!['f', 'm'].includes(p.genre)) e(`${op} : genre f ou m`);
          if (!SCENES.tenues.includes(p.tenue)) e(`${op} : tenue « ${p.tenue} » inconnue`);
          if (!PEAUX.includes(p.peau)) e(`${op} : peau « ${p.peau} » inconnue`);
          if (!SCENES.coiffures.includes(p.coiffure)) e(`${op} : coiffure « ${p.coiffure} » inconnue`);
          if (!SCENES.poses.includes(p.pose)) e(`${op} : pose « ${p.pose} » inconnue`);
          if (p.pose === 'porte' && !p.tient) e(`${op} : la pose « porte » demande « tient »`);
          if (p.tient && !SCENES.imagier.includes(p.tient)) e(`${op} : objet tenu « ${p.tient} » absent de l'imagier`);
          if (p.bulle && String(p.bulle).length > 30) e(`${op} : bulle de plus de 30 signes`);
        });
        for (const o of sc.objets ?? []) if (!SCENES.imagier.includes(o)) e(`${ou}.scene : objet « ${o} » absent de l'imagier`);
        if ((sc.objets ?? []).length > 4) e(`${ou}.scene : 4 objets au plus`);
        if (l.type !== 'dialogue') {
          const ech = sc.echange ?? [];
          if (ech.length < 2 || ech.length > 4) e(`${ou}.scene : echange de 2 a 4 repliques`);
          ech.forEach((r, k) => { compter(r); if (!texte(r.qui) || !texte(r.texte) || !texte(r.fr)) e(`${ou}.scene.echange[${k}] : qui, texte et fr attendus`); });
        }
      }
      const sit = l.situations ?? [];
      if (l.scene && (sit.length < 3 || sit.length > 5)) e(`${ou} : 3 ou 4 situations`);
      sit.forEach((x, k) => {
        compter(x);
        const ox = `${ou}.situations[${k}]`;
        if (!texte(x.situation) || !texte(x.explication)) e(`${ox} : situation et explication attendues`);
        if (!Array.isArray(x.options) || x.options.length < 2 || x.options.length > 4) e(`${ox} : 2 a 4 options`);
        else if (!Number.isInteger(x.reponse) || x.reponse < 0 || x.reponse >= x.options.length) e(`${ox} : reponse hors des options`);
      });
      for (const [k, m] of (l.plusLoin ?? []).entries()) { compter(m); if (!texte(m.mot) || !texte(m.fr)) e(`${ou}.plusLoin[${k}] : mot et fr attendus`); }
      if (l.type === 'grammaire') {
        if (!fiches.has(l.fiche)) e(`${ou} : fiche « ${l.fiche} » introuvable`);
        if ((l.exercices ?? []).length < 6) e(`${ou} : au moins 6 exercices ecrits`);
      }
      if (l.type === 'dialogue') {
        const d = l.dialogue;
        if (!d || !texte(d.contexte) || !d.personnes || !Array.isArray(d.repliques)) e(`${ou} : dialogue (contexte, personnes, repliques) attendu`);
        else {
          if (d.repliques.length < 6 || d.repliques.length > 12) e(`${ou} : 6 a 10 repliques`);
          d.repliques.forEach((r, k) => {
            compter(r);
            if (!d.personnes[r.qui]) e(`${ou}.repliques[${k}] : « ${r.qui} » n'est pas dans personnes`);
            if (!texte(r.texte) || !texte(r.fr)) e(`${ou}.repliques[${k}] : texte et fr attendus`);
          });
        }
        const q = (l.exercices ?? []).length;
        if (q < 3 || q > 5) e(`${ou} : 3 ou 4 questions de comprehension`);
      }
    });
  }
  for (const id of lex.keys()) if (!introduits.has(id)) a(`mot « ${id} » jamais introduit par une lecon`);
  if ((cours.proverbes ?? []).length < 5) a(`${(cours.proverbes ?? []).length} proverbes (au moins 5 attendus)`);
  (cours.proverbes ?? []).forEach((p, i) => { compter(p); if (!texte(p.texte) || !texte(p.fr) || !texte(p.sens)) e(`proverbes[${i}] : texte, fr et sens attendus`); });

  return { erreurs, avert, chiffres: { mots: lex.size, fiches: fiches.size, lecons: unites.reduce((s, u) => s + (u.lecons ?? []).length, 0), aVerifier } };
}

/** Les syllabes d'un vers : « Mo·ko, mi·ba·le » -> 4 (un « _ » compte une note). */
export const compterSyllabes = (paroles) => String(paroles).replace(/[.,!?;:«»"“”…()]/g, ' ').split(/[\s·]+/).filter(Boolean).length;

export function verifierAnnexes(conv, chants, melodies) {
  const erreurs = [];
  const e = (m) => erreurs.push(m);
  if (conv) {
    const cs = conv.conversations ?? [];
    if (cs.length < 1) e('conversations : aucune');
    const ids = new Set();
    for (const c of cs) {
      const ou = `conversation ${c.id ?? '?'}`;
      if (!/^c\d\d$/.test(c.id ?? '') || ids.has(c.id)) e(`${ou} : id invalide ou en double`);
      ids.add(c.id);
      for (const k of ['titre', 'objectif', 'toi']) if (!texte(c[k])) e(`${ou} : ${k} attendu`);
      if (!c.scene || !texte(c.scene.recit) || (SCENES && !SCENES.decors.includes(c.scene.decor))) e(`${ou} : scene (decor connu, recit) attendue`);
      const tours = c.tours ?? [];
      if (tours.length < 4 || tours.length > 10) e(`${ou} : 6 a 8 tours`);
      tours.forEach((t, i) => {
        const ot = `${ou}.tours[${i}]`;
        if (t.qui !== null && (!texte(t.qui) || !texte(t.texte) || !texte(t.fr))) e(`${ot} : qui, texte et fr attendus`);
        const rs = t.reponses ?? [];
        if (rs.length !== 3) e(`${ot} : 3 reponses`);
        if (rs.filter((r) => r.juste).length !== 1) e(`${ot} : une seule reponse juste`);
        rs.forEach((r, k) => {
          if (!texte(r.texte) || !texte(r.fr)) e(`${ot}.reponses[${k}] : texte et fr attendus`);
          if (!r.juste && !texte(r.pourquoi)) e(`${ot}.reponses[${k}] : pourquoi attendu`);
        });
      });
      if (c.fin && (!texte(c.fin.texte) || !texte(c.fin.fr))) e(`${ou} : fin incomplete`);
    }
  }
  if (chants) {
    for (const [i, ch] of (chants.chansons ?? []).entries()) {
      const ou = `chanson ${ch.cle ?? i}`;
      if (!texte(ch.titre) || !['apprendre', 'traditionnelle', 'celebre'].includes(ch.genre)) e(`${ou} : titre et genre (apprendre | traditionnelle | celebre) attendus`);
      const m = melodies.find((x) => x.cle === ch.melodie);
      if (!m) { e(`${ou} : air « ${ch.melodie} » inconnu`); continue; }
      const vers = ch.vers ?? [];
      if (vers.length !== m.syllabes.length) e(`${ou} : ${m.syllabes.length} vers attendus pour ${ch.melodie} (et non ${vers.length})`);
      vers.forEach((v, k) => {
        if (!texte(v.paroles) || !texte(v.fr)) e(`${ou}.vers[${k}] : paroles et fr attendues`);
        const n = compterSyllabes(v.paroles);
        if (m.syllabes[k] !== undefined && n !== m.syllabes[k]) e(`${ou}.vers[${k}] : ${n} syllabes au lieu de ${m.syllabes[k]} (« ${v.paroles} »)`);
      });
    }
  }
  return erreurs;
}

// ------------------------------------------------------------ lire et ecrire
// La forme de src/lib/langues/<cle>/lecture.json, selon LECTURE.md.
const CLES_LECTURE = {
  racine: ['langue', 'titre', 'source', 'alphabet', 'etapes'],
  etape: ['id', 'niveau', 'origine', 'titre', 'lettres', 'syllabes', 'mots', 'phrases', 'texte', 'note', 'aVerifier'],
  lettre: ['graphie', 'comme', 'repere', 'note', 'aVerifier'],
  mot: ['mot', 'fr', 'image', 'decoupe', 'note', 'aVerifier'],
  phrase: ['texte', 'fr', 'image', 'intrus', 'aVerifier'],
  texte: ['titre', 'fr', 'phrases', 'questions', 'aVerifier'],
  ligne: ['texte', 'fr', 'aVerifier'],
  question: ['question', 'fr', 'options', 'reponse', 'aVerifier'],
};
const BORNES_PHRASES = { lettres: [0, 3], syllabes: [1, 3], mots: [1, 3], phrases: [3, 6], textes: [0, 3] };

export function verifierLecture(lecture, langue, imagier = SCENES?.imagier ?? null) {
  const erreurs = [];
  const avert = [];
  const e = (m) => erreurs.push(m);
  const a = (m) => avert.push(m);
  let aVerifier = 0;
  const fermees = (o, cles, ou) => {
    if (!o || typeof o !== 'object' || Array.isArray(o)) { e(`${ou} : objet attendu`); return false; }
    for (const k of Object.keys(o)) if (!cles.includes(k)) e(`${ou} : cle « ${k} » inconnue`);
    if (o.aVerifier) aVerifier += 1;
    return true;
  };
  const image = (cle, ou) => { if (cle != null && (!texte(cle) || (imagier && !imagier.includes(cle)))) e(`${ou} : image « ${cle} » absente de l'imagier`); };
  const unMot = (m, ou) => {
    if (!fermees(m, CLES_LECTURE.mot, ou)) return;
    if (!texte(m.mot) || !texte(m.fr)) e(`${ou} : mot et fr attendus`);
    image(m.image, ou);
    if (m.decoupe != null && sansAccents(String(m.decoupe).replace(/-/g, '')) !== sansAccents(String(m.mot).replace(/[\s-]/g, ''))) e(`${ou} : decoupe « ${m.decoupe} » ne refait pas « ${m.mot} »`);
  };

  if (!fermees(lecture, CLES_LECTURE.racine, 'lecture')) return { erreurs, avert, chiffres: {} };
  if (lecture.langue !== langue) e(`langue « ${lecture.langue} » au lieu de « ${langue} »`);
  if (!texte(lecture.titre) || !texte(lecture.source)) e('titre et source attendus');
  const alphabet = Array.isArray(lecture.alphabet) ? lecture.alphabet : [];
  if (!alphabet.length || alphabet.some((x) => !/^[a-z]$/.test(x))) e('alphabet : une liste de lettres minuscules a-z');
  const etapes = Array.isArray(lecture.etapes) ? lecture.etapes : [];
  if (etapes.length < 10) e(`${etapes.length} etapes (au moins 10)`);
  const inv = inventaire(lecture);

  let rang = 0;
  const vues = new Set();
  const enLettres = new Set();
  const enSyllabes = new Set();
  let mots = 0;
  let nonDechiffrables = 0;
  etapes.forEach((x, i) => {
    const ou = `etape ${x?.id ?? i + 1}`;
    if (!fermees(x, CLES_LECTURE.etape, ou)) return;
    const id = `e${String(i + 1).padStart(2, '0')}`;
    if (x.id !== id) e(`${ou} : id « ${id} » attendu (les etapes se suivent)`);
    if (vues.has(x.id)) e(`${ou} : id en double`);
    vues.add(x.id);
    const r = NIVEAUX.indexOf(x.niveau);
    if (r < 0) e(`${ou} : niveau « ${x.niveau} » inconnu`);
    else if (r < rang) e(`${ou} : niveau « ${x.niveau} » apres « ${NIVEAUX[rang]} » (lettres, syllabes, mots, phrases, textes, dans cet ordre)`);
    else rang = r;
    if (x.origine != null && !['programme', 'toloba'].includes(x.origine)) e(`${ou} : origine « ${x.origine} » (programme | toloba)`);
    if (!texte(x.titre)) e(`${ou} : titre attendu`);

    const lettres = x.lettres ?? [];
    if (!Array.isArray(lettres)) e(`${ou} : lettres doit etre une liste`);
    if ((x.niveau === 'lettres' || x.niveau === 'syllabes') && !lettres.length) e(`${ou} : lettres attendues`);
    lettres.forEach((l, k) => {
      const ol = `${ou}.lettres[${k}]`;
      if (!fermees(l, CLES_LECTURE.lettre, ol)) return;
      if (!texte(l.graphie) || !/^[a-z]{1,3}$/.test(l.graphie)) e(`${ol} : graphie en minuscules (1 a 3 lettres)`);
      else if (l.graphie.length === 1 && !alphabet.includes(l.graphie)) e(`${ol} : « ${l.graphie} » absente de l'alphabet`);
      if (!texte(l.comme)) e(`${ol} : comme attendu`);
      if (!l.repere) e(`${ol} : repere attendu`);
      else {
        unMot(l.repere, `${ol}.repere`);
        if (texte(l.repere.mot) && texte(l.graphie) && !sansAccents(l.repere.mot).includes(l.graphie)) e(`${ol} : le repere « ${l.repere.mot} » ne contient pas « ${l.graphie} »`);
      }
      if (x.niveau === 'lettres') enLettres.add(l.graphie);
      else enSyllabes.add(l.graphie);
    });

    const syllabes = x.syllabes ?? [];
    if (!Array.isArray(syllabes) || syllabes.some((s) => !texte(s))) e(`${ou} : syllabes : une liste de textes`);
    else {
      if (x.niveau === 'syllabes' && syllabes.length < 1) e(`${ou} : au moins une syllabe`);
      if (new Set(syllabes).size !== syllabes.length) e(`${ou} : syllabes en double`);
      for (const s of syllabes) if (lettres.length && !lettres.some((l) => sansAccents(s).includes(l.graphie))) a(`${ou} : la syllabe « ${s} » ne contient aucune lettre de l'etape`);
    }

    const ms = x.mots ?? [];
    if (!Array.isArray(ms)) e(`${ou} : mots doit etre une liste`);
    else {
      if (x.niveau !== 'textes' && ms.length < 2) e(`${ou} : au moins 2 mots`);
      const deja = new Set();
      ms.forEach((m, k) => {
        unMot(m, `${ou}.mots[${k}]`);
        if (deja.has(m?.mot)) e(`${ou}.mots[${k}] : « ${m.mot} » en double`);
        deja.add(m?.mot);
        mots += 1;
        if (x.niveau === 'syllabes' && texte(m?.mot) && !dechiffrable(m.mot, connuesJusqua(lecture, i), inv)) nonDechiffrables += 1;
      });
      if ((x.niveau === 'syllabes' || x.niveau === 'mots') && !ms.some((m) => m?.image) && !lettres.some((l) => l?.repere?.image)) a(`${ou} : aucun mot illustre (l'exercice « lire un mot » en a besoin)`);
    }

    const ps = x.phrases ?? [];
    const [pmin, pmax] = BORNES_PHRASES[x.niveau] ?? [0, 6];
    if (!Array.isArray(ps) || ps.length < pmin || ps.length > pmax) e(`${ou} : ${pmin} a ${pmax} phrases pour le niveau « ${x.niveau} »`);
    else ps.forEach((p, k) => {
      const op = `${ou}.phrases[${k}]`;
      if (!fermees(p, CLES_LECTURE.phrase, op)) return;
      if (!texte(p.texte) || !texte(p.fr)) e(`${op} : texte et fr attendus`);
      image(p.image, op);
      if (p.intrus != null) {
        if (!p.image || !Array.isArray(p.intrus) || p.intrus.length !== 2 || p.intrus.includes(p.image) || new Set(p.intrus).size !== 2) e(`${op} : intrus : 2 autres dessins, avec image`);
        else p.intrus.forEach((c) => image(c, op));
      }
    });

    if (x.niveau === 'textes' && !x.texte) e(`${ou} : texte attendu`);
    if (x.texte != null) {
      const ot = `${ou}.texte`;
      if (fermees(x.texte, CLES_LECTURE.texte, ot)) {
        if (!texte(x.texte.titre)) e(`${ot} : titre attendu`);
        const lignes = x.texte.phrases ?? [];
        if (!Array.isArray(lignes) || lignes.length < 3 || lignes.length > 5) e(`${ot} : 3 a 5 phrases`);
        else lignes.forEach((p, k) => { if (fermees(p, CLES_LECTURE.ligne, `${ot}.phrases[${k}]`) && (!texte(p.texte) || !texte(p.fr))) e(`${ot}.phrases[${k}] : texte et fr attendus`); });
        const qs = x.texte.questions ?? [];
        if (!Array.isArray(qs) || qs.length < 1 || qs.length > 4) e(`${ot} : 1 a 4 questions`);
        else qs.forEach((q, k) => {
          const oq = `${ot}.questions[${k}]`;
          if (!fermees(q, CLES_LECTURE.question, oq)) return;
          if (!texte(q.question) || !texte(q.fr)) e(`${oq} : question et fr attendus`);
          if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 4 || q.options.some((o) => !texte(o))) e(`${oq} : 2 a 4 options`);
          else if (new Set(q.options.map((o) => sansAccents(o).trim())).size !== q.options.length) e(`${oq} : options en double`);
          if (!Number.isInteger(q.reponse) || q.reponse < 0 || q.reponse >= (q.options?.length ?? 0)) e(`${oq} : reponse hors des options`);
        });
      }
    }
  });
  for (const l of alphabet) if (!enLettres.has(l)) e(`la lettre « ${l} » n'est presentee par aucune etape « lettres »`);
  for (const l of alphabet) if (!enSyllabes.has(l) && !VOYELLES.includes(l)) a(`la lettre « ${l} » n'a pas d'etape de dechiffrage`);
  if (nonDechiffrables) a(`${nonDechiffrables} mots des etapes « syllabes » emploient des lettres pas encore etudiees (permis, mais l'enfant aura besoin d'aide)`);
  return { erreurs, avert, chiffres: { etapes: etapes.length, mots, aVerifier } };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { MELODIES } = await import('../src/lib/musique/melodies.js');
  // Sans argument : les langues dont le cours existe (une langue pas encore
  // ecrite n'est pas une erreur, elle n'est simplement pas publiee).
  const nommees = process.argv.slice(2);
  const demandees = nommees.length ? nommees : LANGUES;
  let echec = false;
  for (const cle of demandees) {
    const f = join(RACINE, 'src/lib/langues', cle, 'cours.json');
    if (!existsSync(f)) {
      console.log(`${nommees.length ? '✗' : '·'} ${cle} : pas encore de cours`);
      if (nommees.length) echec = true;
      continue;
    }
    let cours;
    try { cours = JSON.parse(readFileSync(f, 'utf8')); } catch (err) { console.log(`✗ ${cle} : JSON illisible (${err.message})`); echec = true; continue; }
    const r = verifier(cours);
    const c = r.chiffres;
    console.log(`${r.erreurs.length ? '✗' : '✓'} ${cle} : ${c.lecons} lecons, ${c.mots} mots, ${c.fiches} fiches, ${c.aVerifier} elements a verifier, ${r.erreurs.length} erreurs, ${r.avert.length} avertissements`);
    // Les conversations et les chansons, si elles existent
    const lireSi = (nom) => { const g = join(RACINE, 'src/lib/langues', cle, nom); return existsSync(g) ? JSON.parse(readFileSync(g, 'utf8')) : null; };
    const conv = lireSi('conversations.json');
    const chants = lireSi('chansons.json');
    if (conv || chants) {
      const ea = verifierAnnexes(conv, chants, MELODIES);
      console.log(`   ${ea.length ? '✗' : '✓'} ${conv ? (conv.conversations ?? []).length : 0} conversations, ${chants ? (chants.chansons ?? []).length : 0} chansons, ${ea.length} erreurs`);
      for (const m of ea.slice(0, 40)) console.log(`   erreur : ${m}`);
      if (ea.length) echec = true;
    }
    // Lire et ecrire, s'il existe
    const lecture = lireSi('lecture.json');
    if (lecture) {
      const rl = verifierLecture(lecture, cle);
      const cl = rl.chiffres;
      console.log(`   ${rl.erreurs.length ? '✗' : '✓'} lire et ecrire : ${cl.etapes ?? 0} etapes, ${cl.mots ?? 0} mots, ${cl.aVerifier ?? 0} a verifier, ${rl.erreurs.length} erreurs, ${rl.avert.length} avertissements`);
      for (const m of rl.erreurs.slice(0, 40)) console.log(`   erreur : ${m}`);
      for (const m of rl.avert.slice(0, 15)) console.log(`   attention : ${m}`);
      if (rl.erreurs.length) echec = true;
    }
    for (const m of r.erreurs.slice(0, 60)) console.log(`   erreur : ${m}`);
    for (const m of r.avert.slice(0, 30)) console.log(`   attention : ${m}`);
    if (r.erreurs.length) echec = true;
  }
  process.exit(echec ? 1 : 0);
}
