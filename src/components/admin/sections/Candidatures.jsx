'use client';

// LES CANDIDATURES du formulaire « Prete ta voix » : appeler, ecrire sur
// WhatsApp, puis donner une invitation au studio.

import { useState } from 'react';
import { KeyRound, MessageCircle, Phone, Trash2 } from 'lucide-react';

import {
  Badge, Bouton, BoutonCopier, Carte, Champ, Chargement, Choix, Erreur, Fenetre, Vide, classeChamp, date, NOM_LANGUE, useAdmin, useCharger,
} from '../outils';
import { lienWhatsapp, messageContact, messageInvitation } from '../messages';
import { HORS_RDC, NOMS_PROVINCES, libelleAge, voixDeTranche } from '@/lib/lieux';

const STATUTS = [
  ['nouvelle', 'Nouvelles'],
  ['contactee', 'Contactées'],
  ['retenue', 'Retenues'],
  ['refusee', 'Refusées'],
];
const LIB_STATUT = { nouvelle: 'Nouvelle', contactee: 'Contactée', retenue: 'Retenue', refusee: 'Refusée' };
const TON_STATUT = { nouvelle: 'or', contactee: 'neutre', retenue: 'vert', refusee: 'rouge' };
const ROLE = { locuteur: 'Lire (locuteur)', relecteur: 'Relire (relecteur)', 'les-deux': 'Lire et relire' };

/** L'age et la voix probable (jeune jusqu'a 35 ans, ainee des 50 ans). */
export function voixProbable(c) {
  let age = null;
  let tranche = null;
  if (c.trancheAge) {
    age = libelleAge(c.trancheAge);
    tranche = voixDeTranche(c.trancheAge);
  } else if (c.anneeNaissance) {
    const n = new Date().getFullYear() - c.anneeNaissance;
    age = `${n} ans`;
    tranche = n <= 35 ? 'jeune' : n >= 50 ? 'aine' : null;
  } else return { age: null, tranche: null, libelle: 'âge inconnu' };
  const libelle = tranche === 'jeune'
    ? (c.genre === 'f' ? 'jeune femme' : 'jeune homme')
    : tranche === 'aine' ? (c.genre === 'f' ? 'femme aînée' : 'homme aîné') : 'hors des quatre voix (36 à 49 ans)';
  return { age, tranche, libelle };
}

export default function Candidatures() {
  const [statut, setStatut] = useState('nouvelle');
  const [province, setProvince] = useState('');
  const { donnees, erreur, chargement, recharger } = useCharger(`/candidatures?statut=${statut}${province ? `&province=${encodeURIComponent(province)}` : ''}`);
  const [invitation, setInvitation] = useState(null);
  const compte = donnees?.compte || {};
  const liste = donnees?.data || [];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Statut des candidatures">
        {STATUTS.map(([v, l]) => (
          <button key={v} type="button" role="tab" aria-selected={statut === v} onClick={() => setStatut(v)} className={`min-h-[40px] rounded-full px-4 text-sm font-bold ${statut === v ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/15'}`}>
            {l} <span className="ml-1 tabular-nums opacity-70">{compte[v] || 0}</span>
          </button>
        ))}
        <select value={province} onChange={(e) => setProvince(e.target.value)} aria-label="Filtrer par province" className="min-h-[40px] rounded-full border border-nuit-900/15 bg-paper px-4 text-sm font-semibold text-nuit-800">
          <option value="">Toutes les provinces</option>
          {[...NOMS_PROVINCES, HORS_RDC].map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      {erreur && <Erreur message={erreur} recharger={recharger} />}
      {chargement && !donnees ? <Chargement /> : !liste.length ? (
        <Vide titre="Aucune candidature ici">Les personnes qui remplissent le formulaire « Prête ta voix » du site apparaissent dans « Nouvelles ».</Vide>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {liste.map((c) => <CarteCandidature key={c.id} c={c} onChange={recharger} onInviter={setInvitation} />)}
        </div>
      )}
      <Fenetre titre="Invitation créée" ouvert={Boolean(invitation)} fermer={() => setInvitation(null)}>
        {invitation && <MessageInvitation inv={invitation.inv} telephone={invitation.telephone} />}
      </Fenetre>
    </div>
  );
}

