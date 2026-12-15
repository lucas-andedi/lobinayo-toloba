// Le contenu ORIGINAL d'un fichier de langue (sans les corrections de
// l'administration), pour l'editeur de Contenus : les chemins des corrections
// designent des positions dans ces fichiers-la. Rendu une fois a la
// construction ; le contenu est public de toute facon (le site l'affiche).
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { LANGUES } from '@/lib/langues/langues';

export const dynamic = 'force-static';
export const dynamicParams = false;

const FICHIERS = ['cours', 'conversations', 'chansons', 'dictionnaire'];
const DOSSIER = join(process.cwd(), 'src', 'lib', 'langues');
const chemin = (langue, fichier) => join(DOSSIER, langue, `${fichier}.json`);

export function generateStaticParams() {
  return LANGUES.flatMap((l) => FICHIERS.filter((f) => existsSync(chemin(l.cle, f))).map((f) => ({ langue: l.cle, fichier: f })));
}

export function GET(_req, { params }) {
  const { langue, fichier } = params;
  if (!LANGUES.some((l) => l.cle === langue) || !FICHIERS.includes(fichier) || !existsSync(chemin(langue, fichier))) {
    return new Response('Introuvable', { status: 404 });
  }
  return new Response(readFileSync(chemin(langue, fichier), 'utf8'), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
