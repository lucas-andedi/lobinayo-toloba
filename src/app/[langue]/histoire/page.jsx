import Link from 'next/link';
import { notFound } from 'next/navigation';

import { languesOuvertes, leconsAPlat, lireChansons, lireConversations, lireCours, lireDictionnaire, lireHistoire } from '@/lib/langues';
const nombre = (n) => Number(n || 0).toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0');
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';

export const dynamicParams = false;
export function generateStaticParams() {
  return languesOuvertes().filter((c) => c.aHistoire).map((c) => ({ langue: c.langue }));
}
export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const h = c && lireHistoire(c.langue);
  if (!h) return {};
  return metadonnees({ titre: `Histoire du ${c.meta.nom.toLowerCase()} et de son peuple`, description: h.chapeau, chemin: `/${c.langue}/histoire` });
}

const ancre = (titre) => titre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Ou en est la langue sur Toloba : chiffres lus dans les cours, au moment du rendu. */
function avancement(c) {
  const lecons = leconsAPlat(c).length;
  const mots = lireDictionnaire(c.langue)?.entrees.length ?? c.lexique.length;
  const conversations = lireConversations(c.langue).length;
  const chansons = lireChansons(c.langue).length;
  return [
    [nombre(lecons), 'leçons illustrées', `/${c.langue}`],
    [nombre(mots), 'mots au dictionnaire', c.aDictionnaire ? `/${c.langue}/dictionnaire` : null],
    [nombre(conversations), 'conversations à jouer', conversations ? `/${c.langue}/conversations` : null],
    [nombre(chansons), 'chansons', chansons ? `/${c.langue}/chansons` : null],
    ['18', 'voix de synthèse', '/voix-de-synthese/studio'],
    ['Oui', 'traducteur et transcription de la parole', '/traduire'],
  ];
}

export default function PageHistoire({ params }) {
  const c = lireCours(params.langue);
  const h = c && lireHistoire(c.langue);
  if (!h) notFound();
  const parties = h.parties?.length ? h.parties : [{ cle: 'langue', titre: null, sections: h.sections }];
  const nom = c.meta.nom.toLowerCase();
  return (
    <main className="pb-12">
      <EnteteLangue cours={c} actif="histoire" titre={`L’histoire du ${nom} et de son peuple`} intro={h.chapeau} />
      <div className="mx-auto mt-8 grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="min-w-0 max-w-3xl">
          {parties.length > 1 && (
            <nav aria-label="Sommaire" className="mb-10 rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
              <h2 className="font-display text-lg font-bold text-nuit-900">Sommaire</h2>
              <ol className="mt-3 grid gap-4 sm:grid-cols-3">
                {parties.map((p, i) => (
                  <li key={p.cle}>
                    <a href={`#${p.cle}`} className="font-display font-bold text-nuit-900 underline-offset-4 hover:underline">{i + 1}. {p.titre}</a>
                    <ul className="mt-1 space-y-0.5 text-sm text-ardoise">
                      {p.sections.map((s) => <li key={s.titre}><a href={`#${ancre(s.titre)}`} className="hover:underline">{s.titre}</a></li>)}
                    </ul>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {parties.map((p, i) => (
            <div key={p.cle} id={p.cle} className="scroll-mt-6">
              {p.titre && (
                <h2 className="mb-6 mt-2 inline-flex items-center gap-3 rounded-2xl px-4 py-2 font-display text-3xl font-bold text-white" style={{ background: c.meta.couleur }}>
                  <span className="text-xl opacity-80">{i + 1}</span> {p.titre}
                </h2>
              )}
              {p.sections.map((s) => (
                <section key={s.titre} id={ancre(s.titre)} className="mb-8 scroll-mt-6">
                  <h3 className="font-display text-2xl font-bold text-nuit-900">{s.titre}</h3>
                  {s.paragraphes.map((x) => (
                    <p key={x.slice(0, 40)} className="mt-3 text-lg leading-relaxed text-nuit-800">{x}</p>
                  ))}
                </section>
              ))}
            </div>
          ))}
        </article>
        <aside className="grid h-fit gap-6">
          <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5" aria-label={`Le ${nom} sur Toloba`}>
            <h2 className="font-display text-xl font-bold text-nuit-900">Le {nom} sur Toloba</h2>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {avancement(c).map(([n, l, href]) => {
                const corps = (
                  <>
                    <span className="block font-display text-2xl font-bold" style={{ color: c.meta.couleur }}>{n}</span>
                    <span className="block text-sm leading-snug text-nuit-800">{l}</span>
                  </>
                );
                return (
                  <li key={l} className="rounded-2xl bg-creme p-3">
                    {href ? <Link prefetch={false} href={href} className="block hover:opacity-80">{corps}</Link> : corps}
                  </li>
                );
              })}
            </ul>
          </section>
          {h.reperes?.length > 0 && (
            <section className="rounded-3xl bg-or-50 p-5 ring-1 ring-nuit-900/5">
              <h2 className="font-display text-xl font-bold text-nuit-900">Quelques dates</h2>
              <ol className="mt-4 space-y-4">
                {h.reperes.map((r) => (
                  <li key={r.date + r.texte.slice(0, 20)}>
                    <p className="inline-block rounded-full bg-paper px-3 py-0.5 text-sm font-bold text-nuit-900 shadow-soft">{r.date}</p>
                    <p className="mt-1 leading-snug text-nuit-800">{r.texte}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </aside>
      </div>
      {h.sources?.length > 0 && (
        <section className="mx-auto mt-4 w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
            <h2 className="font-display text-lg font-bold text-nuit-900">Pour aller plus loin</h2>
            <ul className="mt-2 space-y-1 text-sm text-ardoise">
              {h.sources.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
