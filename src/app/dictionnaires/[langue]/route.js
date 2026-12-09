import { languesOuvertes, lireDictionnaire } from '@/lib/langues';

// Le dictionnaire entier d'une langue, en tableau compact, pour la recherche
// dans le navigateur. Fichier statique, telecharge seulement quand on cherche.
// Une entree : [mot, sens, nature, source, lecon, variete]
export const dynamic = 'force-static';

export function generateStaticParams() {
  return languesOuvertes().filter((c) => c.aDictionnaire).map((c) => ({ langue: c.langue }));
}

export function GET(_req, { params }) {
  const d = lireDictionnaire(params.langue);
  if (!d) return new Response('Introuvable', { status: 404 });
  const e = d.entrees.map((x) => [x.mot, x.sens.join(' ; '), x.nature ?? '', x.source === 'cours' ? 'c' : x.traduitDe ? 't' : '', x.lecon ?? '', x.variete ?? '']);
  return Response.json({ e }, { headers: { 'Cache-Control': 'public, max-age=86400' } });
}
