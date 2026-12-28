import Link from 'next/link';
import { notFound } from 'next/navigation';

import { languesOuvertes, lettreDe, lireCours, lireDictionnaire } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { Credits } from '@/components/langues/Credits';
import { Variete } from '@/components/langues/RechercheDico';
import { ancreMot } from '@/lib/langues/traducteur';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes()
    .filter((c) => c.aDictionnaire)
    .flatMap((c) => [...new Set(lireDictionnaire(c.langue).entrees.map((e) => lettreDe(e.mot)))].map((lettre) => ({ langue: c.langue, lettre })));
}
const nomLettre = (l) => (l === 'autres' ? 'autres signes' : l.toUpperCase());
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  if (!c) return {};
  return metadonnees({
    titre: `Mots en ${c.meta.nom.toLowerCase()} commençant par ${nomLettre(params.lettre)}`,
    description: `Les mots du ${c.meta.nom.toLowerCase()} qui commencent par ${nomLettre(params.lettre)}, traduits en français.`,
    chemin: `/${c.langue}/dictionnaire/${params.lettre}`,
  });
}

export default function PageLettre({ params }) {
  const c = lireCours(params.langue);
  const d = lireDictionnaire(params.langue);
  if (!d) notFound();
  const entrees = d.entrees.filter((e) => lettreDe(e.mot) === params.lettre);
  if (!entrees.length) notFound();
  // L'ancre d'un mot (le traducteur y renvoie), posee sur sa premiere entree seulement.
  const ancres = new Set();
  const ancre = (mot) => {
    const a = ancreMot(mot);
    if (ancres.has(a)) return undefined;
    ancres.add(a);
    return a;
  };
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} actif="dictionnaire" titre={`Les mots en ${nomLettre(params.lettre)}`} intro={`${entrees.length} mots en ${c.meta.nom.toLowerCase()}.`} etapes={[{ href: `/${c.langue}/dictionnaire`, libelle: 'Dictionnaire' }]} />
      <dl className="mx-auto mt-8 w-full max-w-4xl divide-y divide-nuit-900/10 rounded-2xl bg-paper px-4 ring-1 ring-nuit-900/10 sm:px-6">
        {entrees.map((e) => (
          <div key={`${e.mot}-${e.variete ?? ''}`} id={ancre(e.mot)} className="scroll-mt-24 py-3">
            <dt>
              <strong className="text-lg text-nuit-900">{e.mot}</strong>
              {e.nature && <span className="ml-2 text-xs text-ardoise">{e.nature}</span>}
              {e.pluriel && e.pluriel !== e.mot && <span className="ml-2 text-sm text-ardoise">pl. {e.pluriel}</span>}
              {e.variete && <Variete v={e.variete} />}
              {e.standard && e.standard !== e.mot && <span className="ml-2 text-sm text-ardoise">ailleurs en Afrique de l’Est : {e.standard}</span>}
            </dt>
            <dd className="text-nuit-800">{e.sens.join(' ; ')}</dd>
            {e.exemple && <dd className="mt-1 text-sm"><em className="text-nuit-900">{e.exemple.texte}</em> <span className="text-ardoise">{e.exemple.fr}</span></dd>}
            <dd className="mt-1 text-xs text-ardoise">
              {e.source === 'cours' && e.lecon ? <Link href={`/${c.langue}/lecon/${e.lecon}`} className="font-semibold text-teal-700">Dans le cours</Link> : null}
              {e.lien && <a href={e.lien} rel="noopener noreferrer" className="underline">{e.source === 'wiktionnaire' ? 'Wiktionnaire' : e.source === 'wiktionary' ? 'Wiktionary' : e.source === 'gatitos' ? 'GATITOS' : 'Source'}</a>}
              {e.source === 'programme-national' && <span>Manuels du programme national{e.aVerifier ? ' · sens à confirmer' : ''}</span>}
              {(e.source === 'corpus' || e.source === 'cours') && e.aVerifier && <span>Sens à confirmer</span>}
              {e.traduitDe && <span> · sens traduit de l’anglais</span>}
              {e.source === 'gatitos' && e.aVerifier && <span> · sens à confirmer</span>}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6"><Credits credits={d.credits} /></div>
    </main>
  );
}
