import { notFound } from 'next/navigation';

import { audiosPour, leconsAPlat, languesOuvertes, lireCours, motsConnusJusqua, phrasesJusqua, textesDeLecon } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { JoueurLecon } from '@/components/langues/JoueurLecon';

export const dynamicParams = false;

export function generateStaticParams() {
  return languesOuvertes().flatMap((c) => leconsAPlat(c).map((l) => ({ langue: c.langue, lecon: l.id })));
}

export function generateMetadata({ params }) {
  const c = lireCours(params.langue);
  const l = c && leconsAPlat(c).find((x) => x.id === params.lecon);
  if (!l) return {};
  return metadonnees({
    titre: `${c.meta.nom} : ${l.titre}`,
    description: `Une leçon de ${c.meta.nom.toLowerCase()} : ${l.titre}.`,
    chemin: `/${c.langue}/lecon/${l.id}`,
    robots: { index: false, follow: true },
  });
}

export default function PageLecon({ params }) {
  const c = lireCours(params.langue);
  if (!c) notFound();
  const toutes = leconsAPlat(c);
  const k = toutes.findIndex((x) => x.id === params.lecon);
  if (k < 0) notFound();
  const l = toutes[k];
  const unite = c.unites[l.iu];
  const lex = new Map(c.lexique.map((m) => [m.id, m]));
  const nouveaux = (l.nouveaux ?? []).map((id) => lex.get(id)).filter(Boolean);
  const connus = motsConnusJusqua(c, l.id);
  // Les phrases deja vues fournissent les tuiles intruses : les 40 dernieres suffisent.
  const autresPhrases = phrasesJusqua(c, l.id).filter((p) => !(l.phrases ?? []).includes(p)).slice(-40).map((p) => ({ texte: p.texte, fr: p.fr }));
  const fiche = l.fiche ? c.grammaire.find((f) => f.id === l.fiche) ?? null : null;
  const textes = [...textesDeLecon(c, l), ...connus.map((m) => m.mot)];
  const suivante = toutes[k + 1] ? `/${c.langue}/lecon/${toutes[k + 1].id}` : null;
  return (
    <JoueurLecon
      langue={{ cle: c.meta.cle, nom: c.meta.nom, couleur: c.meta.couleur }}
      lecon={{ id: l.id, titre: l.titre, type: l.type, phrases: l.phrases ?? [], dialogue: l.dialogue ?? null, exercices: l.exercices ?? [] }}
      nouveaux={nouveaux}
      connus={connus.map(({ id, mot, fr, autresFr, nature }) => ({ id, mot, fr, autresFr, nature }))}
      autresPhrases={autresPhrases}
      fiche={fiche}
      audios={audiosPour(c.langue, textes)}
      avance={l.iu >= 1}
      suivante={suivante}
      retour={`/${c.langue}`}
      culture={l.il === unite.lecons.length - 1 ? unite.culture : null}
    />
  );
}
