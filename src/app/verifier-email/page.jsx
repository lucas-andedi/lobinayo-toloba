import { Suspense } from 'react';
import { metadonnees } from '@/lib/seo';
import { ConfirmerEmail } from '@/components/compte/ConfirmerEmail';

export const metadata = metadonnees({
  titre: 'Confirmer mon adresse',
  description: 'Confirmez votre adresse e-mail pour ouvrir vos caractères d’essai sur Toloba.',
  chemin: '/verifier-email',
  robots: { index: false, follow: false },
});

export default function PageVerifierEmail() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 pb-20 pt-12 sm:px-6">
      <Suspense fallback={null}>
        <ConfirmerEmail />
      </Suspense>
    </main>
  );
}
