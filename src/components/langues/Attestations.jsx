'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Award, Download, GraduationCap } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { lire } from '@/lib/langues/progression';
import { lireCible, telechargerAttestation } from '@/lib/attestations';
import { EtoilePro, InclusPro, useMembrePro } from '@/components/pro/MarquePro';
import { RetirerAttestation } from './attestation-outils';

/**
 * LES ATTESTATIONS DE NIVEAU. Quand toutes les lecons d'un niveau d'une langue
 * sont faites, l'examen final du niveau s'ouvre (/[langue]/examen/[niveau]) :
 * vingt questions corrigees par le serveur, seize bonnes reponses donnent une
 * attestation en PDF (nom choisi, niveau, date, code de verification). Le
 * serveur ne delivre plus l'attestation d'un niveau sans l'examen
 * (403 EXAMEN_REQUIS). On lui envoie d'abord la progression de l'appareil.
 *
 * Le titulaire peut retirer une attestation : la verification le dira.
 *
 * Le bloc n'apparait que pour un compte qui a commence au moins un niveau.
 */
export function Attestations() {
  const { user, jetonFrais } = useAuth();
  // Membre Pro : le bloc devient « Tes attestations Pro », sur fond or leger.
  const membrePro = useMembrePro();
  const [liste, setListe] = useState(null);
  const [erreur, setErreur] = useState('');

  const charger = useCallback(async () => {
    const jeton = await jetonFrais();
    if (!jeton) return;
    // La progression de l'appareil part d'abord vers le compte (fusionnee, rien ne se perd).
    await api('/langues/progression', { method: 'PUT', token: jeton, body: { etat: lire() } }).catch(() => null);
    const r = await api('/attestations/eligibles?site=toloba', { token: jeton, cache: 'no-store' }).catch(() => null);
    setListe(r?.data ?? []);
  }, [jetonFrais]);

  useEffect(() => {
    if (user) charger();
  }, [user, charger]);

  async function telecharger(code) {
    setErreur('');
    try {
      await telechargerAttestation(code, await jetonFrais());
    } catch (e) {
      setErreur(e?.message || 'Le téléchargement n’a pas abouti. Réessaie.');
    }
  }

  const retiree = (code) => setListe((l) => l.map((x) => (x.attestation?.code === code ? { ...x, attestation: null } : x)));

  if (!user || !liste?.length) return null;

  return (
    <section
      className={`rounded-3xl p-5 ${membrePro ? 'bg-or-50 ring-1 ring-inset ring-or-400/25' : 'bg-paper shadow-soft ring-1 ring-nuit-900/5'}`}
      aria-labelledby="t-attestations"
    >
      <h2 id="t-attestations" className="flex items-center gap-2 font-display text-xl font-bold text-nuit-900">
        {membrePro ? <EtoilePro className="h-5 w-5" /> : <Award className="h-5 w-5 text-teal-700" aria-hidden />}
        {membrePro ? 'Tes attestations Pro' : 'Tes niveaux'}
      </h2>
      <p className="mt-1 text-sm text-ardoise">Un niveau terminé ouvre son examen final : 16 bonnes réponses sur 20 te donnent une attestation à ton nom.</p>
      <InclusPro className="mt-2" fond="bg-paper">Attestations incluses dans ton compte Pro</InclusPro>
      <ul className="mt-4 space-y-3">
        {liste.map((x) => (
          <li key={x.cible} className={`rounded-2xl p-4 ${membrePro ? 'bg-paper' : 'bg-sable/40'}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-bold text-nuit-900">{x.titre}</p>
                <p className="text-sm text-ardoise">{x.faites} / {x.total} leçons{x.termine ? ' · terminé' : ''}</p>
              </div>
              {x.attestation ? (
                <button type="button" onClick={() => telecharger(x.attestation.code)} className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-paper px-4 text-sm font-bold text-nuit-900 ring-1 ring-nuit-900/15 hover:bg-white">
                  <Download className="h-4 w-4" aria-hidden /> Mon attestation
                </button>
              ) : x.termine ? (
                <Link prefetch={false} href={`/${lireCible(x.cible).langue}/examen/${lireCible(x.cible).niveau}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-teal-500 px-4 text-sm font-bold text-white hover:bg-teal-600">
                  <GraduationCap className="h-4 w-4" aria-hidden /> Passer l’examen final
                </Link>
              ) : null}
            </div>
            {!x.termine && x.total > 0 ? (
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-nuit-900/10"><div className="h-full rounded-full bg-teal-500" style={{ width: `${Math.round((x.faites / x.total) * 100)}%` }} /></div>
            ) : null}
            {x.attestation ? (
              <>
                <p className="mt-2 text-xs text-ardoise">Code de vérification : <span className="font-bold text-nuit-800">{x.attestation.code}</span> · <a href={`/attestations/${x.attestation.code}`} className="underline underline-offset-2">page de vérification</a></p>
                <RetirerAttestation code={x.attestation.code} jetonFrais={jetonFrais} onRetiree={retiree} examen className="mt-2 block" />
              </>
            ) : null}
          </li>
        ))}
      </ul>
      {erreur ? <p role="alert" className="mt-3 text-sm text-red-700">{erreur}</p> : null}
    </section>
  );
}

export default Attestations;
