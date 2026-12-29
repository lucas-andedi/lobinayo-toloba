// L'index des mots d'une langue, pour la lecture « touche un mot » (TexteTouchable).
// Fichier statique, charge une fois par le navigateur : { forme normalisee: [mot, sens, idDuCours|null] }.
import { languesOuvertes, lireCours, lireDictionnaire } from '@/lib/langues';
import { normaliser } from '@/lib/langues/exercices';

export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}

export function GET(_req, { params }) {
  const c = lireCours(params.langue);
  if (!c) return new Response('{}', { status: 404 });
  const index = {};
  const ajouter = (forme, mot, sens, id) => {
    const k = normaliser(forme).replace(/^-/, '');
    if (k && !index[k]) index[k] = [mot, sens.slice(0, 2).join(', '), id];
  };
  for (const m of c.lexique) {
    ajouter(m.mot, m.mot, [m.fr, ...(m.autresFr || [])], m.id);
    if (m.pluriel) ajouter(m.pluriel, m.mot, [`${m.fr} (pluriel)`], m.id);
  }
  for (const e of lireDictionnaire(params.langue)?.entrees || []) {
    if (!e.aVerifier) ajouter(e.mot, e.mot, e.sens || [], null);
  }
  return Response.json(index, { headers: { 'Cache-Control': 'public, max-age=86400' } });
}
