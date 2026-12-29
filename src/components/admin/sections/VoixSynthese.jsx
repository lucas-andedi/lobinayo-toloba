'use client';

// TOLOBA TTS, LE COTE GESTION : recettes, file de la machine, comptes clients,
// generations, voix clonees. Appelle /tts/admin/* (role ADMIN), pas /langues/admin.

import { useState } from 'react';
import { AudioLines, Clock, Coins, Cpu, Gift, Mic, Trash2, Users } from 'lucide-react';

import {
  Badge, Bouton, Carte, Champ, Chargement, Chiffre, Erreur, Fenetre, Tableau, classeChamp, date, dollars, nombre, NOM_LANGUE, useAdmin, useCharger,
} from '../outils';

const ONGLETS = [
  ['resume', 'Vue d’ensemble'],
  ['comptes', 'Clients'],
  ['generations', 'Générations'],
  ['paiements', 'Paiements'],
  ['clones', 'Voix clonées'],
];
const TON_GEN = { PRETE: ['vert', 'Prête'], EN_ATTENTE: ['or', 'En attente'], EN_COURS: ['or', 'En cours'], ECHOUEE: ['rouge', 'Échouée'] };
const TON_PAIE = { REUSSI: ['vert', 'Réussi'], EN_ATTENTE: ['or', 'En attente'], SOUMIS: ['or', 'Soumis'], ECHOUE: ['rouge', 'Échoué'], REMBOURSE: ['neutre', 'Remboursé'] };
const TON_CLONE = { PRETE: ['vert', 'Prête'], A_VERIFIER: ['or', 'À vérifier'], EN_COURS: ['or', 'En vérification'], REFUSEE: ['rouge', 'Refusée'] };
const FORMULE = { createur: 'Créateur', pro: 'Pro', recharge: 'Recharge' };

const Etat = ({ table, v }) => {
  const [ton, lib] = table[v] || ['neutre', v];
  return <Badge ton={ton}>{lib}</Badge>;
};
const Client = ({ c }) => (c ? <span><span className="font-semibold text-nuit-900">{c.nom || '—'}</span><br /><span className="text-xs text-ardoise">{c.email}</span></span> : '—');

function depuis(iso) {
  if (!iso) return 'jamais';
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return 'à l’instant';
  if (m < 60) return `il y a ${m} min`;
  if (m < 48 * 60) return `il y a ${Math.round(m / 60)} h`;
  return `il y a ${Math.round(m / 1440)} j`;
}

