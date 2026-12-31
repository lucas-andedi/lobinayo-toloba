'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';

import { api } from '@/lib/api';

/**
 * LE NOM ECRIT SUR L'ATTESTATION. Prerempli avec le prenom et le nom du
 * compte ; l'eleve peut l'ecrire autrement (accents, nom complet). Il est
 * visible par quiconque a le code de verification : on le dit.
 */
export function ChampNom({ valeur, onChange, erreur, id = 'nom-attestation', className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-bold text-nuit-900">Le nom écrit sur ton attestation</label>
      <input
        id={id}
        type="text"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        maxLength={120}
        autoComplete="name"
        aria-invalid={erreur ? 'true' : undefined}
        aria-describedby={`${id}-aide`}
        className="mt-1.5 min-h-[48px] w-full rounded-2xl bg-paper px-4 text-lg text-nuit-900 ring-1 ring-nuit-900/15 focus:outline-none focus:ring-4 focus:ring-or-200"
      />
      <p id={`${id}-aide`} className="mt-1.5 text-xs leading-relaxed text-ardoise">
        Il sera visible par toute personne qui a le code de vérification.
      </p>
      {erreur ? <p role="alert" className="mt-1 text-sm text-brique-600">{erreur}</p> : null}
    </div>
  );
}

/**
 * RETIRER UNE ATTESTATION : un lien discret, puis une confirmation explicite.
 * Le serveur la marque retiree (DELETE /attestations/:code) ; la page de
 * verification le dit, sans plus afficher le nom.
 */
export function RetirerAttestation({ code, jetonFrais, onRetiree, examen = false, className = '', classeLien = 'text-ardoise hover:text-nuit-800' }) {
  const [etape, setEtape] = useState('repos'); // repos | confirmer | envoi
  const [erreur, setErreur] = useState('');

  async function retirer() {
    setEtape('envoi');
    setErreur('');
    try {
      const jeton = await jetonFrais();
      await api(`/attestations/${encodeURIComponent(code)}`, { method: 'DELETE', token: jeton });
      onRetiree?.(code);
    } catch (e) {
      setErreur(e?.message || 'L’attestation n’a pas pu être retirée. Réessaie.');
      setEtape('confirmer');
    }
  }

  if (etape === 'repos') {
    return (
      <button type="button" onClick={() => setEtape('confirmer')} className={`text-xs font-semibold underline underline-offset-2 ${classeLien} ${className}`}>
        Retirer cette attestation
      </button>
    );
  }
  return (
    <div role="alertdialog" aria-label="Retirer cette attestation" className={`rounded-2xl bg-brique-50 px-4 py-3 text-sm text-nuit-800 ${className}`}>
      <p className="font-semibold text-nuit-900">Retirer cette attestation ?</p>
      <p className="mt-1 leading-relaxed">
        La page de vérification dira qu’elle a été retirée et n’affichera plus ton nom.
        {examen ? ' Pour en obtenir une nouvelle, il faudra repasser l’examen.' : ' Pour en obtenir une nouvelle, il faudra la redemander.'}
      </p>
      <p className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={retirer} disabled={etape === 'envoi'} className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-brique-600 px-4 text-sm font-bold text-white disabled:opacity-60">
          {etape === 'envoi' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null} Oui, la retirer
        </button>
        <button type="button" onClick={() => setEtape('repos')} disabled={etape === 'envoi'} className="inline-flex min-h-[40px] items-center rounded-full bg-paper px-4 text-sm font-bold text-nuit-900 ring-1 ring-nuit-900/15">
          La garder
        </button>
      </p>
      {erreur ? <p role="alert" className="mt-2 text-brique-600">{erreur}</p> : null}
    </div>
  );
}
