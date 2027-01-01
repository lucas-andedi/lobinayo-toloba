'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Loader2, MailWarning } from 'lucide-react';
import { api } from '@/lib/api';

/** La page du lien reçu par e-mail : confirme l'adresse, une seule fois. */
export function ConfirmerEmail() {
  const jeton = useSearchParams().get('jeton') || '';
  const [etat, setEtat] = useState({ statut: 'encours' });
  const fait = useRef(false);

  useEffect(() => {
    if (fait.current) return;
    fait.current = true;
    if (!jeton) { setEtat({ statut: 'erreur', message: 'Ce lien est incomplet. Ouvrez le lien reçu par e-mail en entier.' }); return; }
    api('/auth/verifier-email', { method: 'POST', body: { jeton } })
      .then(() => setEtat({ statut: 'ok' }))
      .catch((e) => setEtat({ statut: 'erreur', message: e.message }));
  }, [jeton]);

  return (
    <section className="rounded-[1.75rem] bg-paper p-8 shadow-soft ring-1 ring-nuit-900/5">
      {etat.statut === 'encours' && (
        <p className="flex items-center gap-3 text-nuit-800"><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Confirmation de votre adresse…</p>
      )}
      {etat.statut === 'ok' && (
        <div role="status">
          <CheckCircle2 className="h-10 w-10 text-teal-600" aria-hidden />
          <h1 className="mt-4 font-display text-3xl font-bold text-nuit-900">Adresse confirmée</h1>
          <p className="mt-3 text-nuit-700">Vos 2 000 caractères d’essai sont ouverts. Écrivez un texte, choisissez une voix, écoutez.</p>
          <Link href="/voix-de-synthese/studio" className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800">Ouvrir le studio</Link>
        </div>
      )}
      {etat.statut === 'erreur' && (
        <div role="alert">
          <MailWarning className="h-10 w-10 text-brique-600" aria-hidden />
          <h1 className="mt-4 font-display text-3xl font-bold text-nuit-900">Lien non valable</h1>
          <p className="mt-3 text-nuit-700">{etat.message}</p>
          <Link href="/voix-de-synthese/studio" className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800">Demander un nouveau lien</Link>
        </div>
      )}
    </section>
  );
}