function Resume() {
  const { donnees: r, erreur, chargement, recharger } = useCharger('/tts/admin/resume', { brut: true });
  if (chargement && !r) return <Chargement />;
  if (erreur) return <Erreur message={erreur} recharger={recharger} />;
  const machineVivante = r.machine.dernierPassage && Date.now() - new Date(r.machine.dernierPassage).getTime() < 5 * 60000;
  const g = r.generations || {};
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Chiffre libelle="Recettes, 30 jours" valeur={dollars(r.trenteJours.recettes)} detail={`${nombre(r.trenteJours.ventes)} ventes · total ${dollars(r.recettes.total)}`} icone={Coins} accent="text-teal-700" />
        <Chiffre libelle="Clients payants" valeur={nombre(r.payants)} detail={`sur ${nombre(r.comptes)} comptes ouverts`} icone={Users} />
        <Chiffre libelle="Audio produit, 30 jours" valeur={`${nombre(r.trenteJours.minutes)} min`} detail={`${nombre(r.trenteJours.audios)} audios · ${nombre(r.trenteJours.caracteres)} caractères`} icone={AudioLines} />
        <Chiffre
          libelle="La machine"
          valeur={machineVivante ? 'En ligne' : 'Arrêtée'}
          accent={machineVivante ? 'text-teal-700' : 'text-brique-600'}
          detail={`Dernier passage ${depuis(r.machine.dernierPassage)}`}
          icone={Cpu}
        />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Carte titre="La file">
          <p className="font-display text-3xl font-bold tabular-nums">{nombre(r.file.enCours)}</p>
          <p className="text-sm text-ardoise">demandes en attente ou en cours{r.file.plusVieilleDepuis ? `, la plus ancienne ${depuis(r.file.plusVieilleDepuis)}` : ''}</p>
          <p className="mt-3 text-sm text-nuit-700">Depuis le début : {nombre(g.PRETE || 0)} prêtes, {nombre(g.ECHOUEE || 0)} échouées.</p>
          {!machineVivante && r.file.enCours > 0 && <p className="mt-3 rounded-xl bg-brique-50 p-3 text-sm text-brique-600">Des clients attendent et la machine ne passe plus : relancer le worker.</p>}
        </Carte>
        <Carte titre="Ventes par formule">
          {r.parFormule.length ? (
            <ul className="space-y-2 text-sm">
              {r.parFormule.map((f) => (
                <li key={f.formule} className="flex justify-between gap-3"><span>{FORMULE[f.formule] || f.formule} · {nombre(f.ventes)}</span><span className="font-bold tabular-nums">{dollars(f.total)}</span></li>
              ))}
            </ul>
          ) : <p className="text-sm text-ardoise">Aucune vente pour l’instant.</p>}
        </Carte>
        <Carte titre="Langues, 30 jours">
          {Object.keys(r.trenteJours.parLangue).length ? (
            <ul className="space-y-2 text-sm">
              {Object.entries(r.trenteJours.parLangue).sort((a, b) => b[1] - a[1]).map(([l, n]) => (
                <li key={l} className="flex justify-between gap-3"><span>{NOM_LANGUE[l] || l}</span><span className="font-bold tabular-nums">{nombre(n)}</span></li>
              ))}
            </ul>
          ) : <p className="text-sm text-ardoise">Aucune génération ce mois-ci.</p>}
          <p className="mt-3 text-sm text-nuit-700">Voix clonées : {nombre(r.voixClonees.PRETE || 0)} prêtes, {nombre((r.voixClonees.A_VERIFIER || 0) + (r.voixClonees.EN_COURS || 0))} à vérifier.</p>
        </Carte>
      </div>
    </div>
  );
}

function Comptes() {
  const { donnees, erreur, chargement, recharger } = useCharger('/tts/admin/comptes', { brut: true });
  const { brut } = useAdmin();
  const [cible, setCible] = useState(null);
  const [caracteres, setCaracteres] = useState('10000');
  const [jours, setJours] = useState('30');
  const [occupe, setOccupe] = useState(false);
  const [message, setMessage] = useState(null);
  if (chargement && !donnees) return <Chargement />;
  if (erreur) return <Erreur message={erreur} recharger={recharger} />;

  const offrir = async () => {
    setOccupe(true);
    setMessage(null);
    try {
      await brut(`/tts/admin/comptes/${cible.utilisateurId}/offrir`, { method: 'POST', body: { caracteres: Number(caracteres), jours: Number(jours) } });
      setCible(null);
      recharger();
    } catch (e) { setMessage(e.message); } finally { setOccupe(false); }
  };

  return (
    <>
      <Tableau
        lignes={donnees.comptes}
        cle={(c) => c.utilisateurId}
        vide="Aucun compte TTS."
        colonnes={[
          { titre: 'Client', rendu: (c) => <Client c={c.client} /> },
          { titre: 'Formule', rendu: (c) => (c.formule ? <Badge ton="nuit">{FORMULE[c.formule]}</Badge> : <Badge>Essai · {nombre(c.essaiRestant)} car.</Badge>) },
          { titre: 'Solde', droite: true, rendu: (c) => (c.formule ? <>{nombre(c.disponible)}<br /><span className="text-xs text-ardoise">jusqu’au {date(c.periodeFin)}</span></> : '—') },
          { titre: 'Consommé', droite: true, rendu: (c) => <>{nombre(c.usage.caracteres)}<br /><span className="text-xs text-ardoise">{nombre(c.usage.audios)} audios</span></> },
          { titre: 'API', rendu: (c) => (c.cleApi ? <Badge ton="vert">{c.cleApi.debut}…</Badge> : '—') },
          { titre: 'Ouvert le', rendu: (c) => date(c.creeLe) },
          { titre: '', rendu: (c) => <Bouton variante="doux" onClick={() => { setCible(c); setMessage(null); }}><Gift className="h-4 w-4" aria-hidden /> Offrir</Bouton> },
        ]}
      />
      <Fenetre titre={cible ? `Offrir des caractères à ${cible.client?.nom || cible.client?.email || 'ce client'}` : ''} ouvert={!!cible} fermer={() => setCible(null)}>
        <div className="space-y-4">
          <p className="text-sm text-nuit-700">Si un abonnement est en cours, les caractères s’y ajoutent sans changer la date de fin. Sinon, une période Créateur s’ouvre pour le nombre de jours choisi.</p>
          <Champ libelle="Caractères"><input type="number" min="1" max="1000000" value={caracteres} onChange={(e) => setCaracteres(e.target.value)} className={classeChamp} /></Champ>
          <Champ libelle="Jours, si aucune période n’est en cours"><input type="number" min="1" max="366" value={jours} onChange={(e) => setJours(e.target.value)} className={classeChamp} /></Champ>
          {message && <Erreur message={message} />}
          <Bouton onClick={offrir} occupe={occupe}>Offrir {nombre(Number(caracteres) || 0)} caractères</Bouton>
        </div>
      </Fenetre>
    </>
  );
}