function CarteCandidature({ c, onChange, onInviter }) {
  const { envoyer } = useAdmin();
  const [note, setNote] = useState(c.noteAdmin || '');
  const [etat, setEtat] = useState(null);
  const v = voixProbable(c);
  const langues = Array.isArray(c.langues) ? c.langues : [];
  const roleInvite = c.role === 'locuteur' ? 'locuteur' : 'relecteur';

  const maj = async (data) => {
    setEtat('envoi');
    try {
      await envoyer('PUT', `/candidatures/${c.id}`, data);
      setEtat(null);
      onChange();
    } catch (e) {
      setEtat(e.message);
    }
  };
  const supprimer = async () => {
    if (!window.confirm(`Supprimer la candidature de ${c.nom} ? Ses coordonnées seront effacées.`)) return;
    await envoyer('DELETE', `/candidatures/${c.id}`).catch((e) => setEtat(e.message));
    onChange();
  };
  const inviter = async (langue) => {
    setEtat('envoi');
    try {
      const r = await envoyer('POST', '/invitations', {
        langue, role: roleInvite, genre: c.genre, ...(v.tranche ? { tranche: v.tranche } : {}), nom: c.nom, candidatureId: c.id, usagesMax: 1, expireJours: 30,
      });
      setEtat(null);
      onInviter({ inv: r.data, telephone: c.telephone });
      onChange();
    } catch (e) {
      setEtat(e.message);
    }
  };

  return (
    <article className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-nuit-900">{c.nom}</h3>
          <p className="text-sm text-ardoise">
            {c.genre === 'f' ? 'Femme' : 'Homme'}{v.age != null ? `, ${v.age}` : ''} · voix probable : <b className={v.tranche ? 'text-nuit-900' : 'text-or-700'}>{v.libelle}</b>
          </p>
        </div>
        <Badge ton={TON_STATUT[c.statut]}>{LIB_STATUT[c.statut]}</Badge>
      </div>

      <dl className="mt-3 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-2">
        <div><dt className="inline text-ardoise">Langues : </dt><dd className="inline font-semibold">{langues.map((l) => NOM_LANGUE[l] || l).join(', ')}</dd></div>
        <div><dt className="inline text-ardoise">Souhaite : </dt><dd className="inline">{ROLE[c.role] || c.role}</dd></div>
        <div><dt className="inline text-ardoise">Vit à : </dt><dd className="inline">{[c.ville, c.province].filter(Boolean).join(', ') || '—'}</dd></div>
        <div><dt className="inline text-ardoise">A grandi : </dt><dd className="inline">{c.provinceOrigine || '—'}</dd></div>
        <div><dt className="inline text-ardoise">Langue maternelle : </dt><dd className="inline">{c.langueMaternelle ? 'oui' : 'non, apprise plus tard'}</dd></div>
        <div><dt className="inline text-ardoise">Disponibilité : </dt><dd className="inline">{c.disponibilite || '—'}</dd></div>
        <div><dt className="inline text-ardoise">Téléphone : </dt><dd className="inline tabular-nums">{c.telephone}</dd></div>
        {c.email && <div><dt className="inline text-ardoise">E-mail : </dt><dd className="inline">{c.email}</dd></div>}
        {c.connu && <div><dt className="inline text-ardoise">Nous a connus par : </dt><dd className="inline">{c.connu}</dd></div>}
        <div><dt className="inline text-ardoise">Reçue le : </dt><dd className="inline">{date(c.createdAt, true)}</dd></div>
      </dl>
      {c.message && <p className="mt-3 whitespace-pre-line rounded-2xl bg-creme p-3 text-sm text-nuit-800">{c.message}</p>}

      <div className="mt-4 flex flex-wrap gap-2">
        <a href={`tel:${c.telephone}`} className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-sable/70 px-4 text-sm font-bold text-nuit-900 hover:bg-sable"><Phone className="h-4 w-4" aria-hidden /> Appeler</a>
        <a href={lienWhatsapp(c.telephone, messageContact(c))} target="_blank" rel="noreferrer" className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-teal-500 px-4 text-sm font-bold text-white hover:bg-teal-600"><MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp</a>
        {langues.map((l) => (
          <Bouton key={l} variante="principal" occupe={etat === 'envoi'} onClick={() => inviter(l)}>
            <KeyRound className="h-4 w-4" aria-hidden /> Invitation {NOM_LANGUE[l] || l}
          </Bouton>
        ))}
      </div>

      {c.invitations?.length > 0 && (
        <div className="mt-3 space-y-1 text-sm">
          {c.invitations.map((i) => (
            <p key={i.id} className="text-ardoise">
              Code <b className="font-mono text-nuit-900">{i.code}</b> ({NOM_LANGUE[i.langue] || i.langue}) : {i.usages >= i.usagesMax ? 'utilisé' : i.revoque ? 'révoqué' : 'pas encore utilisé'}
              {!i.revoque && i.usages < i.usagesMax && <button type="button" onClick={() => onInviter({ inv: i, telephone: c.telephone })} className="ml-2 font-bold text-teal-700 underline">renvoyer</button>}
            </p>
          ))}
        </div>
      )}

      <div className="mt-4 grid gap-3 border-t border-nuit-900/10 pt-4 sm:grid-cols-[1fr_auto]">
        <Champ libelle="Note interne">
          <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} onBlur={() => note !== (c.noteAdmin || '') && maj({ noteAdmin: note.trim() || null })} className={`${classeChamp} py-2`} placeholder="Appelé le…, rappeler…" />
        </Champ>
        <div className="flex flex-wrap items-end gap-2">
          <Choix valeur={c.statut} onChange={(s) => maj({ statut: s, noteAdmin: note.trim() || null })} options={Object.entries(LIB_STATUT)} aria-label="Statut" className="w-auto" />
          <button type="button" onClick={supprimer} className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-brique-600 hover:bg-brique-50" aria-label="Supprimer la candidature"><Trash2 className="h-4 w-4" aria-hidden /></button>
        </div>
      </div>
      {etat && etat !== 'envoi' && <div className="mt-3"><Erreur message={etat} /></div>}
    </article>
  );
}

export function MessageInvitation({ inv, telephone }) {
  const texte = messageInvitation(inv);
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-nuit-900 p-5 text-center text-creme">
        <p className="text-xs font-bold uppercase tracking-wider text-or-300">Code d’entrée au studio</p>
        <p className="mt-1 font-mono text-3xl font-bold tracking-widest">{inv.code}</p>
        <p className="mt-1 text-sm text-creme/70">{NOM_LANGUE[inv.langue] || inv.langue} · {inv.role === 'relecteur' ? 'relecteur' : 'locuteur'}{inv.expireLe ? ` · valable jusqu’au ${date(inv.expireLe)}` : ''}</p>
      </div>
      <Carte titre="Message à envoyer">
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-nuit-800">{texte}</pre>
        <div className="mt-4 flex flex-wrap gap-2">
          <BoutonCopier texte={texte} libelle="Copier le message" />
          {telephone && <a href={lienWhatsapp(telephone, texte)} target="_blank" rel="noreferrer" className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-teal-500 px-4 text-sm font-bold text-white hover:bg-teal-600"><MessageCircle className="h-4 w-4" aria-hidden /> Envoyer sur WhatsApp</a>}
        </div>
      </Carte>
    </div>
  );
}
