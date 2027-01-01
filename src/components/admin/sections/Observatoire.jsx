'use client';

// L'OBSERVATOIRE. Lucas, 01/01/2027 : « le plus d'informations et de statistiques possible sur
// l'utilisation, qui puissent servir à des partenaires, à l'amélioration et à la recherche ».
// Tout est agrégé côté serveur (/langues/admin/observatoire) : aucun nom, aucun courriel.
// Le rapport se télécharge en CSV (tableur) ou en JSON (analyse), et s'imprime en PDF.

import { useState } from 'react';
import { Download, Printer } from 'lucide-react';

import {
  Barre, Bouton, Carte, Chargement, Chiffre, Choix, COULEUR_LANGUE, dollars, Erreur, Graphique, jourCourt, NOM_LANGUE, nombre, Tableau, useCharger,
} from '../outils';

const PERIODES = [['7', '7 jours'], ['30', '30 jours'], ['90', '90 jours'], ['365', '12 mois']];
const PARTIES = [['apprendre', 'Apprentissage'], ['tts', 'Voix de synthèse'], ['traduction', 'Traduction'], ['communaute', 'Communauté'], ['argent', 'Comptes et revenus'], ['recherche', 'Pour la recherche']];
const JOURS_SEMAINE = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const NOM_STATUT = { PRETE: 'Prêtes', ECHOUEE: 'Échecs', EN_ATTENTE: 'En attente', EN_COURS: 'En cours', A_VERIFIER: 'À vérifier', REFUSEE: 'Refusées', REUSSI: 'Réussis', ECHOUE: 'Échoués', SOUMIS: 'Soumis', REMBOURSE: 'Remboursés', A_VALIDER: 'À valider', VALIDEE: 'Validées', REJETEE: 'Rejetées', valide: 'Validé', nouveau: 'À relire', rejete: 'Rejeté', attente: 'En attente', corrigee: 'Corrigées', nouvelle: 'Nouvelles', acceptee: 'Acceptées', refusee: 'Refusées' };
const NOM_TYPE = { vue: 'Pages vues', 'lecon-debut': 'Leçons commencées', 'lecon-fin': 'Leçons terminées', 'revision-fin': 'Révisions', 'pratique-fin': 'Exercices de pratique', ecoute: 'Sons écoutés', dico: 'Recherches au dictionnaire', traduction: 'Traductions', conversation: 'Conversations', chanson: 'Chansons', jeu: 'Parties de jeu', signalement: 'Erreurs signalées', 'studio-envoi': 'Voix enregistrées (collecte)', candidature: 'Candidatures' };
const NOM_ORIGINE = { traducteur: 'Traducteur (visiteurs)', 'studio-traduction': 'Studio : traduction corrigée', 'studio-redaction': 'Studio : texte rédigé corrigé' };
const NOM_SOURCE = { STUDIO: 'Studio (site)', API: 'API (partenaires)', LECTURE: 'Lecture des articles', CHATBOT: 'Chatbot' };
const langue = (l) => NOM_LANGUE[l] || (l === 'francais' ? 'Français' : l || '—');
const pct = (a, b) => (b ? `${Math.round((a / b) * 100)} %` : '—');
const minutes = (s) => (s == null ? '—' : s < 60 ? `${Math.round(s)} s` : s < 3600 ? `${Math.round(s / 60)} min` : `${(s / 3600).toFixed(1).replace('.', ',')} h`);
const joli = (k) => String(k || '—').replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

function Classement({ lignes, vide = 'Rien sur la période.' }) {
  if (!lignes.length) return <p className="text-sm text-ardoise">{vide}</p>;
  const max = Math.max(1, ...lignes.map((l) => l.n));
  return (
    <ul className="space-y-2">
      {lignes.map((l, i) => (
        <li key={`${l.lib}-${i}`} className="text-sm">
          <div className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 truncate text-nuit-900">{l.lib}{l.sous && <span className="ml-1.5 text-xs text-ardoise">{l.sous}</span>}</span>
            <span className="shrink-0 font-bold tabular-nums text-nuit-900">{l.affiche ?? nombre(l.n)}</span>
          </div>
          <div className="mt-1"><Barre valeur={l.n} max={max} couleur={l.couleur || '#0F7C6C'} hauteur="h-1.5" /></div>
        </li>
      ))}
    </ul>
  );
}

