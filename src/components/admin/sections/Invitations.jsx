'use client';

// LES CODES D'ENTREE AU STUDIO. Un code par personne en general (usage unique),
// ou un code a plusieurs usages pour une seance collective.

import { useState } from 'react';
import { Ban, KeyRound, Plus } from 'lucide-react';

import {
  Badge, Bouton, Carte, Champ, Chargement, Choix, Erreur, Fenetre, Tableau, classeChamp, date, CLES_LANGUES, NOM_LANGUE, NOM_VOIX, useAdmin, useCharger,
} from '../outils';
import { MessageInvitation } from './Candidatures';

function etatDe(i) {
  if (i.revoque) return ['rouge', 'Révoqué'];
  if (i.usages >= i.usagesMax) return ['vert', 'Utilisé'];
  if (i.expireLe && new Date(i.expireLe) < new Date()) return ['neutre', 'Expiré'];
  return ['or', 'En attente'];
}

export default function Invitations() {
  const { donnees, erreur, chargement, recharger } = useCharger('/invitations');
  const { envoyer } = useAdmin();
  const [creation, setCreation] = useState(false);
  const [message, setMessage] = useState(null);
  const liste = donnees?.data || [];

  const revoquer = async (i) => {
    if (!window.confirm(`Révoquer le code ${i.code} ? Il ne permettra plus d’entrer au studio (les personnes déjà inscrites gardent leur accès).`)) return;
    await envoyer('PUT', `/invitations/${i.id}`, { revoque: true }).catch(() => {});
    recharger();
  };

  return (
    <div className="space-y-5">
      {donnees?.envSecours && (
        <p className="rounded-2xl bg-or-50 p-4 text-sm text-nuit-800 ring-1 ring-or-200">
          Les anciens codes fixés sur le serveur (variable STUDIO_CODES) restent valables en plus de ceux-ci. Pour les retirer, il faut vider cette variable sur le serveur.
        </p>
      )}
      <Carte titre="Codes d’invitation" action={<Bouton variante="vert" onClick={() => setCreation(true)}><Plus className="h-4 w-4" aria-hidden /> Nouveau code</Bouton>}>
        {erreur && <Erreur message={erreur} recharger={recharger} />}
        {chargement && !donnees ? <Chargement /> : (
          <Tableau
            lignes={liste}
            vide="Aucun code pour l’instant. Le plus simple : partir d’une candidature."
            colonnes={[
              { titre: 'Code', rendu: (i) => <span className="font-mono font-bold text-nuit-900">{i.code}</span> },
              { titre: 'Langue', rendu: (i) => NOM_LANGUE[i.langue] || i.langue },
              { titre: 'Rôle', rendu: (i) => (i.role === 'relecteur' ? 'Relecteur' : 'Locuteur') },
              { titre: 'Voix', rendu: (i) => (i.tranche && i.genre ? NOM_VOIX[`${i.tranche}-${i.genre}`] : i.genre ? (i.genre === 'f' ? 'Femme' : 'Homme') : '—') },
              { titre: 'Pour', rendu: (i) => <div>{i.nom || '—'}{i.note && <p className="text-xs text-ardoise">{i.note}</p>}</div> },
              { titre: 'Usages', droite: true, rendu: (i) => `${i.usages} / ${i.usagesMax}` },
              { titre: 'Expire', rendu: (i) => date(i.expireLe) },
              { titre: 'État', rendu: (i) => { const [t, l] = etatDe(i); return <Badge ton={t}>{l}</Badge>; } },
              { titre: 'Inscrits', rendu: (i) => (i.participants?.length ? i.participants.map((p) => p.nom).join(', ') : '—') },
              {
                titre: 'Actions',
                rendu: (i) => (
                  <div className="flex gap-1">
                    {!i.revoque && i.usages < i.usagesMax && <Bouton variante="doux" onClick={() => setMessage(i)}>Message</Bouton>}
                    {!i.revoque && <button type="button" onClick={() => revoquer(i)} className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-brique-600 hover:bg-brique-50" aria-label={`Révoquer ${i.code}`}><Ban className="h-4 w-4" aria-hidden /></button>}
                  </div>
                ),
              },
            ]}
          />
        )}
      </Carte>
      <Creation ouvert={creation} fermer={() => setCreation(false)} onCree={(inv) => { setCreation(false); setMessage(inv); recharger(); }} />
      <Fenetre titre="Invitation" ouvert={Boolean(message)} fermer={() => setMessage(null)}>
        {message && <MessageInvitation inv={message} />}
      </Fenetre>
    </div>
  );
}

function Creation({ ouvert, fermer, onCree }) {
  const { envoyer } = useAdmin();
  const [f, setF] = useState({ langue: 'lingala', role: 'locuteur', voix: '', nom: '', usagesMax: '1', expireJours: '30', note: '' });
  const [etat, setEtat] = useState(null);
  const creer = async () => {
    const [tranche, genre] = f.voix ? f.voix.split('-') : [];
    setEtat('envoi');
    try {
      const r = await envoyer('POST', '/invitations', {
        langue: f.langue, role: f.role, ...(genre ? { genre } : {}), ...(tranche ? { tranche } : {}), ...(f.nom.trim() ? { nom: f.nom.trim() } : {}),
        usagesMax: Math.max(1, Number(f.usagesMax) || 1), expireJours: Math.max(1, Number(f.expireJours) || 30), ...(f.note.trim() ? { note: f.note.trim() } : {}),
      });
      setEtat(null);
      onCree(r.data);
    } catch (e) {
      setEtat(e.message);
    }
  };
  return (
    <Fenetre titre="Nouveau code d’invitation" ouvert={ouvert} fermer={fermer}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Champ libelle="Langue"><Choix valeur={f.langue} onChange={(v) => setF({ ...f, langue: v })} options={CLES_LANGUES.map((l) => [l, NOM_LANGUE[l] || l])} /></Champ>
        <Champ libelle="Rôle"><Choix valeur={f.role} onChange={(v) => setF({ ...f, role: v })} options={[['locuteur', 'Locuteur'], ['relecteur', 'Relecteur']]} /></Champ>
        <Champ libelle="Voix attendue" aide="Indicatif : l’année de naissance donnée à l’inscription l’emporte.">
          <Choix valeur={f.voix} onChange={(v) => setF({ ...f, voix: v })} options={[['', 'Non précisée'], ['jeune-f', 'Jeune femme'], ['jeune-m', 'Jeune homme'], ['aine-f', 'Femme aînée'], ['aine-m', 'Homme aîné']]} />
        </Champ>
        <Champ libelle="Pour qui (facultatif)"><input value={f.nom} onChange={(e) => setF({ ...f, nom: e.target.value })} className={classeChamp} /></Champ>
        <Champ libelle="Nombre d’usages" aide="1 pour un code personnel."><input inputMode="numeric" value={f.usagesMax} onChange={(e) => setF({ ...f, usagesMax: e.target.value.replace(/\D/g, '').slice(0, 3) })} className={classeChamp} /></Champ>
        <Champ libelle="Valable (jours)"><input inputMode="numeric" value={f.expireJours} onChange={(e) => setF({ ...f, expireJours: e.target.value.replace(/\D/g, '').slice(0, 3) })} className={classeChamp} /></Champ>
        <div className="sm:col-span-2"><Champ libelle="Note"><input value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} className={classeChamp} /></Champ></div>
      </div>
      {etat && etat !== 'envoi' && <div className="mt-3"><Erreur message={etat} /></div>}
      <div className="mt-4 flex justify-end gap-2">
        <Bouton variante="doux" onClick={fermer}>Annuler</Bouton>
        <Bouton variante="vert" occupe={etat === 'envoi'} onClick={creer}><KeyRound className="h-4 w-4" aria-hidden /> Créer le code</Bouton>
      </div>
    </Fenetre>
  );
}
