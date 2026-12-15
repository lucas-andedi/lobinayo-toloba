'use client';

// La mesure d'audience de Toloba : qui vient, ce qu'on y fait, jusqu'ou on va.

import { useState } from 'react';

import {
  Carte, Chargement, Chiffre, Choix, COULEUR_LANGUE, Erreur, Graphique, jourCourt, NOM_LANGUE, nombre, OPTIONS_LANGUES, Tableau, useCharger,
} from '../outils';

const PERIODES = [['7', '7 jours'], ['30', '30 jours'], ['90', '90 jours'], ['365', '12 mois']];
const NOM_APPAREIL = { mobile: 'Téléphone', ordi: 'Ordinateur', tablette: 'Tablette', inconnu: 'Inconnu' };

/** Des barres horizontales, pour les classements. */
function Classement({ lignes, vide = 'Rien sur la période.' }) {
  if (!lignes.length) return <p className="text-sm text-ardoise">{vide}</p>;
  const max = Math.max(1, ...lignes.map((l) => l.n));
  return (
    <ul className="space-y-2">
      {lignes.map((l, i) => (
        <li key={`${l.lib}-${i}`} className="text-sm">
          <div className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 truncate text-nuit-900">{l.lib}{l.sous && <span className="ml-1.5 text-xs text-ardoise">{l.sous}</span>}</span>
            <span className="shrink-0 font-bold tabular-nums text-nuit-900">{nombre(l.n)}</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-sable">
            <div className="h-full rounded-full" style={{ width: `${(l.n / max) * 100}%`, background: l.couleur || '#1FA58C' }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Statistiques({ params }) {
  const [jours, setJours] = useState(params?.get('jours') || '30');
  const [langue, setLangue] = useState(params?.get('langue') || '');
  const { donnees, erreur, chargement, recharger } = useCharger(`/stats?jours=${jours}${langue ? `&langue=${langue}` : ''}`);
  const d = donnees?.data;
  const t = d?.totaux || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-40"><Choix aria-label="Période" valeur={jours} onChange={setJours} options={PERIODES} /></div>
        <div className="w-56"><Choix aria-label="Langue" valeur={langue} onChange={setLangue} options={OPTIONS_LANGUES} /></div>
        {chargement && d && <span className="text-xs text-ardoise">Mise à jour…</span>}
      </div>

      {erreur && <Erreur message={erreur} recharger={recharger} />}
      {!d && chargement && <Chargement />}
      {d && (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Chiffre valeur={nombre(t.visiteurs)} libelle="Visiteurs" detail={`${nombre(t.nouveauxVisiteurs)} nouveaux · ${nombre(t.visiteursFideles)} revenus`} accent="text-teal-700" />
            <Chiffre valeur={nombre(t.vues)} libelle="Pages vues" detail={t.visiteurs ? `${(t.vues / t.visiteurs).toFixed(1)} par visiteur` : null} />
            <Chiffre valeur={nombre(t.leconsFin)} libelle="Leçons terminées" detail={`${nombre(t.leconsDebut)} commencées`} />
            <Chiffre valeur={t.tauxAchevement == null ? '—' : `${t.tauxAchevement} %`} libelle="Achèvement" detail="leçons terminées / commencées" accent="text-or-700" />
            <Chiffre valeur={nombre(t.revisions)} libelle="Révisions" detail="séances de révision terminées" />
            <Chiffre valeur={nombre(t.ecoutes)} libelle="Écoutes" detail="sons joués" />
            <Chiffre valeur={nombre(t.recherches)} libelle="Recherches" detail="dans le dictionnaire" />
            <Chiffre valeur={nombre(t.conversations + t.chansons)} libelle="Conversations, chansons" detail={`${nombre(t.conversations)} conversations · ${nombre(t.chansons)} chansons`} />
            <Chiffre valeur={nombre(t.jeux)} libelle="Parties du jeu" detail={t.scoreMoyenJeu == null ? 'jeu de l’accueil' : `score moyen ${t.scoreMoyenJeu}`} />
            <Chiffre valeur={nombre(t.comptesConnectes)} libelle="Comptes connectés" detail="visiteurs avec un compte Lobinayo" />
            <Chiffre valeur={nombre(t.signalements)} libelle="Signalements" detail="erreurs signalées par les élèves" />
          </div>

          <Carte titre="Visiteurs et pages vues, jour par jour">
            <Graphique
              formatX={jourCourt}
              series={[
                { nom: 'Visiteurs', couleur: '#1FA58C', points: d.parJour.map((p) => ({ x: p.jour, y: p.visiteurs })) },
                { nom: 'Pages vues', couleur: '#E0A93C', points: d.parJour.map((p) => ({ x: p.jour, y: p.vues })) },
              ]}
            />
          </Carte>

          <Carte titre="Leçons terminées, jour par jour">
            <Graphique type="barres" hauteur={150} formatX={jourCourt} series={[{ nom: 'Leçons terminées', couleur: '#0C2A3A', points: d.parJour.map((p) => ({ x: p.jour, y: p.lecons })) }]} />
          </Carte>

          <Carte titre="Par langue">
            <Tableau
              lignes={d.parLangue}
              cle={(l) => l.langue}
              vide="Aucune activité rattachée à une langue sur la période."
              colonnes={[
                { titre: 'Langue', rendu: (l) => <span className="inline-flex items-center gap-2 font-bold"><span className="h-2.5 w-2.5 rounded-full" style={{ background: COULEUR_LANGUE[l.langue] }} />{NOM_LANGUE[l.langue] || l.langue}</span> },
                { titre: 'Visiteurs', droite: true, rendu: (l) => nombre(l.visiteurs) },
                { titre: 'Pages vues', droite: true, rendu: (l) => nombre(l.vues) },
                { titre: 'Leçons commencées', droite: true, rendu: (l) => nombre(l.leconsDebut) },
                { titre: 'Terminées', droite: true, rendu: (l) => nombre(l.leconsFin) },
                { titre: 'Achèvement', droite: true, rendu: (l) => (l.leconsDebut ? `${Math.round((l.leconsFin / l.leconsDebut) * 100)} %` : '—') },
                { titre: 'Écoutes', droite: true, rendu: (l) => nombre(l.ecoutes) },
                { titre: 'Recherches', droite: true, rendu: (l) => nombre(l.recherches) },
              ]}
            />
          </Carte>

          <Carte titre="Les leçons les plus suivies">
            <Tableau
              lignes={d.lecons}
              cle={(l) => `${l.langue}-${l.cle}`}
              vide="Aucune leçon commencée sur la période."
              colonnes={[
                { titre: 'Leçon', rendu: (l) => <span><span className="font-bold">{l.cle}</span> <span className="text-xs text-ardoise">{NOM_LANGUE[l.langue] || l.langue}</span></span> },
                { titre: 'Commencées', droite: true, rendu: (l) => nombre(l.debuts) },
                { titre: 'Terminées', droite: true, rendu: (l) => nombre(l.fins) },
                { titre: 'Achèvement', droite: true, rendu: (l) => (l.debuts ? `${Math.min(100, Math.round((l.fins / l.debuts) * 100))} %` : '—') },
                { titre: 'Score moyen', droite: true, rendu: (l) => (l.score == null ? '—' : `${l.score} %`) },
              ]}
            />
          </Carte>

          <div className="grid gap-6 lg:grid-cols-2">
            <Carte titre="Pages les plus vues">
              <Classement lignes={d.pages.map((p) => ({ lib: p.cle, sous: `${nombre(p.visiteurs)} visiteurs`, n: p.vues }))} />
            </Carte>
            <Carte titre="Recherches dans le dictionnaire">
              <Classement lignes={d.recherches.map((p) => ({ lib: p.cle, sous: NOM_LANGUE[p.langue] || p.langue, n: p.n, couleur: COULEUR_LANGUE[p.langue] }))} />
            </Carte>
            <Carte titre="Conversations et chansons les plus jouées">
              <Classement lignes={d.contenus.map((p) => ({ lib: p.cle, sous: `${p.type === 'chanson' ? 'chanson' : 'conversation'}, ${NOM_LANGUE[p.langue] || p.langue || ''}`, n: p.n, couleur: COULEUR_LANGUE[p.langue] }))} />
            </Carte>
            <Carte titre="Appareils">
              <Classement lignes={d.appareils.map((p) => ({ lib: NOM_APPAREIL[p.appareil] || p.appareil, n: p.visiteurs, couleur: '#0C2A3A' }))} />
            </Carte>
          </div>

          <p className="text-xs leading-relaxed text-ardoise">
            Méthode : chaque appareil reçoit au hasard un identifiant de visiteur, gardé dans le navigateur. Aucune adresse IP n’est conservée, aucun nom, aucune donnée personnelle ; les robots d’indexation ne sont pas comptés. Un même élève qui change de téléphone ou vide son navigateur compte comme un nouveau visiteur. Les mesures sont gardées treize mois.
            {langue && ` Filtre : ${NOM_LANGUE[langue]} seulement (les pages qui ne relèvent d’aucune langue, comme l’accueil, sont alors exclues).`}
          </p>
        </>
      )}
    </div>
  );
}
