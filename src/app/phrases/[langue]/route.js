import { languesOuvertes, leconsAPlat, lireConversations, lireCours } from '@/lib/langues';
import { normaliser } from '@/lib/langues/exercices';

// Les phrases du cours d'une langue, pour le traducteur (/traduire) : il les
// cherche dans le navigateur avant d'appeler le modele. Fichier statique.
// Une paire : [texte, fr], ou [texte, fr, 1] si elle attend encore la
// relecture d'un locuteur (« aVerifier »).
// Ce qu'on y met : les phrases des lecons, les repliques des dialogues et des
// scenes, les exemples du lexique, les repliques des conversations (les
// bonnes reponses seulement : une mauvaise reponse est juste en soi, mais
// fausse dans la scene) et les mots du lexique avec leurs sens.
export const dynamic = 'force-static';

export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}

export function GET(_req, { params }) {
  const cours = lireCours(params.langue);
  if (!cours) return new Response('Introuvable', { status: 404 });
  const p = [];
  const vus = new Set();
  const ajouter = (texte, fr, aVerifier) => {
    if (typeof texte !== 'string' || typeof fr !== 'string' || !texte.trim() || !fr.trim()) return;
    const k = `${normaliser(texte)}|${normaliser(fr)}`;
    if (vus.has(k)) return;
    vus.add(k);
    p.push(aVerifier ? [texte.trim(), fr.trim(), 1] : [texte.trim(), fr.trim()]);
  };
  for (const l of leconsAPlat(cours)) {
    for (const x of l.phrases ?? []) {
      ajouter(x.texte, x.fr, x.aVerifier);
      for (const v of x.variantesFr ?? []) ajouter(x.texte, v, x.aVerifier);
    }
    for (const r of l.dialogue?.repliques ?? []) ajouter(r.texte, r.fr, r.aVerifier || l.aVerifier);
    for (const r of l.scene?.echange ?? []) ajouter(r.texte, r.fr, r.aVerifier || l.aVerifier);
  }
  for (const m of cours.lexique) if (m.exemple) ajouter(m.exemple.texte, m.exemple.fr, m.aVerifier);
  for (const c of lireConversations(params.langue)) {
    for (const t of c.tours ?? []) {
      ajouter(t.texte, t.fr, t.aVerifier);
      for (const r of t.reponses ?? []) if (r.juste) ajouter(r.texte, r.fr, r.aVerifier);
    }
    if (c.fin) ajouter(c.fin.texte, c.fin.fr, c.fin.aVerifier);
  }
  // Un radical ou un suffixe (-angu, « mon ») ne se dit pas seul : il reste au dictionnaire.
  for (const m of cours.lexique) if (!/^-|-$/.test(m.mot.trim())) for (const fr of [m.fr, ...(m.autresFr ?? [])]) ajouter(m.mot, fr, m.aVerifier);
  return Response.json({ p }, { headers: { 'Cache-Control': 'public, max-age=86400' } });
}
