import { notFound } from 'next/navigation';

import { languesOuvertes, lireCours } from '@/lib/langues';
import { MODES, modeDe } from '@/lib/langues/pratique';
import { donneesPratique } from '@/lib/langues/pratique-serveur';
import { metadonnees } from '@/lib/seo';
import { Activite } from '@/components/langues/pratique/Activite';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().flatMap((c) => MODES.map((m) => ({ langue: c.langue, mode: m.cle })));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const m = modeDe(params.mode);
  if (!c || !m) return {};
  return metadonnees({ titre: `${m.nom} · ${c.meta.nom}`, description: m.detail, chemin: `/${c.langue}/pratiquer/${m.cle}`, robots: { index: false, follow: true } });
}

export default function PageActivite({ params }) {
  const d = donneesPratique(params.langue);
  if (!d || !modeDe(params.mode)) notFound();
  return (
    <main className="min-h-screen bg-creme">
      <Activite langue={d.langue} lexique={d.lexique} audios={d.audios} mode={params.mode} />
    </main>
  );
}
