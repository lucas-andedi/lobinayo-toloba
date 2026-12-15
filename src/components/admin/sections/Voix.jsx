'use client';

// LES VOIX ET LE JEU DE DONNEES. Quatre voix par langue (jeune femme, jeune
// homme, femme ainee, homme aine) ; chacune vise un locuteur principal, car une
// voix de synthese s'entraine sur une seule personne. Ici : ou en est chaque
// case, comment le jeu de donnees grossit semaine apres semaine, et l'export a
// tout moment pour l'entrainement.

import { useState } from 'react';
import { Download, UserPlus } from 'lucide-react';

import {
  API_BASE, Badge, Barre, Bouton, Carte, Champ, Chargement, Choix, classeChamp, CLES_LANGUES, COULEUR_LANGUE, date, duree, Erreur, Graphique,
  jourCourt, NOM_LANGUE, NOM_VOIX, nombre, octets, OPTIONS_VOIX, Tableau, useAdmin, useCharger, Vide,
} from '../outils';

function CaseVoix({ v, objectif, langue, aller }) {
  const vide = !v.locuteurs.length;
  const aPreciser = v.cle === 'a-preciser';
  const principal = v.principal;
  const reserve = v.locuteurs.filter((l) => l.id !== principal?.id);
  const minutesPrincipal = principal?.minutesValidees ?? 0;
  const atteint = minutesPrincipal >= objectif;
  return (
    <div className={`flex flex-col rounded-2xl p-4 ${vide ? 'border-2 border-dashed border-nuit-900/15 bg-creme' : 'bg-paper ring-1 ring-nuit-900/10'}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="font-display font-bold text-nuit-900">{v.nom}</p>
        {atteint && <Badge ton="vert">Objectif atteint</Badge>}
        {aPreciser && <Badge ton="or">Âge à renseigner</Badge>}
      </div>

      {vide ? (
        <div className="mt-3 flex flex-1 flex-col justify-between gap-3">
          <p className="text-sm text-ardoise">Personne pour cette voix : à recruter.</p>
          <Bouton variante="doux" onClick={() => aller('candidatures', { langue })}><UserPlus className="h-4 w-4" aria-hidden /> Voir les candidatures</Bouton>
        </div>
      ) : (
        <div className="mt-2 flex flex-1 flex-col gap-3">
          {aPreciser ? (
            <p className="text-sm text-ardoise">Ces participants n’ont pas d’âge renseigné : précise leur voix dans l’onglet Locuteurs, sinon leurs enregistrements ne comptent pour aucune des quatre voix.</p>
          ) : (
            <div>
              <p className="text-sm text-nuit-800">
                Voix principale : <button type="button" className="font-bold text-teal-700 underline-offset-4 hover:underline" onClick={() => principal && aller('enregistrements', { locuteur: String(principal.id), langue })}>{principal?.nom || v.locuteurs[0].nom}</button>
              </p>
              <div className="mt-2 flex items-baseline justify-between text-xs text-ardoise">
                <span>{duree(minutesPrincipal)} validées</span>
                <span>objectif {duree(objectif)}</span>
              </div>
              <div className="mt-1"><Barre valeur={minutesPrincipal} max={objectif} couleur={COULEUR_LANGUE[langue]} /></div>
            </div>
          )}
          <dl className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-sable/40 px-1 py-2"><dt className="text-[11px] text-ardoise">Textes</dt><dd className="font-bold tabular-nums">{nombre(v.textesDistincts)}</dd></div>
            <div className="rounded-xl bg-sable/40 px-1 py-2"><dt className="text-[11px] text-ardoise">À relire</dt><dd className="font-bold tabular-nums">{duree(v.minutesEnAttente)}</dd></div>
            <div className="rounded-xl bg-sable/40 px-1 py-2"><dt className="text-[11px] text-ardoise">Total validé</dt><dd className="font-bold tabular-nums">{duree(v.minutesValidees)}</dd></div>
          </dl>
          {(aPreciser ? v.locuteurs : reserve).length > 0 && (
            <div className="text-xs text-ardoise">
              {aPreciser ? 'Participants' : 'En réserve'} :{' '}
              {(aPreciser ? v.locuteurs : reserve).map((l, i) => (
                <span key={l.id}>
                  {i > 0 && ', '}
                  <button type="button" className="font-semibold text-nuit-800 underline-offset-4 hover:underline" onClick={() => aller('enregistrements', { locuteur: String(l.id), langue })}>{l.nom}</button>
                  {` (${duree(l.minutesValidees)}${l.actif ? '' : ', inactif'})`}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Export({ recharger }) {
  const { envoyer } = useAdmin();
  const [f, setF] = useState({ langue: 'toutes', voix: '', statut: 'valide', depuis: '' });
  const [etat, setEtat] = useState({ occupe: false, erreur: null, pret: null });
  const preparer = async () => {
    setEtat({ occupe: true, erreur: null, pret: null });
    try {
      const corps = { langue: f.langue, statut: f.statut, ...(f.voix ? { voix: f.voix } : {}), ...(f.depuis ? { depuis: f.depuis } : {}) };
      const r = await envoyer('POST', '/export', corps);
      setEtat({ occupe: false, erreur: null, pret: r.data });
    } catch (e) {
      setEtat({ occupe: false, erreur: e.message, pret: null });
    }
  };
  const telecharger = () => {
    window.location.assign(`${API_BASE}${etat.pret.chemin}`);
    // Le journal note l'export au debut du telechargement.
    setTimeout(recharger, 2500);
  };
  return (
    <Carte titre="Exporter le jeu de données">
      <p className="mb-4 text-sm text-ardoise">Une archive ZIP prête pour l’entraînement : le son d’origine de chaque enregistrement, rangé par langue et par voix, avec les textes (format LJSpeech), la liste des locuteurs sans nom ni téléphone, et un fichier LISEZ-MOI. On peut exporter à tout moment ; « depuis le » ne prend que ce qui a changé depuis un export précédent.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Champ libelle="Langue"><Choix valeur={f.langue} onChange={(langue) => setF({ ...f, langue })} options={[['toutes', 'Toutes les langues'], ...CLES_LANGUES.map((l) => [l, NOM_LANGUE[l]])]} /></Champ>
        <Champ libelle="Voix"><Choix valeur={f.voix} onChange={(voix) => setF({ ...f, voix })} options={OPTIONS_VOIX} /></Champ>
        <Champ libelle="Enregistrements"><Choix valeur={f.statut} onChange={(statut) => setF({ ...f, statut })} options={[['valide', 'Validés seulement'], ['tous', 'Validés et à relire']]} /></Champ>
        <Champ libelle="Depuis le (facultatif)"><input type="date" value={f.depuis} onChange={(e) => setF({ ...f, depuis: e.target.value })} className={classeChamp} /></Champ>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Bouton onClick={preparer} occupe={etat.occupe}>Préparer l’export</Bouton>
        {etat.pret && (
          <>
            <span className="text-sm text-nuit-800">{nombre(etat.pret.fichiers)} fichiers · {duree(etat.pret.minutes)} · {octets(etat.pret.octets)}</span>
            <Bouton variante="vert" onClick={telecharger}><Download className="h-4 w-4" aria-hidden /> Télécharger le ZIP</Bouton>
          </>
        )}
      </div>
      {etat.pret && <p className="mt-2 text-xs text-ardoise">Le lien vaut 30 minutes. Une grosse archive peut prendre plusieurs minutes à arriver : le serveur l’écrit au fil de l’eau.</p>}
      {etat.erreur && <div className="mt-3"><Erreur message={etat.erreur} /></div>}
    </Carte>
  );
}

function resumeFiltre(fl = {}) {
  const morceaux = [fl.langue === 'toutes' || !fl.langue ? 'toutes langues' : NOM_LANGUE[fl.langue] || fl.langue];
  if (fl.voix) morceaux.push(NOM_VOIX[fl.voix] || fl.voix);
  morceaux.push(fl.statut === 'tous' ? 'validés + à relire' : 'validés');
  if (fl.depuis) morceaux.push(`depuis le ${date(fl.depuis)}`);
  return morceaux.join(', ');
}

export default function Voix({ aller }) {
  const { donnees, erreur, chargement, recharger } = useCharger('/dataset');
  const journal = useCharger('/exports');
  const d = donnees?.data;

  if (erreur) return <Erreur message={erreur} recharger={recharger} />;
  if (!d && chargement) return <Chargement />;
  if (!d) return null;

  const courbe = d.courbe || [];
  return (
    <div className="space-y-6">
      <p className="text-sm text-ardoise">Pour chaque langue, quatre voix : une jeune femme et un jeune homme (18 à 35 ans), une femme et un homme de 50 ans et plus. Une voix de synthèse s’entraîne sur une seule personne : l’objectif ({duree(d.objectifMinutes)} validées, réglable) se mesure sur la voix principale, celle qui a le plus enregistré ; les autres locuteurs de la même case restent en réserve.</p>

      {d.langues.map((l) => (
        <Carte key={l.langue} titre={<span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: COULEUR_LANGUE[l.langue] }} />{NOM_LANGUE[l.langue] || l.langue}</span>}>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {l.voix.map((v) => <CaseVoix key={v.cle} v={v} objectif={d.objectifMinutes} langue={l.langue} aller={aller} />)}
          </div>
        </Carte>
      ))}

      <Carte titre="L’évolution du jeu de données">
        <p className="mb-3 text-sm text-ardoise">Minutes validées, cumulées semaine après semaine (date du verdict du relecteur).</p>
        {courbe.length ? (
          <Graphique
            formatX={(s) => `sem. ${jourCourt(s)}`}
            formatY={(m) => `${Math.round(m)} min`}
            series={CLES_LANGUES.map((cle) => ({ nom: NOM_LANGUE[cle], couleur: COULEUR_LANGUE[cle], points: courbe.map((p) => ({ x: p.semaine, y: p[cle] ?? 0 })) }))}
          />
        ) : (
          <Vide titre="Aucun enregistrement validé pour l’instant">La courbe apparaîtra au premier verdict.</Vide>
        )}
      </Carte>

      <Export recharger={journal.recharger} />

      <Carte titre="Les exports déjà faits">
        {journal.erreur && <Erreur message={journal.erreur} recharger={journal.recharger} />}
        {journal.donnees && (
          <Tableau
            lignes={journal.donnees.data}
            vide="Aucun export pour l’instant."
            colonnes={[
              { titre: 'Date', rendu: (x) => date(x.createdAt, true) },
              { titre: 'Sélection', rendu: (x) => resumeFiltre(x.filtre) },
              { titre: 'Fichiers', droite: true, rendu: (x) => nombre(x.fichiers) },
              { titre: 'Durée', droite: true, rendu: (x) => duree(x.minutes) },
              { titre: 'Taille', droite: true, rendu: (x) => octets(x.octets) },
              { titre: 'Empreinte', rendu: (x) => <code className="text-xs">{x.empreinte}</code> },
            ]}
          />
        )}
      </Carte>

      <Carte titre="Entraîner une voix">
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-nuit-800">
          <li>Exporter la langue voulue (validés seulement), puis garder le ZIP tel quel : son empreinte, notée ci-dessus, dit plus tard sur quelle version la voix a été entraînée.</li>
          <li>Sur l’ordinateur d’entraînement (pas sur le serveur, trop juste en ressources), depuis le dépôt du site :
            <code className="mt-1 block overflow-x-auto rounded-lg bg-nuit-900 px-3 py-2 text-xs text-creme">python3 outils/voix/preparer-entrainement.py toloba-voix_lingala_….zip --sortie ~/toloba-entrainement</code>
            Le script convertit chaque son en WAV 22 050 Hz mono, coupe les silences, égalise le volume, écarte les fichiers trop courts ou saturés, et écrit pour chaque voix les listes d’entraînement et de validation.</li>
          <li>Seuil : il faut 300 minutes validées pour une première voix utilisable, 600 pour une voix propre, sur une seule personne. En dessous, on peut affiner un modèle existant, sans attendre d’elle la qualité d’une voix complète.</li>
          <li>Écouter les phrases de test avec un locuteur natif, en particulier les tons, avant de mettre une voix en ligne.</li>
        </ol>
      </Carte>
    </div>
  );
}