function Generations() {
  const [statut, setStatut] = useState('');
  const { donnees, erreur, chargement, recharger } = useCharger(`/tts/admin/generations?limite=100${statut ? `&statut=${statut}` : ''}`, { brut: true });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[['', 'Toutes'], ['EN_ATTENTE', 'En attente'], ['EN_COURS', 'En cours'], ['PRETE', 'Prêtes'], ['ECHOUEE', 'Échouées']].map(([v, l]) => (
          <Bouton key={v} variante={statut === v ? 'principal' : 'doux'} onClick={() => setStatut(v)}>{l}</Bouton>
        ))}
      </div>
      {chargement && !donnees ? <Chargement /> : erreur ? <Erreur message={erreur} recharger={recharger} /> : (
        <Tableau
          lignes={donnees.generations}
          vide="Aucune génération."
          colonnes={[
            { titre: 'Quand', rendu: (g) => date(g.creeLe, true) },
            { titre: 'Client', rendu: (g) => <Client c={g.client} /> },
            { titre: 'Demande', rendu: (g) => <span className="text-xs">{NOM_LANGUE[g.langue] || g.langue} · {g.voixCloneeId ? 'voix clonée' : g.voix}{g.emotion && g.emotion !== 'neutre' ? ` · ${g.emotion}` : ''}<br /><span className="line-clamp-2 text-ardoise">{g.texte}</span></span> },
            { titre: 'Caract.', droite: true, rendu: (g) => <>{nombre(g.caracteres)}<br /><span className="text-xs text-ardoise">{g.reserve === 'ESSAI' ? 'essai' : g.source}</span></> },
            { titre: 'État', rendu: (g) => <><Etat table={TON_GEN} v={g.statut} />{g.erreur ? <p className="mt-1 max-w-[16rem] text-xs text-brique-600">{g.erreur}</p> : null}</> },
            { titre: 'Durée', droite: true, rendu: (g) => (g.duree ? `${Math.round(g.duree)} s` : '—') },
          ]}
        />
      )}
    </div>
  );
}

