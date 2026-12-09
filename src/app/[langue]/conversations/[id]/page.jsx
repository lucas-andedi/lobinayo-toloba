import { notFound } from 'next/navigation';

import { audiosPour, languesOuvertes, lireConversations, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { JoueurConversation } from '@/components/langues/JoueurConversation';
import { Scene } from '@/components/scenes/Scene';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().flatMap((c) => lireConversations(c.langue).map((x) => ({ langue: c.langue, id: x.id })));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const x = lireConversations(params.langue).find((y) => y.id === params.id);
  if (!c || !x) return {};
  return metadonnees({ titre: `${c.meta.nom} : ${x.titre}`, description: x.objectif, chemin: `/${c.langue}/conversations/${x.id}` });
}

export default function PageConversation({ params }) {
  const c = lireCours(params.langue);
  const x = lireConversations(params.langue).find((y) => y.id === params.id);
  if (!c || !x) notFound();
  const textes = [...x.tours.flatMap((t) => [t.texte, ...t.reponses.map((r) => r.texte)]), x.fin?.texte].filter(Boolean);
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="conversations" titre={x.titre} etapes={[{ href: `/${c.langue}/conversations`, libelle: 'Conversations' }]} />
      <div className="mx-auto mt-6 w-full max-w-6xl px-4 sm:px-6">
        <JoueurConversation
          langue={{ cle: c.meta.cle, nom: c.meta.nom, couleur: c.meta.couleur }}
          conversation={x}
          audios={audiosPour(c.langue, textes)}
          illustration={x.scene ? <Scene scene={x.scene} className="block h-auto w-full" titre={x.scene.recit} /> : null}
        />
      </div>
    </main>
  );
}