function Titre({ id, children, aide }) {
  return (
    <div id={id} className="scroll-mt-24 pt-4">
      <h2 className="font-display text-xl font-bold text-nuit-900">{children}</h2>
      {aide && <p className="mt-1 max-w-3xl text-sm text-ardoise">{aide}</p>}
    </div>
  );
}

/** Le rapport en CSV : une section par tableau, lisible dans un tableur. */
function versCsv(d) {
  const lignes = [];
  const ajouter = (titre, rows) => {
    if (!rows?.length) return;
    lignes.push([titre], Object.keys(rows[0]));
    for (const r of rows) lignes.push(Object.values(r).map((v) => (Array.isArray(v) ? v.join(' / ') : v)));
    lignes.push([]);
  };
  ajouter(`Observatoire Toloba, ${d.jours} jours, généré le ${d.genereLe}`, [{ indicateur: 'période (jours)', valeur: d.jours }]);
  ajouter('Entonnoir d’apprentissage (visiteurs distincts)', Object.entries(d.apprentissage.entonnoir).map(([k, v]) => ({ etape: k, visiteurs: v })));
  ajouter('Activités par type et langue', d.apprentissage.activites);
  ajouter('Fréquence de visite', d.apprentissage.frequence);
  ajouter('Activité par heure (Kinshasa)', d.apprentissage.heures);
  ajouter('Activité par jour de la semaine (0 = lundi)', d.apprentissage.semaine);
  ajouter('Rétention par cohorte hebdomadaire (% revenus en S+1..S+4)', d.apprentissage.retention);
  ajouter('Leçons les moins achevées', d.apprentissage.abandons);
  ajouter('Voix de synthèse, jour par jour', d.tts.parJour);
  ajouter('Voix de synthèse par langue', d.tts.parLangue);
  ajouter('Voix de synthèse par canal', d.tts.parSource);
  ajouter('Personnages les plus demandés', d.tts.parVoix);
  ajouter('Émotions demandées', d.tts.parEmotion);
  ajouter('Transcriptions par langue', d.tts.transcriptions);
  ajouter('Paiements réussis', d.tts.paiements);
  ajouter('Traduction par paire de langues (cumul)', d.traduction.paires);
  ajouter('Phrases les plus demandées au traducteur', d.traduction.plusDemandees);
  ajouter('Corrections proposées', d.traduction.propositions);
  ajouter('Contributions vocales de la communauté', d.communaute.contributions);
  ajouter('Phrases d’apprenants corrigées', d.communaute.productions);
  ajouter('Comptes par site', d.comptes.plateformes);
  ajouter('Corpus vocal de la collecte', d.corpus.voix);
  return lignes.map((l) => l.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
}
function telecharger(nom, contenu, type) {
  const url = URL.createObjectURL(new Blob([contenu], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nom;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export default function Observatoire({ params }) {
  const [jours, setJours] = useState(params?.get('jours') || '30');
  const { donnees, erreur, chargement, recharger } = useCharger(`/observatoire?jours=${jours}`);
  const d = donnees?.data;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <div className="w-40"><Choix aria-label="Période" valeur={jours} onChange={setJours} options={PERIODES} /></div>
        {chargement && d && <span className="text-xs text-ardoise">Mise à jour…</span>}
        {d && (
          <div className="ml-auto flex flex-wrap gap-2">
            <Bouton variante="doux" onClick={() => telecharger(`toloba-observatoire-${jours}j.csv`, `\uFEFF${versCsv(d)}`, 'text/csv;charset=utf-8')}><Download className="h-4 w-4" aria-hidden /> Tableur (CSV)</Bouton>
            <Bouton variante="doux" onClick={() => telecharger(`toloba-observatoire-${jours}j.json`, JSON.stringify(d, null, 2), 'application/json')}><Download className="h-4 w-4" aria-hidden /> Données (JSON)</Bouton>
            <Bouton variante="doux" onClick={() => window.print()}><Printer className="h-4 w-4" aria-hidden /> Imprimer ou PDF</Bouton>
          </div>
        )}
      </div>
      <nav aria-label="Parties de l’observatoire" className="flex flex-wrap gap-2 print:hidden">
        {PARTIES.map(([k, nom]) => <a key={k} href={`#obs-${k}`} className="rounded-full bg-paper px-3 py-1.5 text-sm font-bold text-nuit-800 ring-1 ring-nuit-900/10 hover:bg-sable/60">{nom}</a>)}
      </nav>

      {erreur && <Erreur message={erreur} recharger={recharger} />}
      {!d && chargement && <Chargement />}
      {d && <Contenu d={d} />}
    </div>
  );
}

function Contenu({ d }) {
  const a = d.apprentissage;
  const e = a.entonnoir;
  const t = d.tts;
  const tr = d.traduction;
  const c = d.communaute;
  const totalTts = t.parLangue.reduce((s, l) => s + l.n, 0);
  const minutesTts = t.parLangue.reduce((s, l) => s + (l.secondes || 0), 0);
  const actifsPayants = t.comptes.actifs.reduce((s, x) => s + x.n, 0);
  const revenus = {};
  for (const p of t.paiements) revenus[p.devise] = (revenus[p.devise] || 0) + p.montant;
  const parMethode = {};
  for (const p of t.paiements) { const k = p.methode === 'CARD' ? 'Carte' : p.operateur || 'Mobile money'; parMethode[k] = (parMethode[k] || 0) + p.n; }
  const parFormule = {};
  for (const p of t.paiements) parFormule[p.formule] = (parFormule[p.formule] || 0) + p.n;
  const activites = {};
  for (const x of a.activites) activites[x.type] = (activites[x.type] || 0) + x.n;
  const propStatut = (origine) => tr.propositions.filter((p) => !origine || p.origine === origine);
  const acceptees = tr.propositions.filter((p) => p.statut === 'acceptee').reduce((s, p) => s + p.n, 0);
  const corpusVoix = {};
  for (const v of d.corpus.voix) { const o = corpusVoix[v.langue] || { langue: v.langue, valide: 0, total: 0, n: 0 }; o.total += v.secondes || 0; if (v.statut === 'valide') { o.valide += v.secondes || 0; o.n += v.n; } corpusVoix[v.langue] = o; }
  const contribParLangue = {};
  for (const x of c.contributions) { const o = contribParLangue[x.langue] || { langue: x.langue, n: 0, secondes: 0, validees: 0, contributeurs: 0 }; o.n += x.n; o.secondes += x.secondes || 0; if (x.statut === 'VALIDEE') o.validees += x.n; o.contributeurs = Math.max(o.contributeurs, x.contributeurs); contribParLangue[x.langue] = o; }
  const prodParLangue = {};
  for (const x of c.productions) { const o = prodParLangue[x.langue] || { langue: x.langue, n: 0, corrigees: 0, delai: null }; o.n += x.n; if (x.statut === 'corrigee') { o.corrigees += x.n; o.delai = x.delaiHeures; } prodParLangue[x.langue] = o; }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <Chiffre valeur={nombre(e.tous)} libelle="Visiteurs" detail={`sur ${d.jours} jours`} accent="text-teal-700" />
        <Chiffre valeur={pct(e.fin, e.debut)} libelle="Achèvement" detail="des apprenants qui commencent une leçon" />
        <Chiffre valeur={nombre(totalTts)} libelle="Voix demandées" detail={`${minutes(minutesTts)} produites`} />
        <Chiffre valeur={nombre(tr.periode.demandes)} libelle="Traductions" detail={`${nombre(tr.periode.nouveaux)} textes nouveaux`} />
        <Chiffre valeur={nombre(actifsPayants)} libelle="Comptes payants" detail={`${nombre(t.comptes.total)} comptes voix au total`} accent="text-or-700" />
        <Chiffre valeur={Object.entries(revenus).map(([dv, m]) => (dv === 'USD' ? dollars(m) : `${nombre(Math.round(m))} ${dv}`)).join(' · ') || '0'} libelle="Revenus voix" detail="paiements réussis sur la période" />
      </div>

      {/* ------------------------------------------------------------- apprentissage */}
      <Titre id="obs-apprendre" aide="Ce que les apprenants font vraiment, où ils décrochent, et quand ils reviennent. Les visiteurs sont comptés par appareil, sans donnée personnelle.">Apprentissage</Titre>
      <div className="grid gap-6 xl:grid-cols-2">
        <Carte titre="Entonnoir : du premier passage à la révision">
          <Classement lignes={[
            { lib: 'Visiteurs', n: e.tous },
            { lib: 'Ont commencé une leçon', n: e.debut, sous: pct(e.debut, e.tous) },
            { lib: 'Ont terminé une leçon', n: e.fin, sous: pct(e.fin, e.tous) },
            { lib: 'Ont révisé ou pratiqué', n: e.revision, sous: pct(e.revision, e.tous) },
            { lib: 'Ont écouté des sons', n: e.ecoute, sous: pct(e.ecoute, e.tous) },
            { lib: 'Ont cherché au dictionnaire', n: e.dico, sous: pct(e.dico, e.tous) },
            { lib: 'Ont utilisé le traducteur', n: e.traduction, sous: pct(e.traduction, e.tous) },
          ]} />
        </Carte>
        <Carte titre="Fidélité : jours de visite par visiteur">
          <Classement lignes={['1 jour', '2 à 3 jours', '4 à 7 jours', '8 jours et plus'].map((k) => ({ lib: k, n: a.frequence.find((f) => f.tranche === k)?.n || 0, couleur: '#0C2A3A' }))} />
        </Carte>
        <Carte titre="À quelle heure on apprend (heure de Kinshasa)">
          <Graphique type="barres" hauteur={150} formatX={(h) => `${h} h`} series={[{ nom: 'Activité', couleur: '#0F7C6C', points: a.heures.map((x) => ({ x: x.h, y: x.n })) }]} />
          <p className="mt-2 text-xs text-ardoise">Utile aux partenaires (radio, rappels, campagnes) pour choisir le bon moment.</p>
        </Carte>
        <Carte titre="Quel jour de la semaine">
          <Graphique type="barres" hauteur={150} formatX={(j) => JOURS_SEMAINE[j]} series={[{ nom: 'Visiteurs', couleur: '#0C2A3A', points: a.semaine.map((x) => ({ x: x.j, y: x.visiteurs })) }]} />
        </Carte>
      </div>
      <Carte titre="Rétention : qui revient les semaines suivantes">
        {a.retention.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead><tr className="text-left text-ardoise"><th className="py-2 font-bold">Arrivés la semaine du</th><th className="py-2 text-right font-bold">Nouveaux</th>{[1, 2, 3, 4].map((k) => <th key={k} className="py-2 text-right font-bold">S+{k}</th>)}</tr></thead>
              <tbody>
                {a.retention.map((r) => (
                  <tr key={r.semaine} className="border-t border-nuit-900/10">
                    <td className="py-1.5">{jourCourt(r.semaine)}</td>
                    <td className="py-1.5 text-right tabular-nums">{nombre(r.nouveaux)}</td>
                    {r.taux.map((x, k) => (
                      <td key={k} className="py-1 pl-1 text-right">
                        {x == null ? <span className="text-ardoise">·</span> : <span className="inline-block min-w-[3.2rem] rounded-lg px-2 py-1 tabular-nums" style={{ background: `rgba(15,124,108,${0.08 + Math.min(1, x / 60) * 0.55})`, color: x > 40 ? '#fff' : '#081F2C' }}>{x} %</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="text-sm text-ardoise">Pas encore assez de recul.</p>}
        <p className="mt-2 text-xs text-ardoise">Part des visiteurs d’une semaine revenus 1, 2, 3 ou 4 semaines plus tard. Un point signale une semaine pas encore écoulée.</p>
      </Carte>
      <div className="grid gap-6 xl:grid-cols-2">
        <Carte titre="Leçons où l’on décroche le plus">
          <Tableau etroit lignes={a.abandons} cle={(l) => `${l.langue}-${l.cle}`} vide="Pas assez de leçons commencées (5 au moins)."
            colonnes={[
              { titre: 'Leçon', rendu: (l) => <span><span className="font-bold">{l.cle}</span> <span className="text-xs text-ardoise">{langue(l.langue)}</span></span> },
              { titre: 'Commencées', droite: true, rendu: (l) => nombre(l.debuts) },
              { titre: 'Achèvement', droite: true, rendu: (l) => (l.achevement == null ? '—' : `${Math.min(100, l.achevement)} %`) },
              { titre: 'Score', droite: true, rendu: (l) => (l.score == null ? '—' : `${l.score} %`) },
            ]} />
          <p className="mt-2 text-xs text-ardoise">À revoir en priorité : trop longues, trop difficiles, ou un exercice qui bloque.</p>
        </Carte>
        <Carte titre="Toutes les activités">
          <Classement lignes={Object.entries(activites).sort((x, y) => y[1] - x[1]).map(([k, n]) => ({ lib: NOM_TYPE[k] || k, n }))} />
        </Carte>
      </div>

      {/* ---------------------------------------------------------------- tts */}
      <Titre id="obs-tts" aide="La demande de voix en langues nationales : quelles langues, quels personnages, quels usages, et la qualité du service.">Voix de synthèse</Titre>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Chiffre valeur={t.tauxReussite == null ? '—' : `${t.tauxReussite} %`} libelle="Réussite" detail={`${nombre(t.statuts.ECHOUEE || 0)} échecs`} accent="text-teal-700" />
        <Chiffre valeur={minutes(t.attenteMoyenne)} libelle="Délai moyen" detail={`dont ${minutes(t.fabricationMoyenne)} de fabrication`} />
        <Chiffre valeur={nombre(Math.round(t.caracteresMoyens || 0))} libelle="Longueur moyenne" detail={`caractères · max ${nombre(t.caracteresMax)}`} />
        <Chiffre valeur={nombre(t.transcriptions.reduce((s, x) => s + x.n, 0))} libelle="Transcriptions" detail={minutes(t.transcriptions.reduce((s, x) => s + (x.secondes || 0), 0))} />
      </div>
      <Carte titre="Voix demandées et prêtes, jour par jour">
        <Graphique formatX={jourCourt} series={[
          { nom: 'Demandées', couleur: '#E0A93C', points: t.parJour.map((p) => ({ x: p.jour, y: p.demandes })) },
          { nom: 'Prêtes', couleur: '#0F7C6C', points: t.parJour.map((p) => ({ x: p.jour, y: p.pretes })) },
        ]} />
      </Carte>
      <div className="grid gap-6 xl:grid-cols-2">
        <Carte titre="Par langue">
          <Tableau etroit lignes={t.parLangue} cle={(l) => l.langue} vide="Aucune voix sur la période."
            colonnes={[
              { titre: 'Langue', rendu: (l) => <span className="inline-flex items-center gap-2 font-bold"><span className="h-2.5 w-2.5 rounded-full" style={{ background: COULEUR_LANGUE[l.langue] || '#5E6E6B' }} />{langue(l.langue)}</span> },
              { titre: 'Demandes', droite: true, rendu: (l) => nombre(l.n) },
              { titre: 'Durée', droite: true, rendu: (l) => minutes(l.secondes) },
              { titre: 'Caractères', droite: true, rendu: (l) => nombre(l.caracteres) },
              { titre: 'Comptes', droite: true, rendu: (l) => nombre(l.comptes) },
            ]} />
        </Carte>
        <Carte titre="Canal d’utilisation">
          <Classement lignes={t.parSource.map((s) => ({ lib: NOM_SOURCE[s.source] || s.source, sous: `${nombre(s.caracteres)} car.`, n: s.n, couleur: '#0C2A3A' }))} />
          <h3 className="mb-2 mt-6 text-sm font-bold text-nuit-900">Voix clonées</h3>
          <Classement lignes={t.clones.map((s) => ({ lib: NOM_STATUT[s.statut] || s.statut, n: s.n }))} vide="Aucune voix clonée." />
        </Carte>
        <Carte titre="Personnages les plus demandés">
          <Classement lignes={t.parVoix.map((v) => ({ lib: v.voix === 'clone' ? 'Voix clonée' : joli(v.voix), n: v.n }))} />
        </Carte>
        <Carte titre="Émotions demandées">
          <Classement lignes={t.parEmotion.map((v) => ({ lib: joli(v.emotion), n: v.n, couleur: '#E0A93C' }))} />
          <h3 className="mb-2 mt-6 text-sm font-bold text-nuit-900">Transcriptions par langue</h3>
          <Classement lignes={t.transcriptions.map((x) => ({ lib: langue(x.langue), sous: minutes(x.secondes), n: x.n, couleur: COULEUR_LANGUE[x.langue] }))} vide="Aucune transcription." />
        </Carte>
      </div>

      {/* ------------------------------------------------------------ traduction */}
      <Titre id="obs-traduction" aide="Ce que les gens veulent dire dans nos langues, et la qualité du traducteur mesurée par les corrections des utilisateurs.">Traduction</Titre>
      <div className="grid gap-6 xl:grid-cols-2">
        <Carte titre="Paires de langues (depuis le début)">
          <Tableau etroit lignes={tr.paires} cle={(p) => `${p.de}-${p.vers}`} vide="Aucune traduction."
            colonnes={[
              { titre: 'De → vers', rendu: (p) => <span className="font-bold">{langue(p.de)} → {langue(p.vers)}</span> },
              { titre: 'Textes', droite: true, rendu: (p) => nombre(p.textes) },
              { titre: 'Demandes', droite: true, rendu: (p) => nombre(p.demandes) },
              { titre: 'Vérifiées', droite: true, rendu: (p) => pct(p.verifiees, p.textes) },
            ]} />
        </Carte>
        <Carte titre="Corrections des utilisateurs">
          <Classement lignes={Object.entries(NOM_ORIGINE).map(([k, nom]) => ({ lib: nom, n: propStatut(k).reduce((s, p) => s + p.n, 0), sous: `${nombre(propStatut(k).filter((p) => p.statut === 'acceptee').reduce((s, p) => s + p.n, 0))} acceptées` }))} />
          <p className="mt-3 text-xs text-ardoise">{nombre(acceptees)} corrections acceptées servent de traductions vérifiées et entrent dans l’entraînement du traducteur (poids 4).</p>
        </Carte>
      </div>
      <Carte titre="Les phrases les plus demandées">
        <Tableau etroit lignes={tr.plusDemandees} cle={(p, i) => i} vide="Aucune phrase demandée au moins 3 fois."
          colonnes={[
            { titre: 'Phrase', rendu: (p) => <span className="text-nuit-900">{p.texte}</span> },
            { titre: 'Sens', rendu: (p) => <span className="text-xs text-ardoise">{langue(p.de)} → {langue(p.vers)}</span> },
            { titre: 'Demandes', droite: true, rendu: (p) => nombre(p.demandes) },
          ]} />
        <p className="mt-2 text-xs text-ardoise">Seules les phrases courtes demandées au moins trois fois sont montrées. Elles disent quels besoins couvrir en priorité (leçons, phrases types).</p>
      </Carte>

      {/* ------------------------------------------------------------- communauté */}
      <Titre id="obs-communaute" aide="Ce que la communauté apporte : voix enregistrées et vérifiées, phrases d’apprenants corrigées par des locuteurs natifs.">Communauté</Titre>
      <div className="grid gap-6 xl:grid-cols-2">
        <Carte titre="Voix données par les visiteurs">
          <Tableau etroit lignes={Object.values(contribParLangue)} cle={(l) => l.langue} vide="Aucune contribution."
            colonnes={[
              { titre: 'Langue', rendu: (l) => <span className="font-bold">{langue(l.langue)}</span> },
              { titre: 'Phrases', droite: true, rendu: (l) => nombre(l.n) },
              { titre: 'Validées', droite: true, rendu: (l) => nombre(l.validees) },
              { titre: 'Durée', droite: true, rendu: (l) => minutes(l.secondes) },
            ]} />
          <p className="mt-2 text-xs text-ardoise">{nombre(c.votes.n)} votes de vérification sur la période, par {nombre(c.votes.votants)} personnes.</p>
        </Carte>
        <Carte titre="Phrases d’apprenants corrigées">
          <Tableau etroit lignes={Object.values(prodParLangue)} cle={(l) => l.langue} vide="Aucune phrase envoyée."
            colonnes={[
              { titre: 'Langue', rendu: (l) => <span className="font-bold">{langue(l.langue)}</span> },
              { titre: 'Envoyées', droite: true, rendu: (l) => nombre(l.n) },
              { titre: 'Corrigées', droite: true, rendu: (l) => nombre(l.corrigees) },
              { titre: 'Délai', droite: true, rendu: (l) => (l.delai == null ? '—' : `${Math.round(l.delai)} h`) },
            ]} />
          <p className="mt-2 text-xs text-ardoise">Participants inscrits : {c.participants.map((p) => `${langue(p.langue)} ${nombre(p.n)}`).join(' · ') || 'aucun'}.</p>
        </Carte>
      </div>

      {/* --------------------------------------------------------- comptes, argent */}
      <Titre id="obs-argent" aide="Les comptes, les formules et les paiements de la voix de synthèse.">Comptes et revenus</Titre>
      <div className="grid gap-6 xl:grid-cols-3">
        <Carte titre="Comptes voix">
          <Classement lignes={[
            { lib: 'Comptes ouverts', n: t.comptes.total },
            { lib: 'Nouveaux sur la période', n: t.comptes.nouveaux },
            { lib: 'Essai épuisé', n: t.comptes.essaisEpuises, couleur: '#AE4527' },
            ...t.comptes.actifs.map((x) => ({ lib: `Formule ${joli(x.formule)} en cours`, n: x.n, couleur: '#E0A93C' })),
          ]} />
          <p className="mt-2 text-xs text-ardoise">Conversion : {pct(actifsPayants, t.comptes.total)} des comptes ont une formule en cours.</p>
        </Carte>
        <Carte titre="Paiements par formule">
          <Classement lignes={Object.entries(parFormule).map(([k, n]) => ({ lib: joli(k), n, couleur: '#E0A93C' }))} vide="Aucun paiement réussi." />
          <h3 className="mb-2 mt-6 text-sm font-bold text-nuit-900">État des paiements</h3>
          <Classement lignes={t.paiementsStatuts.map((s) => ({ lib: NOM_STATUT[s.statut] || s.statut, n: s.n, couleur: s.statut === 'REUSSI' ? '#0F7C6C' : '#5E6E6B' }))} vide="Aucun paiement." />
        </Carte>
        <Carte titre="Moyens de paiement">
          <Classement lignes={Object.entries(parMethode).map(([k, n]) => ({ lib: joli(k), n, couleur: '#0C2A3A' }))} vide="Aucun paiement réussi." />
          <h3 className="mb-2 mt-6 text-sm font-bold text-nuit-900">Comptes Lobinayo par site</h3>
          <Classement lignes={d.comptes.plateformes.map((p) => ({ lib: joli(p.plateforme), sous: `${nombre(p.actifs)} actifs, ${nombre(p.nouveaux)} nouveaux`, n: p.comptes }))} vide="Pas de données." />
          <p className="mt-2 text-xs text-ardoise">{nombre(d.comptes.progressions)} apprenants gardent leur progression sur leur compte · {nombre(d.comptes.abonnesPush)} abonnés aux rappels.</p>
        </Carte>
      </div>

      {/* ----------------------------------------------------------- recherche */}
      <Titre id="obs-recherche" aide="Les ressources que Toloba constitue pour les langues nationales : corpus utilisables pour entraîner des modèles et pour la linguistique, et indicateurs à citer dans un rapport.">Pour la recherche</Titre>
      <div className="grid gap-6 xl:grid-cols-2">
        <Carte titre="Corpus vocal (collecte avec les locuteurs)">
          <Tableau etroit lignes={Object.values(corpusVoix)} cle={(l) => l.langue} vide="Aucun enregistrement."
            colonnes={[
              { titre: 'Langue', rendu: (l) => <span className="font-bold">{langue(l.langue)}</span> },
              { titre: 'Enregistrements validés', droite: true, rendu: (l) => nombre(l.n) },
              { titre: 'Audio validé', droite: true, rendu: (l) => minutes(l.valide) },
              { titre: 'Audio reçu', droite: true, rendu: (l) => minutes(l.total) },
            ]} />
        </Carte>
        <Carte titre="Corpus textuels et annotés">
          <Classement lignes={[
            { lib: 'Paires de traduction vérifiées', n: tr.paires.reduce((s, p) => s + p.verifiees, 0) },
            { lib: 'Corrections humaines acceptées', n: acceptees },
            { lib: 'Textes soumis au traducteur', n: tr.paires.reduce((s, p) => s + p.textes, 0), couleur: '#5E6E6B' },
            { lib: 'Phrases d’apprenants corrigées (erreurs annotées)', n: Object.values(prodParLangue).reduce((s, l) => s + l.corrigees, 0) },
            { lib: 'Phrases enregistrées par la communauté', n: Object.values(contribParLangue).reduce((s, l) => s + l.n, 0) },
          ]} />
          <p className="mt-3 text-xs leading-relaxed text-ardoise">Les erreurs d’apprenants corrigées par des natifs et les corrections du traducteur forment des jeux de données rares pour ces quatre langues. Toute diffusion à un partenaire se fait sous forme agrégée ou anonymisée, avec l’accord des contributeurs.</p>
        </Carte>
      </div>
      <p className="text-xs leading-relaxed text-ardoise">Données générées le {new Date(d.genereLe).toLocaleString('fr-FR')}, sur {d.jours} jours (les cumuls « depuis le début » sont signalés). Visiteurs comptés par appareil, sans adresse IP ni donnée personnelle ; heures de Kinshasa.</p>
    </>
  );
}
