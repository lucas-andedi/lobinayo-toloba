import { Suspense } from 'react';

import { VerifierContrat } from '@/components/studio/VerifierContrat';

export const metadata = {
  title: 'Vérifier un contrat',
  description: 'Vérifier l’authenticité d’un contrat de prestation des voix de Toloba, signé par Idolo Technologies.',
  robots: { index: false, follow: false },
};

export default function PageVerifier() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 pb-16 pt-8 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Toloba · Idolo Technologies</p>
      <h1 className="mt-1 font-display text-3xl font-bold text-nuit-900">Vérifier un contrat</h1>
      <p className="mt-3 leading-relaxed text-nuit-800">
        Chaque contrat de prestation des voix de Toloba porte une référence (par exemple TOL-2026-7KQ4MD) et une empreinte. Entrez la référence pour vérifier que le contrat existe, que son texte n’a pas été modifié depuis sa signature et que la signature électronique d’Idolo Technologies est valide.
      </p>
      <Suspense fallback={null}>
        <VerifierContrat />
      </Suspense>
    </main>
  );
}
