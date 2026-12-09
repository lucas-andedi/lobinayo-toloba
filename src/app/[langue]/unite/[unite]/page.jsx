import Link from 'next/link';
import { notFound } from 'next/navigation';

import { audiosPour, languesOuvertes, lireCours, textesDeLecon } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { EnteteLangue } from '@/components/langues/EnteteLangue';
import { FicheGrammaire, Paragraphes } from '@/components/langues/Fiche';
import { BoutonVoix, FournisseurVoix } from '@/components/langues/Voix';
import { Scene } from '@/components/scenes/Scene';

export const dynamicParams = false;

export function generateStaticParams() {
  return languesOuvertes().flatMap((c) => c.unites.map((u) => ({ langue: c.langue, unite: u.id })));
}

export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const u = c?.unites.find((x) => x.id === params.unite);
  if (!u) return {};
  return metadonnees({
    titre: `${c.meta.nom} : ${u.titre} (le guide)`,
    description: `${u.objectif} Les mots, les phrases utiles et la règle de grammaire de l’unité, en ${c.meta.nom.toLowerCase()}.`,
    chemin: `/${c.langue}/unite/${u.id}`,
  });
}

/** Le guide d'une unite : tout ce qu'elle enseigne, a relire quand on veut. */
export default function PageUnite({ params }) {
  const c = lireCours(params.langue);
  const iu = c ? c.unites.findIndex((x) => x.id === params.unite) : -1;
  if (iu < 0) notFound();
  const u = c.unites[iu];
  const lex = new Map(c.lexique.map((m) => [m.id, m]));
  const mots = u.lecons.flatMap((l) => (l.nouveaux ?? []).map((id) => lex.get(id))).filter(Boolean);
  const phrases = u.lecons.flatMap((l) => l.phrases ?? []);
  const fiches = (u.grammaire ?? []).map((id) => c.grammaire.find((f) => f.id === id)).filter(Boolean);
  const dialogue = u.lecons.find((l) => l.dialogue)?.dialogue;
  const audios = audiosPour(c.langue, u.lecons.flatMap((l) => textesDeLecon(c, l)));
  const voisine = (n) => c.unites[iu + n];
  return (
    <main className="pb-10">
      <EnteteLangue cours={c} titre={`Unité ${iu + 1} : ${u.titre}`} intro={u.objectif} etapes={[{ href: `/${c.langue}/unite/${u.id}`, libelle: `Unité ${iu + 1}` }]} />
      <FournisseurVoix audios={audios}>
        <div className="mx-auto mt-8 grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0 space-y-10">
            {u.lecons.some((l) => l.scene) && (
              <section aria-labelledby="histoire">
                <h2 id="histoire" className="font-display text-2xl font-bold text-nuit-900">L’histoire de l’unité</h2>
                <ol className="mt-4 grid gap-4 sm:grid-cols-2">
                  {u.lecons.filter((l) => l.scene).map((l, k) => (
                    <li key={l.id} className="overflow-hidden rounded-3xl bg-paper shadow-soft ring-1 ring-nuit-900/5">
                      <Scene scene={l.scene} className="block h-auto w-full" titre={l.scene.recit} />
                      <div className="p-4">
                        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: c.meta.couleur }}>Épisode {k + 1} · {l.titre}</p>
                        <p className="mt-1 leading-relaxed text-nuit-800">{l.scene.recit}</p>
                        {(l.scene.echange ?? []).length > 0 && (
                          <ul className="mt-2 space-y-1 text-sm">
                            {l.scene.echange.map((r, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <BoutonVoix texte={r.texte} lent={false} />
                                <span><strong className="text-nuit-900">{r.qui} :</strong> {r.texte} <span className="text-ardoise">({r.fr})</span></span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}
            <section aria-labelledby="mots">
              <h2 id="mots" className="font-display text-2xl font-bold text-nuit-900">Les mots</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {mots.map((m) => (
                  <li key={m.id} className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 ring-1 ring-nuit-900/10">
                    <BoutonVoix texte={m.mot} lent={false} />
                    <span className="min-w-0">
                      <span className="block font-semibold text-nuit-900">{m.mot}{m.pluriel ? <span className="font-normal text-ardoise"> · pl. {m.pluriel}</span> : null}</span>
                      <span className="block text-ardoise">{m.fr}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="phrases">
              <h2 id="phrases" className="font-display text-2xl font-bold text-nuit-900">Les phrases à savoir dire</h2>
              <ul className="mt-4 space-y-2">
                {phrases.map((p) => (
                  <li key={p.texte} className="flex items-start gap-3 rounded-2xl bg-paper px-4 py-3 ring-1 ring-nuit-900/10">
                    <BoutonVoix texte={p.texte} lent={false} />
                    <span><span className="block font-semibold text-nuit-900">{p.texte}</span><span className="block text-ardoise">{p.fr}</span></span>
                  </li>
                ))}
              </ul>
            </section>
            {fiches.map((f) => (
              <section key={f.id} aria-labelledby={f.id} className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: c.meta.couleur }}>La règle</p>
                <h2 id={f.id} className="mt-1 font-display text-2xl font-bold text-nuit-900">{f.titre}</h2>
                <p className="mt-1 text-nuit-700">{f.resume}</p>
                <div className="mt-5"><FicheGrammaire fiche={f} Voix={BoutonVoix} couleur={c.meta.couleur} /></div>
              </section>
            ))}
            {dialogue && (
              <section aria-labelledby="scene">
                <h2 id="scene" className="font-display text-2xl font-bold text-nuit-900">La scène</h2>
                <p className="mt-2 text-nuit-700">{dialogue.contexte}</p>
                <ol className="mt-4 space-y-2">
                  {dialogue.repliques.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 rounded-2xl bg-paper px-4 py-3 ring-1 ring-nuit-900/10">
                      <BoutonVoix texte={r.texte} lent={false} />
                      <span>
                        <span className="block text-xs font-bold uppercase text-ardoise">{dialogue.personnes[r.qui]}</span>
                        <span className="block font-semibold text-nuit-900">{r.texte}</span>
                        <span className="block text-ardoise">{r.fr}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl p-5 text-creme shadow-card" style={{ background: c.meta.couleur }}>
              <p className="text-xs font-bold uppercase tracking-wider text-creme/80">Le savais-tu ?</p>
              <h2 className="mt-1 font-display text-xl font-bold text-creme">{u.culture.titre}</h2>
              <div className="mt-2 space-y-2 leading-relaxed text-creme/90"><Paragraphes texte={u.culture.texte} /></div>
            </div>
            <Link href={`/${c.langue}/lecon/${u.lecons[0].id}`} className="flex min-h-[52px] items-center justify-center rounded-2xl bg-teal-500 px-4 font-display text-lg font-bold text-white shadow-[0_4px_0_#0E6B5A] hover:bg-teal-400">
              Faire les leçons
            </Link>
            <nav className="rounded-3xl bg-paper p-4 ring-1 ring-nuit-900/10" aria-label="La même unité dans les autres langues">
              <p className="text-sm font-bold text-nuit-900">« {u.titre} » dans les autres langues</p>
              <ul className="mt-2 space-y-1">
                {languesOuvertes().filter((o) => o.langue !== c.langue).map((o) => (
                  <li key={o.langue}>
                    <Link href={`/${o.langue}/unite/${u.id}`} className="inline-flex min-h-[40px] items-center gap-2 font-semibold text-nuit-800 hover:text-nuit-900">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: o.meta.couleur }} aria-hidden />
                      {o.meta.nom} : {o.unites.find((x) => x.id === u.id)?.titre ?? u.titre}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav className="flex justify-between gap-2 text-sm font-semibold" aria-label="Unités voisines">
              {voisine(-1) ? <Link href={`/${c.langue}/unite/${voisine(-1).id}`} className="text-teal-700">← {voisine(-1).titre}</Link> : <span />}
              {voisine(1) ? <Link href={`/${c.langue}/unite/${voisine(1).id}`} className="text-teal-700">{voisine(1).titre} →</Link> : <span />}
            </nav>
          </aside>
        </div>
      </FournisseurVoix>
    </main>
  );
}
