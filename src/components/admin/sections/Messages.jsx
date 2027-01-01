'use client';

// LES MESSAGES du formulaire de contact (toloba.lobinayo.com/contact). Chaque
// message arrive aussi par e-mail ; ici on le suit : traité, archivé, note.

import { useState } from 'react';
import { Mail, MessageCircle, Phone, Trash2 } from 'lucide-react';

import { Badge, Champ, Chargement, Choix, Erreur, Vide, classeChamp, date, useAdmin, useCharger } from '../outils';
import { lienWhatsapp } from '../messages';

const STATUTS = [
  ['nouveau', 'Nouveaux'],
  ['traite', 'Traités'],
  ['archive', 'Archivés'],
];
const LIB_STATUT = { nouveau: 'Nouveau', traite: 'Traité', archive: 'Archivé' };
const TON_STATUT = { nouveau: 'or', traite: 'vert', archive: 'neutre' };
const SUJET = { question: 'Question', entreprise: 'Offre Entreprise ou API', partenariat: 'Partenariat', presse: 'Presse', autre: 'Autre' };

export default function Messages() {
  const [statut, setStatut] = useState('nouveau');
  const { donnees, erreur, chargement, recharger } = useCharger(`/messages?statut=${statut}`);
  const compte = donnees?.compte || {};
  const liste = donnees?.data || [];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Statut des messages">
        {STATUTS.map(([v, l]) => (
          <button key={v} type="button" role="tab" aria-selected={statut === v} onClick={() => setStatut(v)} className={`min-h-[40px] rounded-full px-4 text-sm font-bold ${statut === v ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/15'}`}>
            {l} <span className="ml-1 tabular-nums opacity-70">{compte[v] || 0}</span>
          </button>
        ))}
      </div>
      {erreur && <Erreur message={erreur} recharger={recharger} />}
      {chargement && !donnees ? <Chargement /> : !liste.length ? (
        <Vide titre="Aucun message ici">Les messages du formulaire « Nous écrire » du site arrivent dans « Nouveaux », et par e-mail.</Vide>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {liste.map((m) => <CarteMessage key={m.id} m={m} onChange={recharger} />)}
        </div>
      )}
    </div>
  );
}

function CarteMessage({ m, onChange }) {
  const { envoyer } = useAdmin();
  const [note, setNote] = useState(m.noteAdmin || '');
  const [etat, setEtat] = useState(null);

  const maj = async (data) => {
    setEtat('envoi');
    try {
      await envoyer('PUT', `/messages/${m.id}`, data);
      setEtat(null);
      onChange();
    } catch (e) {
      setEtat(e.message);
    }
  };
  const supprimer = async () => {
    if (!window.confirm(`Supprimer le message de ${m.nom} ?`)) return;
    await envoyer('DELETE', `/messages/${m.id}`).catch((e) => setEtat(e.message));
    onChange();
  };
  const sujetMail = `Re: votre message à Toloba (${SUJET[m.sujet] || m.sujet})`;

  return (
    <article className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-nuit-900">{m.nom}</h3>
          <p className="text-sm text-ardoise">{SUJET[m.sujet] || m.sujet}{m.organisation ? ` · ${m.organisation}` : ''} · {date(m.createdAt, true)}</p>
        </div>
        <Badge ton={TON_STATUT[m.statut]}>{LIB_STATUT[m.statut]}</Badge>
      </div>

      <dl className="mt-3 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-2">
        <div><dt className="inline text-ardoise">E-mail : </dt><dd className="inline break-all">{m.email}</dd></div>
        {m.telephone && <div><dt className="inline text-ardoise">Téléphone : </dt><dd className="inline tabular-nums">{m.telephone}</dd></div>}
        {m.page && <div><dt className="inline text-ardoise">Venu de : </dt><dd className="inline">{m.page}</dd></div>}
        <div><dt className="inline text-ardoise">Copie par e-mail : </dt><dd className="inline">{m.emailEnvoye ? 'envoyée' : 'non envoyée'}</dd></div>
      </dl>
      <p className="mt-3 whitespace-pre-line rounded-2xl bg-creme p-3 text-sm text-nuit-800">{m.message}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <a href={`mailto:${m.email}?subject=${encodeURIComponent(sujetMail)}`} className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-nuit-900 px-4 text-sm font-bold text-creme hover:bg-nuit-800"><Mail className="h-4 w-4" aria-hidden /> Répondre</a>
        {m.telephone && <a href={`tel:${m.telephone}`} className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-sable/70 px-4 text-sm font-bold text-nuit-900 hover:bg-sable"><Phone className="h-4 w-4" aria-hidden /> Appeler</a>}
        {m.telephone && <a href={lienWhatsapp(m.telephone, `Bonjour ${m.nom.split(/\s+/)[0]}, merci pour votre message à Toloba.`)} target="_blank" rel="noreferrer" className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-teal-500 px-4 text-sm font-bold text-white hover:bg-teal-600"><MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp</a>}
      </div>

      <div className="mt-4 grid gap-3 border-t border-nuit-900/10 pt-4 sm:grid-cols-[1fr_auto]">
        <Champ libelle="Note interne">
          <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} onBlur={() => note !== (m.noteAdmin || '') && maj({ noteAdmin: note.trim() || null })} className={`${classeChamp} py-2`} placeholder="Répondu le…, devis envoyé…" />
        </Champ>
        <div className="flex flex-wrap items-end gap-2">
          <Choix valeur={m.statut} onChange={(s) => maj({ statut: s, noteAdmin: note.trim() || null })} options={Object.entries(LIB_STATUT)} aria-label="Statut" className="w-auto" />
          <button type="button" onClick={supprimer} className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-brique-600 hover:bg-brique-50" aria-label="Supprimer le message"><Trash2 className="h-4 w-4" aria-hidden /></button>
        </div>
      </div>
      {etat && etat !== 'envoi' && <div className="mt-3"><Erreur message={etat} /></div>}
    </article>
  );
}
