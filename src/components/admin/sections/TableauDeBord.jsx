'use client';

// Le tableau de bord : ce qui demande une action aujourd'hui, l'audience de la
// semaine, et l'avancee de la collecte des voix langue par langue.

import { AudioLines, BookOpenText, ClipboardList, Eye, Flag, Headphones, Radio, Timer, Users } from 'lucide-react';

import {
  Barre, Bouton, Carte, Chargement, Chiffre, COULEUR_LANGUE, CLES_LANGUES, duree, Erreur, Graphique, jourCourt, NOM_LANGUE, nombre, useCharger,
} from '../outils';

function Tuile({ onClick, ...p }) {
  if (!onClick) return <Chiffre {...p} />;
  return (
    <button type="button" onClick={onClick} className="block w-full rounded-2xl text-left transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none">
      <Chiffre {...p} />
    </button>
  );
}

export default function TableauDeBord({ aller, resume }) {
  const stats = useCharger('/stats?jours=30');
  const dataset = useCharger('/dataset');
  const r = resume || {};

  const taches = [
    r.aRelire > 0 && { texte: `${nombre(r.aRelire)} enregistrement${r.aRelire > 1 ? 's' : ''} à relire`, onglet: 'enregistrements', extra: { statut: 'nouveau' } },
    r.candidaturesNouvelles > 0 && { texte: `${nombre(r.candidaturesNouvelles)} candidature${r.candidaturesNouvelles > 1 ? 's' : ''} à rappeler`, onglet: 'candidatures' },
    r.signalementsOuverts > 0 && { texte: `${nombre(r.signalementsOuverts)} signalement${r.signalementsOuverts > 1 ? 's' : ''} d’erreur à traiter`, onglet: 'signalements' },
    r.correctionsEnAttente > 0 && { texte: `${nombre(r.correctionsEnAttente)} correction${r.correctionsEnAttente > 1 ? 's' : ''} du contenu à publier`, onglet: 'contenus' },
  ].filter(Boolean);

  const d = dataset.donnees?.data;
  const objectifLangue = d ? d.objectifMinutes * 4 : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <Tuile valeur={nombre(r.enDirect)} libelle="En ce moment" detail="visiteurs, 30 dernières minutes" icone={Radio} accent="text-teal-700" onClick={() => aller('stats')} />
        <Tuile valeur={nombre(r.visiteurs7j)} libelle="Visiteurs" detail="sur 7 jours" icone={Eye} onClick={() => aller('stats', { jours: '7' })} />
        <Tuile valeur={nombre(r.aRelire)} libelle="À relire" detail={`${duree(r.minutesEnAttente)} d’audio en attente`} icone={Headphones} accent={r.aRelire ? 'text-or-700' : 'text-nuit-900'} onClick={() => aller('enregistrements', { statut: 'nouveau' })} />
        <Tuile valeur={duree(r.minutesValidees)} libelle="Audio validé" detail={`${nombre(r.enregistrementsValides)} enregistrements`} icone={AudioLines} accent="text-teal-700" onClick={() => aller('voix')} />
        <Tuile valeur={nombre(r.participantsActifs)} libelle="Participants" detail="locuteurs et relecteurs actifs" icone={Users} onClick={() => aller('participants')} />
        <Tuile valeur={nombre(r.candidaturesNouvelles)} libelle="Candidatures" detail="nouvelles" icone={ClipboardList} accent={r.candidaturesNouvelles ? 'text-brique-600' : 'text-nuit-900'} onClick={() => aller('candidatures')} />
        <Tuile valeur={nombre(r.signalementsOuverts)} libelle="Signalements" detail="erreurs signalées, non traitées" icone={Flag} onClick={() => aller('signalements')} />
        <Tuile valeur={nombre(r.correctionsEnAttente)} libelle="Corrections" detail="en attente de publication" icone={BookOpenText} onClick={() => aller('contenus')} />
        <Tuile valeur={duree(r.minutesEnAttente)} libelle="Audio en attente" detail="envoyé, pas encore relu" icone={Timer} onClick={() => aller('enregistrements', { statut: 'nouveau' })} />
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <Carte titre="À faire aujourd’hui" className="xl:col-span-2">
          {taches.length ? (
            <ul className="space-y-2">
              {taches.map((t) => (
                <li key={t.onglet}>
                  <button type="button" onClick={() => aller(t.onglet, t.extra)} className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl bg-sable/40 px-4 text-left text-sm font-semibold text-nuit-900 hover:bg-sable/70">
                    {t.texte}
                    <span className="text-teal-700" aria-hidden>→</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ardoise">Rien n’attend : pas d’enregistrement à relire, pas de candidature nouvelle, pas de signalement ouvert.</p>
          )}
        </Carte>

        <Carte titre="Visiteurs, 30 derniers jours" className="xl:col-span-3" action={<Bouton variante="lien" onClick={() => aller('stats')}>Toutes les statistiques</Bouton>}>
          {stats.erreur && <Erreur message={stats.erreur} recharger={stats.recharger} />}
          {stats.chargement && !stats.donnees && <Chargement />}
          {stats.donnees && (
            <Graphique
              type="barres"
              hauteur={160}
              formatX={jourCourt}
              series={[{ nom: 'Visiteurs', couleur: '#1FA58C', points: stats.donnees.data.parJour.map((p) => ({ x: p.jour, y: p.visiteurs })) }]}
            />
          )}
        </Carte>
      </div>

      <Carte titre="La collecte des voix" action={<Bouton variante="lien" onClick={() => aller('voix')}>Détail par voix</Bouton>}>
        {dataset.erreur && <Erreur message={dataset.erreur} recharger={dataset.recharger} />}
        {dataset.chargement && !d && <Chargement />}
        {d && (
          <>
            <p className="mb-4 text-sm text-ardoise">Objectif : quatre voix par langue, {duree(d.objectifMinutes)} validées pour chacune, soit {duree(objectifLangue)} par langue.</p>
            <div className="space-y-4">
              {CLES_LANGUES.map((cle) => {
                const l = d.langues.find((x) => x.langue === cle);
                const voix = (l?.voix || []).filter((v) => v.cle !== 'a-preciser');
                const total = voix.reduce((s, v) => s + Math.min(v.minutesValidees, d.objectifMinutes), 0);
                const pourvues = voix.filter((v) => v.locuteurs.length).length;
                return (
                  <div key={cle}>
                    <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-sm">
                      <span className="font-bold text-nuit-900">{NOM_LANGUE[cle]}</span>
                      <span className="text-ardoise">{duree(total)} sur {duree(objectifLangue)} · {pourvues}/4 voix pourvues</span>
                    </div>
                    <Barre valeur={total} max={objectifLangue} couleur={COULEUR_LANGUE[cle]} hauteur="h-3" />
                  </div>
                );
              })}
            </div>
          </>
        )}
      </Carte>
    </div>
  );
}
