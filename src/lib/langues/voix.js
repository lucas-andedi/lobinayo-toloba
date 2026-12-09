// LOBINAYO Toloba. Ce que les locuteurs enregistrent : la liste des textes et
// leurs identifiants (sha1 de « <langue>|<texte> », 10 signes). Partage par
// l'outil d'export (outils/voix/exporter-textes.mjs), par la liste du studio
// (/studio/textes/<langue>) et, cote serveur, par l'API qui verifie chaque envoi.
import { createHash } from 'node:crypto';

/** L'identifiant d'un texte : 10 signes, les memes partout. */
export const idTexte = (langue, texte) => createHash('sha1').update(`${langue}|${String(texte).trim()}`).digest('hex').slice(0, 10);

export const PRIORITES = { 1: 'niveau 1 : mots et phrases', 2: 'niveau 1 : exemples, situations, conversations', 3: 'niveau 2 : mots et phrases', 4: 'niveau 2 et grammaire', 5: 'mots en plus' };

// Le ton a donner, devine a la ponctuation : la voix d'une question monte.
function ton(texte, genre) {
  if (genre === 'mot') return 'mot seul, clair, comme dans un dictionnaire';
  if (/\?\s*$/.test(texte)) return 'question';
  if (/!\s*$/.test(texte)) return 'exclamation, vivant';
  return 'naturel, comme on parle';
}

/**
 * Tout ce qui merite une voix dans une langue, une seule fois, par ordre de
 * priorite : [{ id, priorite, genre, texte, traduction, ton, ou }].
 */
export function textesAEnregistrer(langue, cours, conv) {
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
  return [...textes.values()].sort((a, b) => a.priorite - b.priorite || a.ou.localeCompare(b.ou) || a.genre.localeCompare(b.genre));
}

