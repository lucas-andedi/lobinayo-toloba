import Link from 'next/link';
import { notFound } from 'next/navigation';

import { languesOuvertes, lettreDe, lireCours, lireDictionnaire } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { RechercheDico } from '@/components/langues/RechercheDico';
import { Credits } from '@/components/langues/Credits';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().filter((c) => c.aDictionnaire).map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const d = lireDictionnaire(params.langue);
  if (!d) return {};
  return metadonnees({
    titre: `Dictionnaire ${c.meta.nom.toLowerCase()}–français et français–${c.meta.nom.toLowerCase()}`,
    description: `${d.entrees.length.toLocaleString('fr')} mots en ${c.meta.nom.toLowerCase()} traduits en français, à chercher dans les deux sens. Gratuit.`,
    chemin: `/${c.langue}/dictionnaire`,
  });
}

export default function PageDictionnaire({ params }) {
  const c = lireCours(params.langue);
  const d = lireDictionnaire(params.langue);
  if (!d) notFound();
  const parLettre = new Map();
  for (const e of d.entrees) parLettre.set(lettreDe(e.mot), (parLettre.get(lettreDe(e.mot)) ?? 0) + 1);
  const lettres = [...parLettre.keys()].sort((a, b) => (a === 'autres' ? 1 : b === 'autres' ? -1 : a.localeCompare(b)));
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="dictionnaire" titre="Le dictionnaire" intro={`${d.entrees.length.toLocaleString('fr')} mots en ${c.meta.nom.toLowerCase()}, à chercher en français ou dans la langue.`} />
      <div className="mx-auto mt-8 w-full max-w-4xl px-4 sm:px-6">
        <RechercheDico langue={{ cle: c.meta.cle, nom: c.meta.nom }} />
        <nav aria-label="Feuilleter par lettre" className="mt-10">
          <h2 className="font-display text-xl font-bold text-nuit-900">Feuilleter</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {lettres.map((l) => (
              <li key={l}>
                <Link href={`/${c.langue}/dictionnaire/${l}`} className="inline-flex min-h-[44px] min-w-[44px] flex-col items-center justify-center rounded-xl bg-paper px-3 ring-1 ring-nuit-900/10 hover:bg-white">
                  <span className="font-display text-lg font-bold uppercase text-nuit-900">{l === 'autres' ? '…' : l}</span>
                  <span className="text-[11px] text-ardoise">{parLettre.get(l)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Credits credits={d.credits} />
      </div>
    </main>
  );
}
