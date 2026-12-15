import { join } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';

import { languesOuvertes, lireConversations, lireCours, lireLecture } from '@/lib/langues';
import { textesAEnregistrer } from '@/lib/langues/voix';

// La liste a enregistrer d'une langue, pour le studio : fichier statique,
// regenere a chaque deploiement (le cours grandit, la liste suit ; les
// identifiants des textes deja enregistres ne changent pas).
// Une entree : [id, texte, traduction, ton, priorite, ou]
export const dynamic = 'force-static';

export function generateStaticParams() {
  return languesOuvertes().map((c) => ({ langue: c.langue }));
}

// Le dictionnaire tel quel (lireDictionnaire le reformate et ajoute le lexique) :
// seules ses entrees « programme-national » vont au studio.
function dictionnaireBrut(langue) {
  const f = join(process.cwd(), 'src', 'lib', 'langues', langue, 'dictionnaire.json');
  try {
    return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null;
  } catch {
    return null;
  }
}

export function GET(_req, { params }) {
  const cours = lireCours(params.langue);
  if (!cours) return new Response('Introuvable', { status: 404 });
  const t = textesAEnregistrer(params.langue, cours, { conversations: lireConversations(params.langue) }, lireLecture(params.langue), dictionnaireBrut(params.langue)).map((x) => [x.id, x.texte, x.traduction, x.ton, x.priorite, x.ou]);
  return Response.json({ t });
}