function Paiements() {
  const { donnees, erreur, chargement, recharger } = useCharger('/tts/admin/paiements?limite=100', { brut: true });
  if (chargement && !donnees) return <Chargement />;
  if (erreur) return <Erreur message={erreur} recharger={recharger} />;
  return (
    <Tableau
      lignes={donnees.paiements}
      cle={(p) => p.reference}
      vide="Aucun paiement."
      colonnes={[
        { titre: 'Quand', rendu: (p) => date(p.creeLe, true) },
        { titre: 'Client', rendu: (p) => <Client c={p.client} /> },
        { titre: 'Formule', rendu: (p) => FORMULE[p.formule] || p.formule },
        { titre: 'Montant', droite: true, rendu: (p) => dollars(p.montant) },
        { titre: 'Moyen', rendu: (p) => <span className="text-xs">{p.methode}{p.operateur ? ` · ${p.operateur}` : ''}<br /><span className="text-ardoise">{p.reference}</span></span> },
        { titre: 'État', rendu: (p) => <><Etat table={TON_PAIE} v={p.statut} />{p.statut === 'REUSSI' && !p.accorde ? <p className="mt-1 text-xs text-brique-600">Payé mais non crédité</p> : null}{p.motif ? <p className="mt-1 max-w-[14rem] text-xs text-ardoise">{p.motif}</p> : null}</> },
      ]}
    />
  );
}

function Clones() {
  const { donnees, erreur, chargement, recharger } = useCharger('/tts/admin/voix-clonees', { brut: true });
  const { brut } = useAdmin();
  if (chargement && !donnees) return <Chargement />;
  if (erreur) return <Erreur message={erreur} recharger={recharger} />;
  const retirer = async (v) => {
    if (!window.confirm(`Retirer la voix « ${v.nom} » de ${v.client?.email || 'ce client'} ? L’enregistrement d’origine est effacé, les demandes en attente sont remboursées.`)) return;
    await brut(`/tts/admin/voix-clonees/${v.id}`, { method: 'DELETE' }).catch((e) => window.alert(e.message));
    recharger();
  };
  return (
    <>
      <p className="mb-4 text-sm text-ardoise">Une voix clonée ne sert qu’au compte qui l’a créée. Le retrait sert en cas d’abus signalé (voix d’un tiers, usage trompeur).</p>
      <Tableau
        lignes={donnees.voixClonees}
        vide="Aucune voix clonée."
        colonnes={[
          { titre: 'Créée le', rendu: (v) => date(v.creeLe, true) },
          { titre: 'Client', rendu: (v) => <Client c={v.client} /> },
          { titre: 'Voix', rendu: (v) => <span className="font-semibold">{v.nom}</span> },
          { titre: 'Contrôle', rendu: (v) => <span className="text-xs">{v.ecart != null ? `écart ${Math.round(v.ecart * 100)} %` : '—'}{v.entendu ? <><br /><span className="line-clamp-2 text-ardoise">« {v.entendu} »</span></> : null}</span> },
          { titre: 'État', rendu: (v) => <><Etat table={TON_CLONE} v={v.statut} />{v.erreur ? <p className="mt-1 max-w-[14rem] text-xs text-brique-600">{v.erreur}</p> : null}</> },
          { titre: '', rendu: (v) => <Bouton variante="rouge" onClick={() => retirer(v)}><Trash2 className="h-4 w-4" aria-hidden /> Retirer</Bouton> },
        ]}
      />
    </>
  );
}

export default function VoixSynthese() {
  const [vue, setVue] = useState('resume');
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-nuit-900"><Mic className="h-6 w-6 text-brique-500" aria-hidden /> Toloba TTS</h1>
          <p className="text-sm text-ardoise">La voix de synthèse payante : clients, production, recettes.</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-ardoise"><Clock className="h-4 w-4" aria-hidden /> Chiffres en direct</span>
      </div>
      <div role="tablist" className="flex flex-wrap gap-2">
        {ONGLETS.map(([cle, nom]) => (
          <button key={cle} type="button" role="tab" aria-selected={vue === cle} onClick={() => setVue(cle)}
            className={`min-h-[40px] rounded-full px-4 text-sm font-bold ${vue === cle ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10 hover:bg-sable/60'}`}>
            {nom}
          </button>
        ))}
      </div>
      <Carte>
        {vue === 'resume' && <Resume />}
        {vue === 'comptes' && <Comptes />}
        {vue === 'generations' && <Generations />}
        {vue === 'paiements' && <Paiements />}
        {vue === 'clones' && <Clones />}
      </Carte>
    </div>
  );
}
