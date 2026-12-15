// LOBINAYO Toloba. Ce que les locuteurs enregistrent : la liste des textes et
// leurs identifiants (sha1 de « <langue>|<texte> », 10 signes). Partage par
// l'outil d'export (outils/voix/exporter-textes.mjs), par la liste du studio
// (/studio/textes/<langue>) et, cote serveur, par l'API qui verifie chaque envoi.
import { createHash } from 'node:crypto';

/** L'identifiant d'un texte : 10 signes, les memes partout. */
export const idTexte = (langue, texte) => createHash('sha1').update(`${langue}|${String(texte).trim()}`).digest('hex').slice(0, 10);

export const PRIORITES = { 0: 'lire et écrire : lettres-sons et syllabes', 1: 'niveau 1 : mots et phrases (et mots à lire)', 2: 'niveau 1 : exemples, situations, conversations', 3: 'niveau 2 : mots et phrases', 4: 'niveau 2 et grammaire', 5: 'mots en plus (dont les mots des manuels du programme national)' };

// Le ton a donner, devine a la ponctuation : la voix d'une question monte.
function ton(texte, genre) {
  if (genre === 'son') return 'le SON de la lettre, comme le maître à l’école (pas son nom) : bref, net, deux fois de suite';
  if (genre === 'syllabe') return 'syllabe seule, nette, comme on la lit au tableau';
  if (genre === 'mot') return 'mot seul, clair, comme dans un dictionnaire';
  if (/\?\s*$/.test(texte)) return 'question';
  if (/!\s*$/.test(texte)) return 'exclamation, vivant';
  return 'naturel, comme on parle';
}

/**
 * Tout ce qui merite une voix dans une langue, une seule fois, par ordre de
 * priorite : [{ id, priorite, genre, texte, traduction, ton, ou }].
 *
 * lecture (facultatif) : le parcours « Lire et ecrire » (lecture.json). Ses
 * lettres-sons et ses syllabes passent avant tout (priorite 0) : un enfant
 * qui apprend a lire en a besoin des la premiere etape, et rien ne les
 * remplace ; ses mots et ses phrases vont avec le niveau 1, ses petits textes
 * avec les exemples. Les identifiants ne dependent que du texte : ceux des
 * textes deja enregistres ne changent pas.
 */
export function textesAEnregistrer(langue, cours, conv, lecture = null, dictionnaire = null) {
  const textes = new Map();
  const ajouter = (texte, fr, genre, priorite, ou) => {
    const t = String(texte ?? '').trim();
    if (!t || t.includes('___')) return;
    const id = idTexte(langue, t);
    const avant = textes.get(id);
    if (avant && avant.priorite <= priorite) return;
    textes.set(id, { id, priorite, genre, texte: t, traduction: String(fr ?? '').trim(), ton: ton(t, genre), ou });
  };

  // Ou chaque mot est enseigne (pour la priorite : niveau 1 d'abord).
  const niveauDe = new Map();
  for (const u of cours.unites) for (const l of u.lecons) for (const id of l.nouveaux ?? []) niveauDe.set(id, { niveau: Number(u.id.slice(1)) <= 10 ? 1 : 2, ou: l.id });
  for (const m of cours.lexique) {
    const n = niveauDe.get(m.id) ?? { niveau: 2, ou: '' };
    ajouter(m.mot, m.fr, 'mot', n.niveau === 1 ? 1 : 3, n.ou);
    if (m.exemple) ajouter(m.exemple.texte, m.exemple.fr, 'exemple', n.niveau === 1 ? 2 : 4, n.ou);
  }
  for (const u of cours.unites) {
    const n1 = Number(u.id.slice(1)) <= 10;
    for (const l of u.lecons) {
      for (const p of l.phrases ?? []) ajouter(p.texte, p.fr, 'phrase', n1 ? 1 : 3, l.id);
      for (const r of l.scene?.echange ?? []) ajouter(r.texte, r.fr, 'replique', n1 ? 1 : 3, l.id);
      for (const r of l.dialogue?.repliques ?? []) ajouter(r.texte, r.fr, 'replique', n1 ? 1 : 3, l.id);
      for (const x of l.situations ?? []) for (const o of x.options) ajouter(o, '', 'phrase', n1 ? 2 : 4, l.id);
      for (const m of l.plusLoin ?? []) ajouter(m.mot, m.fr, 'mot', 5, l.id);
    }
  }
  for (const s of cours.prononciation?.sons ?? []) ajouter(s.exemple, s.fr, 'mot', 1, 'sons');
  for (const f of cours.grammaire) for (const b of f.blocs) if (b.type === 'exemples') for (const x of b.exemples) ajouter(x.texte, x.fr, 'exemple', 4, f.id);
  for (const p of cours.proverbes ?? []) if (!p.aVerifier) ajouter(p.texte, p.fr, 'proverbe', 4, 'proverbes');
  for (const c of conv?.conversations ?? []) {
    for (const t of c.tours) {
      ajouter(t.texte, t.fr, 'replique', 2, c.id);
      for (const r of t.reponses) ajouter(r.texte, r.fr, 'replique', 2, c.id);
    }
    if (c.fin) ajouter(c.fin.texte, c.fin.fr, 'replique', 2, c.id);
  }
  for (const e of lecture?.etapes ?? []) {
    const ou = `lire-${e.id}`;
    for (const l of e.lettres ?? []) {
      ajouter(l.graphie, `la lettre-son ${l.graphie} (${l.comme})`, 'son', 0, ou);
      if (l.repere) ajouter(l.repere.mot, l.repere.fr, 'mot', 1, ou);
    }
    for (const s of e.syllabes ?? []) ajouter(s, 'syllabe', 'syllabe', 0, ou);
    for (const m of e.mots ?? []) ajouter(m.mot, m.fr, 'mot', 1, ou);
    for (const p of e.phrases ?? []) ajouter(p.texte, p.fr, 'phrase', 1, ou);
    for (const p of e.texte?.phrases ?? []) ajouter(p.texte, p.fr, 'phrase', 2, ou);
    for (const q of e.texte?.questions ?? []) ajouter(q.question, q.fr, 'phrase', 2, ou);
  }
  // Les mots des manuels du programme national (dictionnaire.json, contrat §11)
  // et leurs exemples : en dernier, ils completent la voix de la langue.
  // Un radical (« -soma ») ne se prononce pas seul : on le laisse.
  for (const e of dictionnaire?.entrees ?? []) {
    if (e.source !== 'programme-national' || /^-|-$/.test(String(e.mot).trim())) continue;
    ajouter(e.mot, e.sens?.[0], 'mot', 5, 'programme national');
    const ex = typeof e.exemple === 'string' ? { texte: e.exemple, fr: e.exempleFr } : e.exemple;
    if (ex?.texte) ajouter(ex.texte, ex.fr, 'phrase', 5, 'programme national');
  }
  return [...textes.values()].sort((a, b) => a.priorite - b.priorite || a.ou.localeCompare(b.ou) || a.genre.localeCompare(b.genre));
}

