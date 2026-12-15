import { languesOuvertes, lireDictionnaire } from '@/lib/langues';

// Le dictionnaire entier d'une langue, en tableau compact, pour la recherche
// dans le navigateur. Fichier statique, telecharge seulement quand on cherche.
// Une entree : [mot, sens, nature, source, lecon, variete, standard]
// standard : la forme est-africaine d'un mot kiswahili ecrit selon le programme
// national (chakula pour cakula) : la recherche la trouve aussi.
// source : c = cours, p = manuels du programme national, t = sens traduit de l'anglais
export const dynamic = 'force-static';

export function generateStaticParams() {
  return languesOuvertes().filter((c) => c.aDictionnaire).map((c) => ({ langue: c.langue }));
}

export function GET(_req, { params }) {
  const d = lireDictionnaire(params.langue);
  if (!d) return new Response('Introuvable', { status: 404 });
  const e = d.entrees.map((x) => [x.mot, x.sens.join(' ; '), x.nature ?? '', x.source === 'cours' ? 'c' : x.source === 'programme-national' ? 'p' : x.traduitDe ? 't' : '', x.lecon ?? '', x.variete ?? '', x.standard ?? '']);
  return Response.json({ e }, { headers: { 'Cache-Control': 'public, max-age=86400' } });
}
