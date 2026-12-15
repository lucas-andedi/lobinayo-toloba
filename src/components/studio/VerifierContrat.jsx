'use client';

// La verification publique d'un contrat (GET /api/langues/contrats/verifier/:ref).
// La page ne montre que ce que porte deja la copie : jamais de coordonnees.

import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Loader2, ShieldAlert, ShieldCheck } from 'lucide-react';

import { api } from '@/lib/api';
import { dateKinshasa } from '@/lib/contrat-pdf';

export function VerifierContrat() {
  const params = useSearchParams();
  const [ref, setRef] = useState(params.get('ref') || '');
  const [empreinte, setEmpreinte] = useState(params.get('empreinte') || '');
  const [etat, setEtat] = useState(null); // null | 'charge' | { ... }

  const verifier = useCallback(async (r, e) => {
    const reference = r.trim().toUpperCase();
    if (!reference) return;
    setEtat('charge');
    try {
      const x = await api(`/langues/contrats/verifier/${encodeURIComponent(reference)}${e.trim() ? `?empreinte=${encodeURIComponent(e.trim())}` : ''}`, { cache: 'no-store' });
      setEtat(x.data);
    } catch (err) {
      setEtat(err.status === 404 ? { trouve: false } : { erreur: err.message });
    }
  }, []);

  useEffect(() => {
    if (params.get('ref')) verifier(params.get('ref'), params.get('empreinte') || '');
  }, [params, verifier]);

  const ok = etat && typeof etat === 'object' && etat.trouve && etat.integre && etat.signatureValide && etat.empreinteFournieConcorde !== false;
  const champ = 'min-h-[48px] w-full rounded-xl border border-nuit-900/15 bg-white px-3 text-base';
  return (
    <div className="mt-6 space-y-5">
      <form onSubmit={(ev) => { ev.preventDefault(); verifier(ref, empreinte); }} className="space-y-4 rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-nuit-900">Référence du contrat</span>
          <input value={ref} onChange={(e) => setRef(e.target.value)} required placeholder="TOL-2026-XXXXXX" autoCapitalize="characters" className={`${champ} font-mono uppercase`} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-nuit-900">Empreinte SHA-256 (facultatif)</span>
          <input value={empreinte} onChange={(e) => setEmpreinte(e.target.value)} placeholder="Recopiez celle de la copie pour la comparer" className={`${champ} font-mono text-sm`} />
        </label>
        <button type="submit" disabled={etat === 'charge'} className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-nuit-900 px-5 font-bold text-creme disabled:opacity-50">
          {etat === 'charge' && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />} Vérifier
        </button>
      </form>

      {etat && etat !== 'charge' && (
        <section aria-live="polite" className={`rounded-3xl p-5 ring-1 ${ok ? 'bg-teal-50 ring-teal-200' : 'bg-brique-50 ring-brique-200'}`}>
          {etat.erreur && <p className="text-brique-600">{etat.erreur}</p>}
          {!etat.erreur && !etat.trouve && (
            <p className="flex gap-2 font-semibold text-brique-600"><ShieldAlert className="h-6 w-6 shrink-0" aria-hidden /> Aucun contrat ne porte cette référence. Vérifiez qu’elle est recopiée exactement.</p>
          )}
          {etat.trouve && (
            <>
              <p className={`flex gap-2 text-lg font-bold ${ok ? 'text-teal-700' : 'text-brique-600'}`}>
                {ok ? <ShieldCheck className="h-7 w-7 shrink-0" aria-hidden /> : <ShieldAlert className="h-7 w-7 shrink-0" aria-hidden />}
                {ok ? 'Contrat authentique' : 'Attention : ce contrat ne peut pas être confirmé'}
              </p>
              <dl className="mt-3 space-y-1 text-sm text-nuit-800">
                <div><dt className="inline font-semibold">Référence : </dt><dd className="inline font-mono">{etat.reference}</dd></div>
                <div><dt className="inline font-semibold">Prestataire : </dt><dd className="inline">{etat.prestataire} ({etat.role} de {etat.langue})</dd></div>
                <div><dt className="inline font-semibold">Signé le : </dt><dd className="inline">{dateKinshasa(etat.accepteLe)}</dd></div>
                <div><dt className="inline font-semibold">Version : </dt><dd className="inline">{etat.version}</dd></div>
                <div><dt className="inline font-semibold">Texte intact : </dt><dd className="inline">{etat.integre ? 'oui' : 'non, le texte enregistré a été modifié'}</dd></div>
                <div><dt className="inline font-semibold">Signature d’Idolo Technologies : </dt><dd className="inline">{etat.signatureValide ? 'valide' : 'invalide'}</dd></div>
                {etat.empreinteFournieConcorde !== null && (
                  <div><dt className="inline font-semibold">Empreinte de votre copie : </dt><dd className="inline">{etat.empreinteFournieConcorde ? 'identique à l’original' : 'différente : la copie ne correspond pas au contrat signé'}</dd></div>
                )}
                <div className="pt-2"><dt className="font-semibold">Empreinte enregistrée :</dt><dd className="break-all font-mono text-xs">{etat.empreinte}</dd></div>
              </dl>
            </>
          )}
        </section>
      )}
    </div>
  );
}
