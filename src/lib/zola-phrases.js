// Ce que Zola peut dire quand on le touche (serveur seulement : lit les cours).
//
// Des phrases courtes des lecons, relues, dans les quatre langues, avec leur
// traduction et leur voix quand elle existe. Le choix est fixe (pas de hasard
// ici : la page serveur et la page du navigateur doivent etre identiques) ;
// c'est le navigateur qui tire au sort, au toucher.
import { audiosPour, languesOuvertes, leconsAPlat } from '@/lib/langues';

const PAR_LANGUE = 18;

export function phrasesZola() {
  const out = [];
  for (const c of languesOuvertes()) {
    const vues = new Set();
    const candidates = [];
    for (const l of leconsAPlat(c)) {
      for (const p of l.phrases ?? []) {
        const t = String(p.texte || '').trim();
        if (!t || !p.fr || t.length > 48 || vues.has(t)) continue;
        vues.add(t);
        candidates.push({ texte: t, fr: p.fr });
      }
    }
    // Reparties le long du cours : des salutations du debut aux phrases de la fin.
    const pas = Math.max(1, Math.floor(candidates.length / PAR_LANGUE));
    const choisies = candidates.filter((_, i) => i % pas === 0).slice(0, PAR_LANGUE);
    const audios = audiosPour(c.langue, choisies.map((p) => p.texte));
    for (const p of choisies) out.push({ l: c.langue, nom: c.meta.nom, texte: p.texte, fr: p.fr, son: audios[p.texte] || null });
  }
  return out;
}
